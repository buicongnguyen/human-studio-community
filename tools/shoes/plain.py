# Human Studio Community - (c) 2026 Bui Cong Nguyen - SolluxLabs.com
# SPDX-License-Identifier: MPL-2.0
"""Offline only. Takes the marks of real makers off the pictures of the shoes, and puts the plain pictures back.

    python tools/shoes/plain.py web                 change every .glb and .outfit file below this folder
    python tools/shoes/plain.py web --look folder   write the pictures before and after as PNG, and change nothing

The MakeHuman sneakers were painted from photographs of real shoes. Run this after every tool that writes characters,
children or outfits. `plain.json` holds the places of the marks and the checksums of the pictures, old and plain:
an old picture is exchanged, a plain one stays, and a shoe with any other picture stops the tool before it writes.

How a mark goes away: the picture is split into its light (soft) and its grain (fine). Below the mark the light is
drawn anew from the edge inwards, so there is no step. The grain comes from a place next to it: from the same leather,
or from the piece of cloth or rubber whose surroundings fit best. New holes are copies of the holes beside them.
A whole band that draws the sign of a maker gets the color of the leather beside it.
"""
import argparse
import gzip
import hashlib
import io
import json
import re
import struct
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, JpegImagePlugin
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import spsolve

PLAN = json.loads(Path(__file__).with_name('plain.json').read_text(encoding='utf-8'))
SIDE = 1024  # All places are given in points of a picture of this size.
NAME = re.compile(r'sneaker|\bshoes\b|^system_shoes', re.I)  # The shoes that come from MakeHuman's own collection.


def digest(data):
    return hashlib.sha256(data).hexdigest()


# ---- light and grain ----

def soft(img, known, size):
    """The light: a blur that only looks at known points. Far from all of them it looks farther."""
    k, out, sure = known.astype(np.float32), None, None
    for wide in (size, 3 * size, 9 * size, 27 * size):
        weight = cv2.GaussianBlur(k, (0, 0), wide)
        part = cv2.GaussianBlur(img * k[..., None], (0, 0), wide) / np.maximum(weight, 1e-6)[..., None]
        if out is None:
            out, sure = part, weight > .02
        else:
            out = np.where(sure[..., None], out, part)
            sure = sure | (weight > .02)
        if sure.all():
            break
    return out


def inwards(light, hole):
    """Below the hole every point is the mean of its four neighbours, from the edge inwards."""
    y, x = np.nonzero(hole)
    number = np.full(hole.shape, -1)
    number[y, x] = np.arange(len(y))
    rows, cols, right = [], [], np.zeros((len(y), 3))
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
        near = number[y + dy, x + dx]
        inside = near >= 0
        rows.append(np.nonzero(inside)[0])
        cols.append(near[inside])
        np.add.at(right, np.nonzero(~inside)[0], light[y + dy, x + dx][~inside])
    rows, cols, n = np.concatenate(rows), np.concatenate(cols), len(y)
    matrix = coo_matrix((np.r_[-np.ones(len(rows)), np.full(n, 4.)], (np.r_[rows, np.arange(n)], np.r_[cols, np.arange(n)])), (n, n)).tocsc()
    out = light.copy()
    for c in range(3):
        out[y, x, c] = spsolve(matrix, right[:, c])
    return out


def area(points):
    out = np.zeros((SIDE, SIDE), np.uint8)
    cv2.fillPoly(out, [np.round(np.array(points) * 16).astype(np.int32)], 1, shift=4)
    return out > 0


def grow(mask, by):
    size = 2 * abs(by) + 1
    shape = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (size, size))
    return (cv2.dilate if by > 0 else cv2.erode)(mask.astype(np.uint8), shape) > 0


def feather(mask, width):
    """1 inside, and a soft edge that ends `width` points outside."""
    away = cv2.distanceTransform((~mask).astype(np.uint8), cv2.DIST_L2, 5)
    t = np.clip(1 - away / width, 0, 1)
    return (t * t * (3 - 2 * t))[..., None]


