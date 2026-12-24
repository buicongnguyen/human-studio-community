# Human Studio Community - (c) 2026 Bui Cong Nguyen - SolluxLabs.com
# SPDX-License-Identifier: MPL-2.0
"""Offline only. Turns garments of the MakeHuman community into one file for each outfit.

    python tools/costume/outfits.py <human-studio folder> <garments folder> <output folder> [id ...]

Every garment keeps its binding to the base mesh, so one file fits every character and every body setting. The skin
weights are read from the body below the cloth. What another layer covers is left out here, and the numbers of the
covered skin are stored, so that nothing shows through in motion.
"""
import gzip
import io
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy.spatial import cKDTree

sys.dont_write_bytecode = True
STUDIO, GARMENTS, OUT = (Path(a).resolve() for a in sys.argv[1:4])
sys.path.insert(0, str(STUDIO / 'tools' / 'human'))
import mh_data as mh  # noqa: E402
from build_refined import Body, cloth_weights, vertex_normals  # noqa: E402
from build_wardrobe import render_mesh, surface_points  # noqa: E402

RECIPE = json.load(open(Path(__file__).with_name('outfits.json'), encoding='utf-8'))
base, _, _, _ = mh.read_obj(mh.MPFB / '3dobjs' / 'base.obj')
body = Body(base)
SKIN = base[:mh.BODY_VERTS]
JOINT = {k[6:]: base[v].mean(0) for k, v in mh.vertex_groups().items() if k.startswith('joint-')}
HIP, KNEE, WAIST = JOINT['l-upper-leg'][1], JOINT['l-knee'][1], JOINT['spine-3'][1]
FLOOR = SKIN[:, 1].min()
BONE = {n: i for i, n in enumerate(body.names)}


def rings(tri, n):
    out = [set() for _ in range(n)]
    for a, b, c in tri:
        out[a] |= {b, c}
        out[b] |= {a, c}
        out[c] |= {a, b}
    return out


BODY_RINGS = rings(body.tri, mh.BODY_VERTS)


def smooth(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def covered(p, normal, tree, reach, near=.009, back=.012):
    """Points with cloth in front of them: walk along the normal and look for the cloth."""
    hit = np.zeros(len(p), bool)
    for t in np.arange(-back, reach, .006):
        rest = np.where(~hit)[0]
        d, _ = tree.query(p[rest] + normal[rest] * t, distance_upper_bound=near)
        hit[rest[np.isfinite(d)]] = True
    return hit


def erode(mask, around, times):
    for _ in range(times):
        mask = np.array([mask[i] and all(mask[j] for j in around[i]) for i in range(len(mask))])
    return mask


def skirt_weights(p, w, hem, follow=.72):
    """Cloth around both legs: the hips lead it, and lower down each thigh takes its side."""
    d = np.clip((WAIST - p[:, 1]) / (WAIST - min(hem, HIP - .16)), 0, 1)
    front = smooth(p[:, 2], -.03, .06)
    thigh = (follow + (.98 - follow) * front) * smooth(d, .22, .8)
    left = smooth(p[:, 0], -.09, .09)
    shin = min(1, .8 + (follow - .72)) * smooth(KNEE - p[:, 1], -.02, .12)
    out = np.zeros_like(w)
    out[:, BONE['Hips']] += 1 - thigh
    for name, side in (('Left', left), ('Right', 1 - left)):
        out[:, BONE[name + 'UpLeg']] += thigh * side * (1 - shin)
        out[:, BONE[name + 'Leg']] += thigh * side * shin
    # Sleeves that hang beside the skirt stay with the arms.
    arms = w[:, [i for n, i in BONE.items() if re.match(r'(Left|Right)(Arm|ForeArm|Hand)', n)]].sum(1)
    share = (smooth(WAIST - p[:, 1], 0, .1) * (1 - smooth(arms, .1, .5)))[:, None]
    return w * (1 - share) + out * share


def four(w):
    keep = np.argsort(-w, axis=1, kind='stable')[:, :4]
    kept = np.maximum(np.take_along_axis(w, keep, 1), 0)
    q = np.floor(kept / kept.sum(1, keepdims=True) * 65535 + .5).astype(np.int64)
    q[:, 0] += 65535 - q.sum(1)
    keep[q == 0] = 0
    return keep.astype(np.uint8), q.astype(np.uint16)


def linear(c):
    return np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], np.float32)


