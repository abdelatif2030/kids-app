"""Builds the streamed picture stories: recompressed pages, covers, index.json.

Run: python tools/picture_stories/build.py
Reads page pictures and the two caption packages (copied from the shared
Drive folder), writes the folder that is uploaded to the media host, and the
same index.json into assets/picture_stories/ (bundled with the app).
Captions and titles are copied exactly as written.
"""
import glob
import json
import os
import sys

from PIL import Image

SRC = 'D:/dev-work/stories_s04/src'
CAPTIONS = 'D:/dev-work/stories_stream/_captions'
OUT = 'D:/dev-work/stories_stream/stories_s04'
ASSET = os.path.join(os.path.dirname(__file__), '..', '..', 'assets',
                     'picture_stories', 'index.json')
LONG_SIDE = 1200
COVER_LONG_SIDE = 480


def shrink(image, long_side):
    scale = long_side / max(image.size)
    if scale >= 1:
        return image
    size = (round(image.width * scale), round(image.height * scale))
    return image.resize(size, Image.LANCZOS)


def ages(story_id):
    # S31 is a dark night scene: 5 and up. The packages give no ages.
    return (5, 8) if story_id == 'S31' else (3, 8)


def main():
    packages = {}
    for path in glob.glob(f'{CAPTIONS}/*/STORY_*.json'):
        with open(path, encoding='utf-8') as f:
            data = json.load(f)
        packages[data['id']] = data

    stories, problems = [], []
    for story_id in [f'S{n:02d}' for n in range(4, 56)]:
        data = packages.get(story_id)
        lines = {} if data is None else {
            c['page']: c['line'] for c in data.get('captions', [])}
        pages = [f'{SRC}/{story_id}/{story_id}_p{n:02d}'
                 f'{"_cover" if n == 1 else ""}.webp' for n in range(1, 13)]
        if any(not str(lines.get(n, '')).strip() for n in range(1, 13)):
            problems.append(f'{story_id}: caption missing')
            continue
        if any(not os.path.exists(p) for p in pages):
            problems.append(f'{story_id}: page picture missing')
            continue
        os.makedirs(f'{OUT}/{story_id}', exist_ok=True)
        for n, path in enumerate(pages, 1):
            with Image.open(path) as image:
                image = image.convert('RGB')
                shrink(image, LONG_SIDE).save(
                    f'{OUT}/{story_id}/p{n:02d}.webp', 'WEBP',
                    quality=78, method=6)
                if n == 1:
                    shrink(image, COVER_LONG_SIDE).save(
                        f'{OUT}/{story_id}/cover.webp', 'WEBP',
                        quality=78, method=6)
        low, high = ages(story_id)
        stories.append({
            'id': story_id,
            'title': data['title'],
            'pages': 12,
            'minAge': low,
            'maxAge': high,
            'captions': [lines[n] for n in range(1, 13)],
        })

    text = json.dumps({'stories': stories}, ensure_ascii=False,
                      separators=(',', ':'))
    for path in (f'{OUT}/index.json', ASSET):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, 'w', encoding='utf-8', newline='\n') as f:
            f.write(text)
    total = sum(os.path.getsize(os.path.join(d, name))
                for d, _, names in os.walk(OUT) for name in names)
    print(f'{len(stories)} stories, {total / 1e6:.1f} MB in {OUT}')
    for problem in problems:
        print('LEFT OUT', problem)
    return 1 if problems else 0


if __name__ == '__main__':
    sys.exit(main())
