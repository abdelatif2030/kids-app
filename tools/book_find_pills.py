# Finds the purple title pills of the 9 library pictures (assets/book_stories_ui/*.webp) and prints their boxes in 0..1 coordinates,
# so the app can put invisible tap areas over them. Pure PIL. Writes debug overlays to the scratch folder given as argv[1].
import sys, os
from PIL import Image, ImageDraw, ImageFilter
from collections import deque
out = sys.argv[1] if len(sys.argv) > 1 else None
res = {}
for name in ['hub'] + [f's{i}' for i in range(1, 9)]:
    im = Image.open(f'assets/book_stories_ui/{name}.webp').convert('RGB')
    W, H = im.size
    k = 4
    sm = im.resize((W // k, H // k), Image.BILINEAR)
    w, h = sm.size
    px = sm.load()
    mask = Image.new('L', (w, h), 0)
    mp = mask.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            if 40 <= r <= 135 and 30 <= g <= 100 and 150 <= b <= 235 and b - g > 80 and b - r > 60:
                mp[x, y] = 255
    mask = mask.filter(ImageFilter.MaxFilter(9))
    mp = mask.load()
    seen = [[False] * w for _ in range(h)]
    boxes = []
    for y0 in range(h):
        for x0 in range(w):
            if mp[x0, y0] and not seen[y0][x0]:
                q = deque([(x0, y0)]); seen[y0][x0] = True
                xs, ys, n = [x0], [y0], 0
                x1 = x2 = x0; y1 = y2 = y0
                while q:
                    x, y = q.popleft(); n += 1
                    x1 = min(x1, x); x2 = max(x2, x); y1 = min(y1, y); y2 = max(y2, y)
                    for dx in (-1, 0, 1):
                        for dy in (-1, 0, 1):
                            a, b2 = x + dx, y + dy
                            if 0 <= a < w and 0 <= b2 < h and mp[a, b2] and not seen[b2][a]:
                                seen[b2][a] = True; q.append((a, b2))
                bw, bh = x2 - x1 + 1, y2 - y1 + 1
                if n > 400 and bw > 25 and bh > 8 and bw / bh > 1.5:
                    boxes.append((x1 / w, y1 / h, (x2 + 1) / w, (y2 + 1) / h, n))
    boxes.sort(key=lambda b: (round(b[1] * 5), b[0]))
    res[name] = boxes
    print(name, len(boxes))
    for b in boxes: print('   %.3f %.3f %.3f %.3f  n=%d' % b)
    if out:
        os.makedirs(out, exist_ok=True)
        ov = im.copy(); d = ImageDraw.Draw(ov)
        for i, b in enumerate(boxes):
            d.rectangle([b[0] * W, b[1] * H, b[2] * W, b[3] * H], outline=(255, 255, 0), width=6)
            d.text((b[0] * W + 8, b[1] * H + 8), str(i + 1), fill=(255, 255, 0))
        ov.thumbnail((1200, 700)); ov.save(os.path.join(out, name + '_pills.png'))
