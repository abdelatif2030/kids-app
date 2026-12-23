"""Shrinks the colouring page drawings (not the masks): a black-and-white drawing is stored as a 16-grey PNG.

    python -X utf8 tools/coloring_compress.py        (every page under assets/coloring)

A page with real colour in it is left as it is; a page is only rewritten when the new file is smaller.
"""
import io
import time
from pathlib import Path

from PIL import Image, ImageChops

ASSETS = Path(__file__).resolve().parent.parent / 'assets' / 'coloring'


def compress(path: Path) -> int:
    """Returns the bytes saved (0 when the file is left alone)."""
    im = Image.open(path)
    if im.mode == 'P' and len(im.getcolors(256) or []) <= 16:
        return 0
    rgb = im.convert('RGBA')
    if rgb.getchannel('A').getextrema()[0] < 255:
        return 0
    rgb = rgb.convert('RGB')
    grey = rgb.convert('L')
    spread = ImageChops.difference(rgb, Image.merge('RGB', (grey, grey, grey))).getextrema()
    if max(hi for _, hi in spread) > 12:
        return 0
    out = io.BytesIO()
    grey.quantize(16, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(out, 'PNG', optimize=True)
    saved = path.stat().st_size - out.tell()
    if saved <= 0:
        return 0
    for attempt in range(5):  # Windows may hold the file for a moment (virus scanner, indexer)
        try:
            path.write_bytes(out.getvalue())
            break
        except OSError:
            if attempt == 4:
                raise
            time.sleep(1)
    return saved


if __name__ == '__main__':
    total = sum(compress(p) for p in ASSETS.glob('*/*.png'))
    print(f'saved {total / 1e6:.1f} MB')