def blossom(im):
    """Plum flowers, scattered so that no two meet."""
    big, rng, done = im.resize((2048, 2048), Image.LANCZOS), np.random.default_rng(7), []
    draw = ImageDraw.Draw(big)
    while len(done) < 90:
        x, y, r = *rng.uniform(0, 2048, 2), rng.choice([26, 36, 50])
        if any(np.hypot(x - a, y - b) < 1.5 * (r + c) for a, b, c in done):
            continue
        turn = rng.uniform(0, 7)
        for petal, shade in ((1, '#f3b9cc'), (.8, '#fbdfe8')):
            for k in range(5):
                a = turn + k * 2 * np.pi / 5
                cx, cy, q = x + .6 * r * np.cos(a), y + .6 * r * np.sin(a), .46 * r * petal
                draw.ellipse((cx - q, cy - q, cx + q, cy + q), fill=shade)
        draw.ellipse((x - .24 * r, y - .24 * r, x + .24 * r, y + .24 * r), fill='#e8b54a')
        done.append((x, y, r))
    return big


def heights(uv, tri, y, side):
    """How high each pixel of a picture sits on the body."""
    out = np.full((side, side), np.nan, np.float32)
    xy = np.stack([uv[:, 0] % 1 * side, (1 - uv[:, 1] % 1) * side], 1)
    for t in tri:
        a, b, c = xy[t]
        lo, hi = np.floor(np.min(xy[t], 0)).astype(int) - 2, np.ceil(np.max(xy[t], 0)).astype(int) + 3
        area = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
        if abs(area) < 1e-6 or (hi - lo).max() > side / 2:
            continue
        lo, hi = np.maximum(lo, 0), np.minimum(hi, side)
        gx, gy = np.meshgrid(np.arange(lo[0], hi[0]) + .5, np.arange(lo[1], hi[1]) + .5)
        u = ((gx - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (gy - a[1])) / area
        v = ((b[0] - a[0]) * (gy - a[1]) - (gx - a[0]) * (b[1] - a[1])) / area
        inside = (u > -.1) & (v > -.1) & (u + v < 1.1)
        part = out[lo[1]:hi[1], lo[0]:hi[0]]
        part[inside] = (y[t[0]] + u * (y[t[1]] - y[t[0]]) + v * (y[t[2]] - y[t[0]]))[inside]
    return out


def clouds(side, cells, seed):
    rng = np.random.default_rng(seed)
    return np.asarray(Image.fromarray(rng.uniform(0, 255, (cells, cells)).astype(np.uint8)).resize((side, side), Image.BICUBIC), np.float32) / 255


def printed(im, piece, uv, tri, y):
    kind = piece['print']
    a = np.asarray(im, np.float32)
    side = a.shape[0]
    fold = np.clip(a.mean(2, keepdims=True) / max(linear(piece['tint']).mean(), 1), .5, 1.2)
    if kind == 'camo':
        n = .6 * clouds(side, 26, 3) + .4 * clouds(side, 60, 5)
        out = np.where((n > .56)[..., None], linear('#2c3123'), np.where((n < .42)[..., None], linear('#7d7a5c'), linear('#4f5339')))
        return Image.fromarray(np.clip(out * fold, 0, 255).astype(np.uint8))
    # Flames that rise from the ankle to above the knee.
    high = heights(uv, tri, y, side)
    x = np.arange(side)[None] / side
    wave = np.abs(np.sin(x * 2 * np.pi * 15 + 1.4 * np.sin(np.nan_to_num(high) * 26))) * .75 + .25 * np.abs(np.sin(x * 2 * np.pi * 37 + 2))
    f = (np.nan_to_num(high, nan=9) - FLOOR) / (KNEE - FLOOR) - .25 - .95 * wave
    ramp = [(-.62, '#ffd766'), (-.3, '#f58a1f'), (0, '#c8201c')]
    out = a.copy()
    for edge, colour in reversed(ramp):
        out = np.where((f < edge)[..., None], linear(colour) * np.clip(fold, .6, 1.25), out)
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))