def noise(sample, shape, rng):
    """Any amount of grain with the look of a small sample: the same strengths of all waves, in a new order."""
    h, w = np.maximum(shape, 256)
    mean = sample.mean((0, 1))
    window = np.outer(np.hanning(sample.shape[0] + 2)[1:-1], np.hanning(sample.shape[1] + 2)[1:-1])
    spot = np.zeros((h, w, 3))
    spot[:sample.shape[0], :sample.shape[1]] = (sample - mean) * window[..., None] / np.sqrt((window ** 2).sum())
    turn = np.fft.fft2(rng.standard_normal((h, w)))
    return np.stack([np.real(np.fft.ifft2(np.fft.fft2(spot[..., c]) * turn)) for c in range(3)], 2)[:shape[0], :shape[1]]


# ---- the kinds of repair ----

def smooth(whole, place, rng):
    """Plain leather or rubber: new light, and the grain of a sample beside it. With `holes`, rows of holes go on."""
    x0, y0, x1, y1 = place['box']
    here = np.s_[y0:y1, x0:x1]
    img = whole[here]
    mark = np.zeros(img.shape[:2], bool)
    for shape in place['shapes']:
        inside = area(shape)[here]
        if 'darker' in place:
            # Only the largest dark spot: the stripe, and not a hole next to it.
            _, number, stats, _ = cv2.connectedComponentsWithStats((inside & (img.mean(2) < place['darker'])).astype(np.uint8))
            inside = number == 1 + stats[1:, 4].argmax()
        mark |= inside
    mark = grow(mark, place.get('edge', 3))
    if 'keep' in place:
        mark &= ~area(place['keep'])[here]
    surface = area(place['surface'])[here] if 'surface' in place else np.ones_like(mark)
    # What is no plain surface may not lend its light: holes, seams, other parts.
    flat = surface & ~mark & ~grow(dents(img, place.get('dents', 14)), 2)
    fresh = inwards(soft(img, flat, place.get('blur', 4)), mark)
    x0, y0, x1, y1 = place['grain']
    sample = whole[y0:y1, x0:x1]
    fresh += noise(sample - soft(sample, np.ones(sample.shape[:2]), 4), mark.shape, rng) * place.get('strength', 1)
    part = img + (fresh - img) * feather(mark, 2)
    if 'holes' in place:
        # How much darker each point of the old holes is than leather without holes.
        dark = dents(part, 14)
        wide = grow(dark, 3)
        rim = np.zeros_like(wide)
        rim[1:-1, 1:-1] = True
        ratio = (part + 1) / (inwards(soft(part, surface & ~wide, 3), wide & grow(surface, 6) & rim) + 1)
        _, number = cv2.connectedComponents(dark.astype(np.uint8))
        x0, y0 = place['box'][:2]
        for x, y, fx, fy, turn, size in place['holes']:
            part = hole(part, ratio, number, x - x0, y - y0, round(fx) - x0, round(fy) - y0, turn, size)
    out = whole.copy()
    out[here] = part
    return out


def dents(img, depth):
    """Points that are darker than what is around them: holes, seams, stitches."""
    grey = cv2.GaussianBlur(img.mean(2), (0, 0), .7)
    return cv2.morphologyEx(grey, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (25, 25))) - grey > depth


