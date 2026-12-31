# Human Studio Community - (c) 2026 Bui Cong Nguyen - SolluxLabs.com
# SPDX-License-Identifier: MPL-2.0
"""Offline only. Takes the double arc off the back pockets of the jeans, because it recalls the jeans of a real maker.

    python tools/costume/pockets.py web/outfits                 change every .outfit file in this folder
    python tools/costume/pockets.py web/outfits --look folder   write the pockets before and after as PNG, and change nothing

Run this after the tool that writes the outfits. `pockets.json` holds the checksums of the pictures, old and plain: an old
picture is exchanged and every other one stays. Cloth from the same pocket, a little higher up, takes the place of the arc,
in the same column, so the upright seams go on. In the relief picture its light is matched to the edge above and below.
"""
import argparse
import gzip
import hashlib
import io
import json
from pathlib import Path

import numpy as np
from PIL import Image

TABLE = Path(__file__).with_name('pockets.json')
ARCS = (692, 184, 840, 230), (850, 181, 998, 227)  # Left, top, right and bottom of the arcs, in points of a picture of 1024.


def digest(data):
    return hashlib.sha256(data).hexdigest()


def clean(body, relief):
    old = np.asarray(Image.open(io.BytesIO(body)).convert('RGB')).astype(float)
    assert old.shape == (1024, 1024, 3)
    new = old.copy()
    for left, top, right, bottom in ARCS:
        for x in range(left, right + 1):
            seam = x <= left + 20 or x >= right - 20
            for y in range(top, bottom + 1):
                if seam and y > top + 17:
                    continue
                v = y - 36 if seam else y - 32 if y <= top + 22 else y - 48
                cloth = old[v, x]
                if relief:
                    above, below = old[top - 8:top - 1, x].mean(0), old[bottom + 1:bottom + 8, x].mean(0)
                    cloth = cloth + (above - below) * (bottom - y) / (bottom - top) + below - old[v - 3:v + 4, x].mean(0)
                share = min(1, min(x - left, right - x, bottom - y, y - top) / 2)
                new[y, x] = old[y, x] * (1 - share) + cloth * share
    store = io.BytesIO()
    new = np.clip(np.rint(new), 0, 255).astype(np.uint8)
    Image.fromarray(new).save(store, 'WEBP', quality=94, method=6)
    return store.getvalue(), old.astype(np.uint8)


def main():
    ask = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ask.add_argument('where', type=Path)
    ask.add_argument('--look', type=Path, help='write the pockets before and after into this folder, and change no file')
    ask.add_argument('--learn', action='store_true', help='store the checksums of the new pictures in pockets.json')
    a = ask.parse_args()
    table, made = json.loads(TABLE.read_text(encoding='utf-8')), {}
    for file in sorted(a.where.glob('*.outfit')) if a.where.is_dir() else [a.where]:
        data = file.read_bytes()
        raw = gzip.decompress(data)
        line = raw.index(b'\n')
        meta, out, changed = json.loads(raw[:line]), [], False
        start = at = len(raw) - sum(p.get(k) or 0 for p in meta['parts'] for k in ('map', 'normal'))
        for p in meta['parts']:
            for key in ('map', 'normal'):
                if not p.get(key):
                    continue
                body = raw[at:at + p[key]]
                at += p[key]
                seen = digest(body)
                if seen in table:
                    if seen not in made:
                        made[seen] = clean(body, key == 'normal')
                        if digest(made[seen][0]) != table[seen]['plain']:
                            if not (a.learn or a.look):
                                raise SystemExit(f'{file}: the new picture is not the one in pockets.json. Look at it with --look, then use --learn. Nothing was changed in this file.')
                            table[seen]['plain'] = digest(made[seen][0])
                    body, changed = made[seen][0], True
                    p[key] = len(body)
                out.append(body)
        if changed and not a.look:
            packed = gzip.compress(json.dumps(meta, separators=(',', ':'), ensure_ascii=False).encode() + raw[line:start] + b''.join(out), 9, mtime=0)
            file.write_bytes(packed)
            print(f'{file.name}: {len(data)} -> {len(packed)} bytes')
    for seen, (body, old) in made.items():
        new, away = np.asarray(Image.open(io.BytesIO(body)).convert('RGB')).astype(int), np.ones((1024, 1024), bool)
        for left, top, right, bottom in ARCS:
            away[top - 8:bottom + 9, left - 8:right + 9] = False
        step = np.abs(new - old)[away]
        print(f"{table[seen]['what']}: elsewhere at most {step.max()} steps of 255 away, {step.mean():.3f} on average")
        if a.look:
            a.look.mkdir(parents=True, exist_ok=True)
            both = np.concatenate([old[90:300, 660:1020], new[90:300, 660:1020].astype(np.uint8)], 1)
            Image.fromarray(both).resize((1440, 420), Image.LANCZOS).save(a.look / f'{seen[:10]}.png')
    if a.learn:
        TABLE.write_text(json.dumps(table, indent=1) + '\n', encoding='utf-8', newline='\n')


if __name__ == '__main__':
    main()