def picture(path, piece, size, colour=True, uv=None, place=None):
    im = Image.open(path)
    alpha = im.getchannel('A') if im.mode in ('RGBA', 'LA') or 'transparency' in im.info and (im := im.convert('RGBA')) else None
    if alpha is not None and (np.asarray(alpha) < 250).mean() < .002:
        alpha = None
    im = im.convert('RGB')
    if colour and ('tint' in piece or 'level' in piece):
        a = np.asarray(im, np.float32)
        light = a @ np.array([.2126, .7152, .0722], np.float32)
        solid = np.asarray(alpha) > 40 if alpha is not None else np.ones(light.shape, bool)
        if 'tint' in piece:
            # Keep the folds and the weave, and exchange the colour. `white` leaves light parts, such as fur, as they are.
            h, w = light.shape
            worn = light[((1 - uv[:, 1] % 1) * (h - 1)).astype(int), (uv[:, 0] % 1 * (w - 1)).astype(int)] if uv is not None else light[solid]
            relief = np.clip(light / max(np.percentile(worn, piece.get('point', 60)), 1), piece.get('floor', 0), 1.5)[..., None] ** piece.get('contrast', 1)
            new = np.clip(linear(piece['tint']) * relief, 0, 255)
            if 'white' in piece:
                lo, hi = piece['white']
                k = smooth(light, lo, hi)[..., None]
                new = new * (1 - k) + np.clip(light[..., None] * piece.get('lift', 1), 0, 250) * k
            a = new
        else:
            a = np.clip(a * piece['level'], 0, 255)
        im = Image.fromarray(a.astype(np.uint8))
    if colour and piece.get('print') == 'blossom':
        im = blossom(im)
    if colour and piece.get('print') in ('flames', 'camo'):
        im = im.resize((1024, 1024), Image.LANCZOS)
        alpha = alpha and alpha.resize(im.size)
        im = printed(im, piece, *place)
    if alpha is not None and colour:
        im.putalpha(alpha)
    side = min(size, max(im.size))
    im = im.resize((side, side), Image.LANCZOS)
    out = io.BytesIO()
    im.save(out, 'WEBP', quality=86 if colour else 90, method=6)
    return out.getvalue(), alpha is not None and colour


def simpler(p, tri, most):
    with tempfile.TemporaryDirectory() as folder:
        file = Path(folder) / 'mesh.bin'
        file.write_bytes(np.array([len(p), tri.size, most * 3], np.uint32).tobytes() + p.astype(np.float32).tobytes() + tri.astype(np.uint32).tobytes())
        subprocess.run(['node', str(Path(__file__).with_name('simplify.mjs')), str(STUDIO), str(file)], check=True, stdin=subprocess.DEVNULL, timeout=60)
        return np.fromfile(file, np.uint32).reshape(-1, 3).astype(int)


def load(piece):
    # The CC0 garments that come with MakeHuman, or one of the community.
    folder = mh.ASSETS / 'clothes' / piece['item'][7:] if piece['item'].startswith('system_') else GARMENTS / piece['item']
    path = next(folder.glob('*.mhclo'))
    m = mh.read_mhclo(path)
    head = path.read_text(encoding='utf-8', errors='replace')[:900]
    licence = re.search(r'^#\s*license:?\s*(.+)$', head, re.M | re.I)
    source = RECIPE['sources'][piece['item']]['license']
    # Only what both the page and the file itself give away.
    if licence and not re.match('CC[- ]?0' if source == 'CC0' else r'CC[- _]?BY(?![- ]*(NC|ND|SA))', licence[1].strip(), re.I):
        raise SystemExit(f"{piece['item']}: the file says {licence[1]!r} and the page says {source}")
    keep = None
    if 'keep' in piece or 'drop' in piece:
        comp = mh.components(len(m['coords']), m['faces'])
        keep = np.isin(comp, piece['keep']) if 'keep' in piece else ~np.isin(comp, piece['drop'])
    mat = next(iter(folder.glob('*.mhmat')), None)
    mat = mh.read_mhmat(mat) if mat else {}
    tri, pairs = render_mesh([f for f in m['faces'] if len(f) >= 3], keep)
    tri = tri.astype(int)
    owner, uvs = np.array([p[0] for p in pairs]), np.array([p[1] for p in pairs])
    p = mh.fit(m, base)
    most = piece.get('triangles', 9000)
    if len(tri) > most * 1.15:
        tri = simpler(p[owner], tri, most)
    grow = piece.get('grow', 0)
    if grow:
        same = owner[tri]
        m['offsets'] = m['offsets'] + vertex_normals(p, same) * grow
        p = mh.fit(m, base)
    if 'crop' in piece:
        # A shorter garment: it ends on one line, this far from the hips.
        line = HIP + piece['crop']
        tri = tri[(p[owner[tri]][:, :, 1] > line).any(1)]
        lift = np.maximum(0, line - p[:, 1])
        m['offsets'] = m['offsets'] + lift[:, None] * [0, 1, 0]
        p = mh.fit(m, base)
    low = p[owner[np.unique(tri)]][:, 1].min()
    return {'piece': piece, 'low': low, 'm': m, 'mat': mat, 'folder': folder, 'tri': tri, 'owner': owner, 'uv': m['uv'][uvs], 'p': p}