def hole(out, ratio, number, x, y, fx, fy, turn, size, r=16):
    """A copy of the hole at (fx, fy) for the place (x, y)."""
    part = np.s_[fy - r:fy + r + 1, fx - r:fx + r + 1]
    middle = number[fy - 4:fy + 5, fx - 4:fx + 5]
    if not middle.any():
        raise SystemExit(f'No hole at {fx}, {fy}')
    mine = number[part] == np.bincount(middle[middle > 0]).argmax()
    detail = ((ratio[part] - 1) * feather(grow(mine, 1), 3.5)).astype(np.float32)
    move = cv2.getRotationMatrix2D((r, r), turn, size)
    move[:, 2] += x - round(x), y - round(y)
    detail = cv2.warpAffine(detail, move, (2 * r + 1, 2 * r + 1), flags=cv2.INTER_CUBIC)
    to = np.s_[round(y) - r:round(y) + r + 1, round(x) - r:round(x) + r + 1]
    result = out.copy()
    result[to] = out[to] * (1 + detail)
    return result


def borrow(img, place, rng):
    """Cloth or rubber with a pattern: the piece from `source` whose surroundings fit best to those of the mark."""
    mark = np.zeros((SIDE, SIDE), bool)
    for shape in place['shapes']:
        mark |= area(shape)
    if 'lighter' in place:
        mark &= grow(img.max(2) - img.min(2) < place['lighter'], 1)
    if 'darker' in place:
        mark &= grow(img.mean(2) < place['darker'], 1)
    mark = grow(mark, place.get('edge', 3))
    ring = grow(mark, place.get('ring', 7)) & ~mark
    y, x = np.nonzero(ring | mark)
    y0, y1, x0, x1 = y.min(), y.max() + 1, x.min(), x.max() + 1
    blur = place.get('blur', 6)
    free = ~mark
    for shape in place.get('avoid', []):
        free &= ~area(shape)
    light = soft(img, free, blur)
    if 'source' in place:
        allowed = area(place['source']) & free
    else:
        allowed = free
    fine = (img - light).astype(np.float32)
    weight = ring[y0:y1, x0:x1].astype(np.float32)
    score = cv2.matchTemplate(fine, fine[y0:y1, x0:x1] * weight[..., None], cv2.TM_SQDIFF, mask=np.dstack([weight] * 3))
    # The light of the source should be alike too, so that the grain is as strong as here.
    want = light[y0:y1, x0:x1][ring[y0:y1, x0:x1]].mean(0)
    for c in range(3):
        score += (place.get('alike', 1) * (light[:score.shape[0], :score.shape[1], c] * 0 + cv2.boxFilter(light[..., c], -1, (x1 - x0, y1 - y0), anchor=(0, 0))[:score.shape[0], :score.shape[1]] - want[c]) ** 2 * weight.sum()).astype(np.float32)
    need = (ring | mark)[y0:y1, x0:x1].astype(np.uint8)
    bad = cv2.filter2D((~allowed).astype(np.float32), -1, need.astype(np.float32), anchor=(0, 0), borderType=cv2.BORDER_CONSTANT)[:score.shape[0], :score.shape[1]]
    score[bad > .5] = np.inf
    if not np.isfinite(score).any():
        raise SystemExit('No source for ' + place['what'])
    sy, sx = np.unravel_index(np.argmin(score), score.shape)
    fresh = inwards(light, mark) if place.get('light', 'inwards') == 'inwards' else light
    moved = fresh.copy()
    moved[y0:y1, x0:x1] += fine[sy:sy + y1 - y0, sx:sx + x1 - x0]
    return img + (moved - img) * feather(mark, place.get('feather', 2.5))


def dye(img, place, rng):
    """A pale part gets the color of the leather beside it, and keeps its folds, its shine and its grain."""
    inside = np.zeros((SIDE, SIDE), bool)
    for shape in place['shapes']:
        inside |= area(shape)
    # Blue is below zero here, white and sand are above. In between lies the soft edge of the part.
    pale = np.clip(((img[..., 0] - img[..., 2]) / np.maximum(img.max(2), 30) + .5) / .45, 0, 1)
    pale = (pale * pale * (3 - 2 * pale))[..., None] * feather(inside, 2)
    grey = img.mean(2, keepdims=True)
    light = soft(np.repeat(grey, 3, 2), inside & (grey[..., 0] > 80) & (pale[..., 0] > .9), 8)[..., :1]
    # A white place becomes a little lighter leather, not light blue.
    shine = np.minimum(grey / light, 1.6) * (light / np.median(light[inside])) ** .35
    return img + (np.array(place['color'], np.float32) * shine - img) * pale


