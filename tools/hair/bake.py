# Human Studio Community - (c) 2026 Bui Cong Nguyen - SolluxLabs.com
# SPDX-License-Identifier: MPL-2.0
"""Offline only. Hairstyles for all characters: styles of MakeHuman (CC0) and our own curls.

    python tools/hair/bake.py <human-studio folder> <output folder> [id ...]

The files have the form of an outfit with one part: every point is bound to the head of the base mesh, so one file fits
every character. The pictures are light and without colour, so that blonde hair is blonde.
"""
import gzip
import io
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from scipy.spatial import cKDTree

sys.dont_write_bytecode = True
STUDIO, OUT = (Path(a).resolve() for a in sys.argv[1:3])
sys.path.insert(0, str(STUDIO / 'tools' / 'human'))
import mh_data as mh  # noqa: E402
from build_refined import Body, vertex_normals  # noqa: E402
from build_wardrobe import render_mesh, surface_points  # noqa: E402

HAIR = STUDIO / '.tools/blender-user/extensions/.user/user_default/mpfb/data/hair'
base, _, _, _ = mh.read_obj(mh.MPFB / '3dobjs' / 'base.obj')
body = Body(base)
SKIN = base[:mh.BODY_VERTS]
BONE = {n: i for i, n in enumerate(body.names)}
JOINT = {k[6:]: base[v].mean(0) for k, v in mh.vertex_groups().items() if k.startswith('joint-')}
EYE = (JOINT['l-eye'] + JOINT['r-eye']) / 2
HEAD = SKIN[:, 1] > EYE[1] - .11
CREDIT = {'author': 'MakeHuman Community', 'license': 'CC0', 'pack': 'makehuman_system_assets'}
# id: label, base style, length in metres, size of the curls
CLO = {'bob01': 'Bob', 'bob02': 'Sleek bob', 'braid01': 'Braid', 'short02': 'Textured crop', 'short03': 'Side part', 'afro01': 'Afro'}
CURLS = {'curls-long': dict(label='Long curls', n=150, length=.33, r=.0095, pitch=.030, wide=.0145, out=(.008, .036), seed=4),
         'curls-bob': dict(label='Curly bob', n=165, length=.19, r=.0085, pitch=.024, wide=.0125, out=(.008, .034), seed=8),
         'curls-short': dict(label='Short curls', n=330, length=.062, r=.0068, pitch=.018, wide=.0105, out=(.005, .017), seed=2),
         'waves-long': dict(label='Long waves', n=170, length=.36, r=.0075, pitch=.085, wide=.021, out=(.006, .026), seed=6, flat=True)}


