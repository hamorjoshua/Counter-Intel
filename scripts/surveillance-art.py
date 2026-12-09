"""Turn clean generated masters into surveillance prints.

Masters live in docs/art/surveillance/source as <id>-<supports|disputes>-<street|aerial>[-1|-3].<jpg|png|webp>.
Each becomes src/station/art/surveillance/<same name>.webp: greyscale, a darkroom tone curve,
uneven exposure, a vignette and a little softening. Grain is laid over in the browser from
one shared texture, so the prints stay small enough to keep offline.

    python3 scripts/surveillance-art.py            # process new or changed masters
    python3 scripts/surveillance-art.py --all      # reprocess everything
"""
import sys, zlib
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter, ImageOps

REPO = Path(__file__).resolve().parents[1]
SOURCE = REPO / 'docs/art/surveillance/source'
OUT = REPO / 'src/station/art/surveillance'
SIZES = {'street': (1200, 800), 'aerial': (1200, 1200)}
# Per kind: (softening radius, contrast, black point, white point, vignette depth)
LOOK = {'street': (0.7, 1.18, 0.07, 0.95, 0.42), 'aerial': (0.9, 1.10, 0.04, 0.97, 0.26)}

def kind_of(name):
    return 'aerial' if '-aerial' in name else 'street'

def process(path):
    name = path.stem
    kind = kind_of(name)
    blur, contrast, black, white, vignette = LOOK[kind]
    rng = np.random.default_rng(zlib.crc32(name.encode()))
    img = ImageOps.fit(Image.open(path).convert('L'), SIZES[kind], Image.LANCZOS)
    img = img.filter(ImageFilter.GaussianBlur(blur))
    a = np.asarray(img).astype(float) / 255
    # Darkroom curve: an S around mid-grey, then crush the blacks and clip the whites a little.
    a = 0.5 + (a - 0.5) * contrast
    a = np.clip((a - black) / (white - black), 0, 1)
    a = a * a * (3 - 2 * a) * 0.35 + a * 0.65
    h, w = a.shape
    y, x = np.mgrid[0:h, 0:w]
    # Uneven exposure: the print is a shade denser towards one side.
    angle = rng.uniform(0, 2 * np.pi)
    ramp = ((x / w - .5) * np.cos(angle) + (y / h - .5) * np.sin(angle))
    a *= 1 - rng.uniform(.04, .10) * (ramp + .5)
    # Lens and enlarger fall-off.
    r = np.hypot((x - w / 2) / (w / 2), (y - h / 2) / (h / 2)) / np.sqrt(2)
    a *= 1 - vignette * r ** 2.2
    out = Image.fromarray((np.clip(a, 0, 1) * 255).round().astype('uint8'))
    target = OUT / (name + '.webp')
    out.save(target, quality=74, method=6)
    return target

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    every = '--all' in sys.argv
    for path in sorted(SOURCE.iterdir()):
        if path.suffix.lower() not in ('.jpg', '.jpeg', '.png', '.webp'):
            continue
        target = OUT / (path.stem + '.webp')
        if every or not target.exists() or target.stat().st_mtime < path.stat().st_mtime:
            done = process(path)
            print(f'{done.relative_to(REPO)}  {done.stat().st_size // 1024} KB')

main()