def texture(g, names):
    for name in names:
        file = g['mat'].get(name)
        if file:
            hits = [f for f in g['folder'].iterdir() if f.name.lower() == re.sub(r'[^\w. +-]', '_', Path(file.replace('\\', '/')).name).lower()]
            if hits:
                return hits[0]
    return None


def outfit(name, entry):
    layers = [load(p) for p in entry['pieces']]
    for g in layers:
        g['faces'] = g['owner'][g['tri']]
        g['cloud'] = surface_points(g['p'], g['faces'], .006)
        g['tree'] = cKDTree(g['cloud'])
        g['normal'] = vertex_normals(g['p'], g['faces'])
    # What the layers above cover.
    for i, g in enumerate(layers):
        hidden = np.zeros(len(g['p']), bool)
        around = rings(g['faces'], len(g['p']))
        for above in layers[i + 1:]:
            if above['piece'].get('open') or g['piece'].get('over'):
                continue
            if above['piece']['slot'] == 'shoes' and np.ptp(above['p'][:, 1]) > .2 and g['piece']['slot'] in ('bottom', 'dress') and not g['piece'].get('skirt'):
                # Trouser legs go into a boot, also where they are wider than its shaft.
                hidden |= g['p'][:, 1] < np.percentile(above['p'][:, 1], 99) - .03
            own, other = g['piece'], above['piece']
            hem = above['low']
            if own['slot'] == 'shoes' and other['slot'] in ('bottom', 'dress') and not other.get('skirt'):
                # The shaft of a boot stays inside the trouser leg.
                hidden |= g['p'][:, 1] > max(hem + .04, FLOOR + .12)
            if own['slot'] == 'bottom' and other['slot'] == 'top' and not other.get('skirt'):
                # So does the waistband under a sweater.
                hidden |= g['p'][:, 1] > hem + .07
            if other['slot'] == 'gloves':
                # And the end of a sleeve in a glove.
                for side in 'lr':
                    a, b = JOINT[side + '-elbow'], JOINT[side + '-hand']
                    way = (b - a) / np.linalg.norm(b - a)
                    along = lambda q: (q - a) @ way
                    glove = above['p'][above['p'][:, 0] * a[0] > 0]
                    arm = (g['p'][:, 0] * a[0] > 0) & (np.linalg.norm(g['p'] - a - along(g['p'])[:, None] * way, axis=1) < .12)
                    hidden |= arm & (along(g['p']) > np.percentile(along(glove), 1) + .03)
            # Cloth that stands a little outside the layer above it is covered as well.
            under = covered(g['p'], g['normal'], above['tree'], above['piece'].get('reach', .06), back=.036)
            hidden |= erode(under, around, above['piece'].get('margin', 1))
            # What stays near the edge is drawn below that layer.
            distance, at = above['tree'].query(g['p'])
            out = ((g['p'] - above['cloud'][at]) * g['normal']).sum(1) + .004
            shift = np.clip(out, 0, .034) * (under & (distance < .04))
            for _ in range(2):
                shift = np.maximum(shift, [.6 * np.mean([shift[j] for j in around[i]]) if around[i] else 0 for i in range(len(shift))])
            g['p'] = g['p'] - g['normal'] * shift[:, None]
            g['m']['offsets'] = g['m']['offsets'] - g['normal'] * shift[:, None]
        g['faces'], g['tri'] = (a[~hidden[g['faces']].all(1)] for a in (g['faces'], g['tri']))
    cloth, parts, images = [], [], []
    skin = np.zeros(mh.BODY_VERTS, bool)
    press = np.zeros(mh.BODY_VERTS)
    for g in layers:
        piece = g['piece']
        cover = covered(SKIN, body.normal, g['tree'], piece.get('reach', .3 if piece.get('skirt') else .06))
        if piece['slot'] in ('hat', 'mask'):
            cover[:] = False
        if piece.get('skirt'):
            hem = g['low']
            cover &= SKIN[:, 1] > hem + .05
            if piece['slot'] != 'top' and hem < KNEE - .1:
                # Nothing of the legs is seen in a long skirt that is closed all around.
                arm = body.weights[:len(SKIN)][:, [i for n, i in BONE.items() if re.match(r'(Left|Right)(Shoulder|Arm|ForeArm|Hand)', n)]].sum(1)
                cover |= (SKIN[:, 1] < HIP) & (SKIN[:, 1] > hem + .1) & (arm < .02)
        inner = erode(cover, BODY_RINGS, piece.get('margin', 2))
        skin |= inner
        press = np.maximum(press, cover * .004)
    for g in layers:
        piece, m = g['piece'], g['m']
        if not len(g['tri']):
            continue
        # Only what is drawn.
        used = np.unique(g['tri'])
        slot = np.full(len(g['owner']), -1)
        slot[used] = np.arange(len(used))
        owner = g['owner'][used]
        points = np.unique(owner)
        at = np.full(len(g['p']), -1)
        at[points] = np.arange(len(points))
        tri = slot[g['tri']]
        whole = g['owner'][g['tri']]
        if piece['slot'] in ('hat', 'mask'):
            w = np.zeros((len(points), len(body.names)))
            w[:, BONE['Head']] = 1
        else:
            w = cloth_weights(body, g['p'][points], at[whole])[0]
            if piece.get('skirt'):
                w = skirt_weights(g['p'][points], w, g['low'], piece.get('follow', .72))
        bone, weight = four(w)
        part = {'name': piece['item'], 'slot': piece['slot'], 'points': len(points), 'vertices': len(owner), 'indices': int(tri.size),
                'scale': [list(m['scales'][a]) if a in m['scales'] else [0, 0, 0] for a in 'xyz'], 'roughness': piece.get('roughness', .85), 'metalness': piece.get('metalness', 0)}
        for key, names, size in (('map', ('diffuseTexture', 'diffusetexture'), piece.get('size', 1024)), ('normal', ('normalmapTexture', 'normalmaptexture'), 1024)):
            file = texture(g, names)
            if file and not (key == 'normal' and piece.get('flat')):
                data, alpha = picture(file, piece, size, key == 'map', g['uv'][used], (g['uv'], g['tri'], g['p'][g['owner']][:, 1]))
                part[key] = len(data)
                images.append(data)
                if alpha:
                    part['alpha'] = True
            elif key == 'map':
                part['color'] = piece.get('tint', '#ffffff')
        if 'color' in piece:
            part['color'] = piece['color']
        parts.append(part)
        cloth += [m['verts'][points].astype(np.uint16), m['weights'][points].astype(np.float32), m['offsets'][points].astype(np.float32), bone, weight,
                  at[owner].astype(np.uint16), (g['uv'][used] * [1, -1] + [0, 1]).astype(np.float32), tri.astype(np.uint16)]
    names = {p['name']: RECIPE['sources'][p['name']] for p in parts}
    hidden = np.where(skin)[0].astype(np.uint16)
    pressed = np.where((press > 0) & ~skin)[0].astype(np.uint16)
    meta = {'version': 1, 'id': name, 'label': entry['label'], 'family': entry.get('family', 'both'), 'hair': entry.get('hair'), 'hidden': len(hidden), 'pressed': len(pressed), 'parts': parts,
            'credits': [{'name': n, **s} for n, s in names.items()]}
    data = json.dumps(meta, separators=(',', ':')).encode() + b'\n' + hidden.tobytes() + pressed.tobytes() + b''.join(a.tobytes() for a in cloth) + b''.join(images)
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f'{name}.outfit').write_bytes(gzip.compress(data, 9, mtime=0))
    print(name, f'{(OUT / f"{name}.outfit").stat().st_size // 1024} KB', ' '.join(f"{p['name'].split('_', 1)[1]}:{p['indices'] // 3}{'a' if p.get('alpha') else ''}" for p in parts), 'skin hidden', len(hidden), flush=True)


if __name__ == '__main__':
    for name in sys.argv[4:] or RECIPE['outfits']:
        outfit(name, RECIPE['outfits'][name])