def plain(img, shoe):
    """The whole picture without marks, as floats. `img` may have any size."""
    full = img.astype(np.float32)
    scale = SIDE // img.shape[0]
    if scale > 1:
        full = cv2.resize(full, (SIDE, SIDE), interpolation=cv2.INTER_CUBIC)
    new = full
    for i, place in enumerate(PLAN['shoes'][shoe]['places']):
        new = {'smooth': smooth, 'borrow': borrow, 'dye': dye}[place['how']](new, place, np.random.default_rng(i + 1))
    change = new - full
    if scale > 1:
        change = cv2.resize(change, img.shape[1::-1], interpolation=cv2.INTER_AREA)
    # Exactly the old points where nothing was changed.
    touched = np.abs(change).max(2) > .35
    return np.where(touched[..., None], np.clip(np.round(img + change), 0, 255), img).astype(np.uint8), touched


def picture(data, shoe):
    """The bytes of the plain picture, stored as the old one was."""
    old = Image.open(io.BytesIO(data))
    img = np.asarray(old.convert('RGB'))
    new, touched = plain(img, shoe)
    out = io.BytesIO()
    if old.format == 'JPEG':
        Image.fromarray(new).save(out, 'JPEG', qtables=old.quantization, subsampling=JpegImagePlugin.get_sampling(old), optimize=True)
    elif old.format == 'WEBP':
        Image.fromarray(new).save(out, 'WEBP', quality=86, method=6)
    else:
        raise SystemExit('Unknown kind of picture')
    return out.getvalue(), img, new, touched


# ---- the files ----

def glb(data):
    """The pictures of shoes in a GLB as {bufferView: (bytes, name)}, and a function that puts others in their place."""
    if data[:4] != b'glTF':
        raise SystemExit('This is not a GLB file')
    size = struct.unpack_from('<I', data, 12)[0]
    doc, start = json.loads(data[20:20 + size]), 28 + size
    views, shoes = doc['bufferViews'], {}

    def write(key):
        return f'"{key}":'.encode() + json.dumps(doc[key], separators=(',', ':')).encode()

    was = {key: write(key) for key in ('bufferViews', 'buffers')}

    def body(i):
        at = start + views[i].get('byteOffset', 0)
        return data[at:at + views[i]['byteLength']]

    for m in doc.get('materials', []):
        slot = m.get('pbrMetallicRoughness', {}).get('baseColorTexture')
        if slot and NAME.search(m.get('name', '')):
            view = doc['images'][doc['textures'][slot['index']]['source']]['bufferView']
            shoes[view] = body(view), m['name']

    def put(new):
        """What lies behind a picture moves, and nothing else changes. Every part begins at a multiple of four."""
        bodies, out, at = [body(i) for i in range(len(views))], [], 0
        for i in sorted(range(len(views)), key=lambda i: views[i].get('byteOffset', 0)):
            part = new.get(i, bodies[i])
            views[i].update(byteOffset=at, byteLength=len(part))
            out += [part, bytes(-len(part) % 4)]
            at += len(part) + -len(part) % 4
        doc['buffers'][0]['byteLength'] = at
        text = data[20:20 + size].rstrip(b' ')
        for key, old in was.items():
            if text.count(old) != 1:
                raise SystemExit('The places of the pictures are written in another way')
            text = text.replace(old, write(key))
        text += b' ' * (-len(text) % 4)
        return b''.join([struct.pack('<4sIIII', b'glTF', 2, 28 + len(text) + at, len(text), 0x4E4F534A), text, struct.pack('<II', at, 0x004E4942), *out])
    return shoes, put