def smooth(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def four(w):
    keep = np.argsort(-w, axis=1, kind='stable')[:, :4]
    kept = np.maximum(np.take_along_axis(w, keep, 1), 0)
    q = np.floor(kept / kept.sum(1, keepdims=True) * 65535 + .5).astype(np.int64)
    q[:, 0] += 65535 - q.sum(1)
    keep[q == 0] = 0
    return keep.astype(np.uint8), q.astype(np.uint16)


def weights(p):
    # Long hair follows the head at the top and the chest further down.
    low = .72 * smooth(EYE[1] - .1 - p[:, 1], 0, .16)
    w = np.zeros((len(p), len(body.names)))
    w[:, BONE['Head']], w[:, BONE['Spine2']] = 1 - low, low
    return four(w)


def neutral(im, uv):
    """Only light and shadow of the strands. The colour comes from the settings."""
    im = im.convert('RGBA').resize((1024, 1024), Image.LANCZOS)
    a = np.asarray(im, np.float32)
    light = a[..., :3] @ np.array([.2126, .7152, .0722], np.float32)
    worn = light[np.clip((1 - uv[:, 1] % 1) * 1023, 0, 1023).astype(int), np.clip(uv[:, 0] % 1 * 1023, 0, 1023).astype(int)]
    # Broad stripes of painted light go, single strands stay.
    wide = np.asarray(Image.fromarray(np.clip(light, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(26)), np.float32)
    mid = max(np.median(worn), 4)
    v = np.clip(.72 * ((light + 6) / (.6 * wide + .4 * mid + 6)) ** .75, .25, 1)
    out = np.dstack([v * 255] * 3 + [a[..., 3]]).astype(np.uint8)
    return Image.fromarray(out)


def write(name, label, g, credits):
    bone, weight = weights(g['p'])
    file = io.BytesIO()
    g['map'].save(file, 'WEBP', quality=84, method=6)
    image = file.getvalue()
    part = {'name': name, 'slot': 'hair', 'points': len(g['p']), 'vertices': len(g['owner']), 'indices': int(g['tri'].size), 'scale': g['scale'], 'map': len(image), 'alpha': True}
    meta = {'version': 1, 'id': name, 'label': label, 'family': 'both', 'hidden': 0, 'pressed': 0, 'parts': [part], 'credits': credits}
    rows = [g['on'].astype(np.uint16), g['share'].astype(np.float32), g['offset'].astype(np.float32), bone, weight, g['owner'].astype(np.uint16), (g['uv'] * [1, -1] + [0, 1]).astype(np.float32), g['tri'].astype(np.uint16)]
    data = json.dumps(meta, separators=(',', ':')).encode() + b'\n' + b''.join(r.tobytes() for r in rows) + image
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f'{name}.hair').write_bytes(gzip.compress(data, 9, mtime=0))
    print(name, (OUT / f'{name}.hair').stat().st_size // 1024, 'KB', g['tri'].shape[0], 'triangles', flush=True)


def fitted(name):
    m = mh.read_mhclo(HAIR / name / f'{name}.mhclo')
    tri, pairs = render_mesh([f for f in m['faces'] if len(f) >= 3], None)
    owner, uvs = np.array([p[0] for p in pairs]), np.array([p[1] for p in pairs])
    return m, tri.astype(int), owner, m['uv'][uvs], mh.fit(m, base)


def community(name):
    m, tri, owner, uv, p = fitted(name)
    picture = next((HAIR / name).glob('*_diffuse.png'))
    write(name, CLO[name], dict(p=p, on=m['verts'], share=m['weights'], offset=m['offsets'], owner=owner, uv=uv, tri=tri, map=neutral(Image.open(picture), uv),
                                scale=[list(m['scales'][a]) if a in m['scales'] else [0, 0, 0] for a in 'xyz']), [{'name': name, **CREDIT}])


# ---- Our own curls
def strands(w, h, rng, soft):
    """Fine lines along the height, in tufts."""
    x = np.zeros(w)
    for step, gain in ((2, .5), (5, .7), (14, 1), (40, .8)):
        k = rng.normal(size=w // step + 3)
        x += gain * np.interp(np.arange(w) / step, np.arange(len(k)), k)
    x = (x - x.mean()) / x.std()
    drift = np.interp(np.arange(h), np.linspace(0, h, 6), rng.normal(size=6)) * 2.5
    rows = np.stack([np.interp(np.arange(w) + d, np.arange(w), x) for d in drift])
    return np.clip(.72 + soft * rows, .3, 1)


def atlas(rng):
    # Left half: eight locks with thin ends. Right half: the short hair below them.
    im = np.zeros((1024, 1024, 2), np.float32)
    for k in range(8):
        lock = strands(64, 1024, rng, .13) * rng.uniform(.88, 1.08)
        u = np.abs(np.linspace(-1, 1, 64))[None]
        y = np.linspace(0, 1, 1024)[:, None]
        edge = 1 - .16 * strands(64, 1024, rng, .5) - .75 * smooth(y, .8, 1)
        im[:, 64 * k:64 * k + 64, 0] = lock * (1 - .16 * u ** 2)
        im[:, 64 * k:64 * k + 64, 1] = np.clip((edge - u) * 9, 0, 1)
    im[:, 512:, 0] = strands(512, 1024, rng, .12) * .86
    # Single hairs at the edge of it.
    y = np.linspace(1, 0, 1024)[:, None] * .17
    im[:, 512:, 1] = np.clip((y - .012 - .0065 * (strands(512, 1024, rng, .5) - .72)) * 260 + .5, 0, 1)
    v = np.clip(im[..., 0], 0, 1) * 255
    return Image.fromarray(np.dstack([v, v, v, im[..., 1] * 255]).astype(np.uint8))


CENTRE = np.array([0, EYE[1] + .035, EYE[2] - .085])
# The hairline, as heights above the eyes: forehead, temple, before the ear, above it, behind it, neck.
LINE = ((0, 25, 45, 62, 78, 96, 116, 135, 180), (.066, .064, .052, .03, .012, .034, .02, -.045, -.072))


def scalp():
    """The skin that hair grows on, and how far each point is from its edge."""
    turn = np.degrees(np.arctan2(np.abs(SKIN[:, 0]), SKIN[:, 2] - CENTRE[2]))
    above = SKIN[:, 1] - EYE[1] - np.interp(turn, *LINE)
    inside = HEAD & (above > -.012) & (np.linalg.norm(SKIN - CENTRE, axis=1) > .06)
    inside &= ~((np.abs(SKIN[:, 0]) > .0745) & (SKIN[:, 1] < EYE[1] + .03) & (turn > 80))
    faces = np.array([f for f in body.tri if inside[f].all()])
    return np.unique(faces), faces, above


def curls(name, label, n, length, r, pitch, wide, out, seed, flat=False):
    rng = np.random.default_rng(seed)
    cap, faces, above = scalp()
    normal = body.normal
    at = np.full(len(SKIN), -1)
    at[cap] = np.arange(len(cap))
    centre = CENTRE
    points, on, uvs, tri = [SKIN[cap] + normal[cap] * .0035], [cap], [], [at[faces]]
    turn = np.arctan2(SKIN[cap, 0], SKIN[cap, 2] - centre[2])
    uvs.append(np.stack([.75 + .24 * turn / np.pi, np.clip((above[cap] + .012) / .17, .003, .997)], 1))
    # Roots spread evenly: take the furthest point again and again.
    spots = surface_points(SKIN, faces, .003)
    t = np.degrees(np.arctan2(np.abs(spots[:, 0]), spots[:, 2] - centre[2]))
    spots = spots[spots[:, 1] - EYE[1] - np.interp(t, *LINE) > .002]
    pick, far = [int(rng.integers(len(spots)))], np.full(len(spots), np.inf)
    while len(pick) < n:
        far = np.minimum(far, np.linalg.norm(spots - spots[pick[-1]], axis=1))
        pick.append(int(far.argmax()))
    trunk = SKIN[(SKIN[:, 1] > EYE[1] - .5)]
    trunk_normal = normal[(SKIN[:, 1] > EYE[1] - .5)]
    tree, near = cKDTree(trunk), cKDTree(SKIN[cap])
    count, step = len(cap), .004
    for k, i in enumerate(pick):
        root = spots[i]
        v = cap[near.query(root)[1]]
        out_dir = normal[v]
        side = np.sign(root[0] + rng.normal(0, .004)) or 1
        room = rng.uniform(*out) * (1 - .45 * smooth(root[2], centre[2] + .03, centre[2] + .08))
        # Away from the parting and a little to the back.
        lean = side * smooth(abs(root[0]), 0, .03) if length > .1 else 2.6 * root[0] / .08 * .3 + rng.normal(0, .35)
        lay = np.array([.8 * lean + .25 * side * (length > .1), .1, -.45 if root[2] > centre[2] else -.1])
        front = smooth(root[2], centre[2] + .03, centre[2] + .08)
        lay = lay + np.array([0, .1, -.75]) * front
        way = out_dir * (.75 - .4 * front) + lay * (.6 if length > .1 else .3)
        way /= np.linalg.norm(way)
        c, path = root + out_dir * .002, []
        size = length * rng.uniform(.82, 1.08) * (1 if root[1] < EYE[1] + .06 else 1.12)
        for s in range(int(size / step)):
            # A lock that slides out over the shoulder ends there.
            if s > 12 and way[1] > -.6 and c[1] < EYE[1] - .12:
                break
            path.append(c.copy())
            pull = .11 if length > .1 else .045
            way = way + np.array([0, -pull, 0]) + rng.normal(0, .02, 3)
            way /= np.linalg.norm(way)
            c = c + way * step
            _, j = tree.query(c, k=4)
            gap = ((c - trunk[j]) * trunk_normal[j]).sum(1).mean()
            want = min(.002 + s * step * .55, room) + r * .6
            if gap < want:
                push = trunk_normal[j].mean(0)
                push /= np.linalg.norm(push)
                c = c + push * (want - gap)
                way = way - push * min(0, way @ push)
                way /= np.linalg.norm(way) + 1e-9
            # Never over the face. This keeps the eyes free.
            if c[2] > EYE[2] - .045 and c[1] < EYE[1] + .062:
                edge = .074 + r
                if abs(c[0]) < edge:
                    c[0] = side * edge
                c[2] = min(c[2], max(EYE[2] - .03, c[2] - .003))
        path = np.array(path)
        tangent = np.gradient(path, axis=0)
        tangent /= np.linalg.norm(tangent, axis=1, keepdims=True) + 1e-9
        a = np.cross(tangent, [.3, .1, .95])
        a /= np.linalg.norm(a, axis=1, keepdims=True) + 1e-9
        b = np.cross(tangent, a)
        s = np.arange(len(path)) * step
        # Curls get tighter to the end and turn away from the face on both sides.
        phase = side * 2 * np.pi * s / pitch * (1 + .25 * s / max(s[-1], .01)) + rng.uniform(0, 6.28)
        radius = r * smooth(s, 0, .03) * rng.uniform(.8, 1.2)
        ring = a * np.cos(phase)[:, None] + b * np.sin(phase)[:, None]
        mid = path + ring * radius[:, None]
        half = wide / 2 * (.65 + .35 * smooth(s, 0, .02)) * rng.uniform(.85, 1.15)
        if flat:
            # Waves: a lock lies on the head and swings from side to side.
            _, j = tree.query(path)
            lie = np.cross(tangent, trunk_normal[j])
            lie /= np.linalg.norm(lie, axis=1, keepdims=True) + 1e-9
            mid = path + lie * (radius * np.sin(phase))[:, None] + trunk_normal[j] * (radius * .5 * np.cos(phase))[:, None]
            across = lie
        else:
            across = tangent * .85 + np.cross(ring, tangent) * .3
            across /= np.linalg.norm(across, axis=1, keepdims=True)
        every = max(1, int(round(pitch / (6 if flat else 9) / step)))
        take = np.unique(np.r_[np.arange(0, len(path), every), len(path) - 1])
        m = len(take)
        width = (half * np.ones(len(path)))[take][:, None]
        points += [mid[take] - across[take] * width, mid[take] + across[take] * width]
        on += [np.full(2 * m, v)]
        lane = rng.integers(8)
        t = 1 - s[take] / s[-1]
        uvs += [np.stack([np.full(m, (lane + .04) / 16), .002 + .996 * t], 1), np.stack([np.full(m, (lane + .96) / 16), .002 + .996 * t], 1)]
        q = np.arange(m - 1)
        tri.append(np.r_[np.c_[count + q, count + m + q, count + q + 1], np.c_[count + q + 1, count + m + q, count + m + q + 1]])
        count += 2 * m
    p, on, uv, tri = np.vstack(points), np.concatenate(on), np.vstack(uvs), np.vstack(tri)
    clo = fitted('short02')[0]
    write(name, label, dict(p=p, on=np.stack([on] * 3, 1), share=np.tile([1, 0, 0], (len(p), 1)), offset=p - base[on], owner=np.arange(len(p)), uv=uv, tri=tri, map=atlas(rng),
                            scale=[[*clo['scales'][a][:2], abs(base[clo['scales'][a][0], i] - base[clo['scales'][a][1], i])] for i, a in enumerate('xyz')]),
          [{'name': name, 'author': 'Human Studio Community', 'license': 'CC0', 'pack': 'own'}])


if __name__ == '__main__':
    for name in sys.argv[3:] or [*CLO, *CURLS]:
        community(name) if name in CLO else curls(name, **CURLS[name])
