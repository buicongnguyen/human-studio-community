# Offline helper of bake.mjs: makes a picture smaller, and paints over every part of the skin that is not used.
import json, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
source, target, *uv = sys.argv[1:]
im = Image.open(source)
if uv:
    im = im.convert('RGB'); w, h = im.size
    mask = Image.new('L', im.size); draw = ImageDraw.Draw(mask)
    for part in json.load(open(uv[0])):
        for i in range(0, len(part), 3):
            draw.polygon([(u * w, v * h) for u, v in part[i:i + 3]], fill=255, outline=255)
    mask = mask.filter(ImageFilter.MaxFilter(9))
    pixels = np.asarray(im); used = np.asarray(mask) > 0
    print('skin kept', used.mean())
    im = Image.composite(im, Image.new('RGB', im.size, tuple(int(v) for v in np.median(pixels[used], axis=0))), mask)
elif max(im.size) > 1024:
    im.thumbnail((1024, 1024), Image.LANCZOS)
im.save(target, quality=88) if target.endswith('.jpg') else im.save(target, optimize=True)