def outfit(data):
    """The same for an outfit. Its pictures lie behind all numbers, in the order of the parts."""
    raw = gzip.decompress(data)
    line = raw.index(b'\n')
    meta, bodies, shoes = json.loads(raw[:line]), [], {}
    start = at = len(raw) - sum(p.get(k) or 0 for p in meta['parts'] for k in ('map', 'normal'))
    for i, p in enumerate(meta['parts']):
        for key in ('map', 'normal'):
            if p.get(key):
                bodies.append((i, key, raw[at:at + p[key]]))
                at += p[key]
                if key == 'map' and NAME.search(p['name']):
                    shoes[i] = bodies[-1][2], p['name']

    def put(new):
        out = []
        for i, key, part in bodies:
            part = new.get(i, part) if key == 'map' else part
            meta['parts'][i][key] = len(part)
            out.append(part)
        return gzip.compress(json.dumps(meta, separators=(',', ':')).encode() + raw[line:start] + b''.join(out), 9, mtime=0)
    return shoes, put


def main():
    ask = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ask.add_argument('where', nargs='+', type=Path, help='files, or folders with files')
    ask.add_argument('--look', type=Path, help='write the pictures before and after into this folder, and change no file')
    ask.add_argument('--learn', action='store_true', help='store the checksums of the new pictures in plain.json')
    a = ask.parse_args()
    files = [f for w in a.where for f in ([w] if w.is_file() else sorted([*w.rglob('*.glb'), *w.rglob('*.outfit')]))]
    known, done, ready = PLAN['pictures'], {p['plain'] for p in PLAN['pictures'].values()} | set(PLAN['fine']), []
    made, stay = {}, 0
    for file in files:
        data = file.read_bytes()
        shoes, put = (outfit if file.suffix == '.outfit' else glb)(data)
        new = {}
        for key, (body, name) in shoes.items():
            seen = digest(body)
            if seen in done:
                stay += 1
                continue
            if seen not in known:
                raise SystemExit(f'{file}: nobody has looked at this picture of "{name}" yet ({seen}). Nothing was changed.')
            if seen not in made:
                made[seen] = picture(body, known[seen]['shoe'])
                if digest(made[seen][0]) != known[seen]['plain']:
                    if not a.learn:
                        raise SystemExit(f'{file}: the new picture is not the one in plain.json. Other versions of the tools? Look at it with --look, then use --learn. Nothing was changed.')
                    known[seen]['plain'] = digest(made[seen][0])
            new[key] = made[seen][0]
        if new:
            ready.append((file, len(data), put(new)))
    for seen, (body, old, new, touched) in made.items():
        away = np.abs(np.asarray(Image.open(io.BytesIO(body)).convert('RGB')).astype(int) - old)[~grow(touched, 8)]
        print(f"{known[seen]['what']}: {touched.mean():.1%} of the picture is new. Elsewhere at most {away.max()} steps of 255 away, {away.mean():.3f} on average.")
        if a.look:
            a.look.mkdir(parents=True, exist_ok=True)
            Image.fromarray(old).save(a.look / f'{seen[:10]}-before.png')
            Image.open(io.BytesIO(body)).save(a.look / f'{seen[:10]}-after.png')
    if a.look:
        return
    for file, before, data in ready:
        file.write_bytes(data)
        print(f'{file.name}: {before} -> {len(data)} bytes')
    if a.learn:
        table = Path(__file__).with_name('plain.json')
        text = table.read_text(encoding='utf-8')
        for seen in made:
            text = re.sub(f'("{seen}": {{[^}}]*"plain": ")[0-9a-f]*', lambda m: m[1] + known[seen]['plain'], text)
        table.write_text(text, encoding='utf-8', newline='\n')
    print(f'{len(files)} files, {len(ready)} changed, {stay} pictures of shoes were plain already.')


if __name__ == '__main__':
    main()
