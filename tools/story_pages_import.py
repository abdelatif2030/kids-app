"""Makes a page-per-picture story folder for the 90-story reader from Instinct's delivery (narration zip, timing csv, text, pictures).
  python -X utf8 -I tools/story_pages_import.py <delivery dir> <S02|S03> <story id> <title>
<delivery dir> holds the zip, the csv, the text .md and the pictures in <dir>/<s02|s03>/. The story is NOT added to library.json here."""
import csv
import io
import json
import re
import sys
import zipfile
from pathlib import Path

from PIL import Image

src, code, story_id, title = Path(sys.argv[1]), sys.argv[2], sys.argv[3], sys.argv[4]
out = Path(__file__).resolve().parents[1] / 'assets/book_stories_90' / story_id
(out / 'ar').mkdir(parents=True, exist_ok=True)
(out / 'art').mkdir(exist_ok=True)

text_md = next(src.glob('STORY_TEXT_*.md')).read_text(encoding='utf-8')
part = text_md.split(f'## {code} ', 1)[1].split('\n## ', 1)[0]
texts = [m.group(1).strip() for m in re.finditer(r'^\*\*ص[^:]*:\*\*\s*(.+)$', part, re.M)]
assert len(texts) == 12, len(texts)

rows = list(csv.DictReader(io.open(next(src.glob('*TIMING*.csv')), encoding='utf-8-sig')))
rows = [r for r in rows if r['story'] == code]
zf = zipfile.ZipFile(next(src.glob('*PAGES_FINAL*.zip')))
pictures = sorted((src / code.lower()).glob('*.webp'))
assert len(pictures) == 12, len(pictures)

pages = [{'id': 'title', 'art': 'img:p01', 'ambience': 'calm', 'text': title, 'durationMs': 2500,
          'timingsSource': 'none', 'words': [{'w': w, 'start': i * 500, 'end': (i + 1) * 500} for i, w in enumerate(title.split())]}]
offset = 0.0
for n in range(1, 13):
    page = f'p{n:02d}'
    mine = [r for r in rows if r['page'] == page]
    head = next(r for r in mine if r['row'] == 'page')
    duration = float(head['page_file_dur_s'])
    words = [r for r in mine if r['row'] == 'word']
    assert words, page
    ms = lambda t: max(0, round((float(t) - offset) * 1000))
    name = f'{story_id}_{page}.mp3'
    data = zf.read(f'story_{code.lower()}/{code}_{page}.mp3')
    assert len(data) > 5000, page
    (out / 'ar' / name).write_bytes(data)
    Image.open(pictures[n - 1]).convert('RGB').resize((810, 1080), Image.LANCZOS).save(out / 'art' / f'{page}.webp', 'WEBP', quality=82, method=6)
    pages.append({'id': page, 'audio': name, 'art': f'img:{page}', 'ambience': 'calm', 'text': texts[n - 1], 'durationMs': round(duration * 1000),
                  'timingsSource': 'page-measured-words-estimated',
                  'words': [{'w': r['word'], 'start': ms(r['word_start_s']), 'end': ms(r['word_end_s'])} for r in words]})
    assert pages[-1]['words'][-1]['end'] <= round(duration * 1000) + 300, (page, pages[-1]['words'][-1], duration)
    offset += duration + 0.6  # the full-story timing: pages follow each other with a 0.6 s pause

story = {'format': 'rehlaty-book-story/1', 'id': story_id, 'title': title, 'lang': 'ar', 'dir': 'rtl', 'narrator': 'Leda', 'audioDir': 'ar',
         'endText': 'وتوتة توتة خلصت الحدوتة', 'endArt': 'img:p12', 'pages': pages}
(out / 'story.json').write_text(json.dumps(story, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(story_id, len(pages), 'pages', sum((out / 'art' / f).stat().st_size for f in [p.name for p in (out / 'art').iterdir()]) // 1024, 'KB art')
