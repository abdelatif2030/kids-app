# Builds assets/book_stories_90/library.json with the eight sections of the new stories (order and names decided 2026-11-29),
# from docs/STORIES_90_MASTER.csv (section per catalog id) and Muse's flat list. Every story keeps its status (pending until the owner approves
# the batch). Run: python -X utf8 tools/book90_library.py
import csv, json, collections

MASTER = 'docs/STORIES_90_MASTER.csv'
LIB = 'assets/book_stories_90/library.json'

# (master section name, name shown to the child, emoji)
SECTIONS = [
    ('حواديت كلاسيك بلمسة مصرية', 'حواديت كلاسيك بلمسة مصرية', '📖'),
    ('أناشيد إيقاعية قصيرة (كلمات أصلية)', 'أناشيد إيقاعية', '🎵'),
    ('كوميديا مواقف بيت وحارة (زين وسلمى وميمو)', 'كوميديا بيت وحارة', '😄'),
    ('مغامرات وألغاز', 'مغامرات وألغاز', '🧭'),
    ('الأسد سلطان وأصحابه (حكايات حيوان بالعامية)', 'الأسد سلطان وأصحابه', '🦁'),
    ('قيم وسلوك', 'قيم وسلوك', '💛'),
    ('قبل النوم', 'قبل النوم', '🌙'),
    ('علوم وحيوانات', 'علوم وحيوانات', '🔬'),
]

section_of = {r['id']: r['section'] for r in csv.DictReader(open(MASTER, encoding='utf-8-sig'))}
lib = json.load(open(LIB, encoding='utf-8'))
flat = [s for sec in lib['sections'] for s in sec['stories']]
by = collections.defaultdict(list)
for s in flat:
    by[section_of[s['catalog']]].append(s)
assert sum(len(v) for v in by.values()) == 90 and set(by) == {m for m, _, _ in SECTIONS}, {k: len(v) for k, v in by.items()}
lib['note'] = ('The 90 new stories, eight sections. status=ready means the story folder and its recorded narration exist and the story may be shown '
               'to the child. All 90 approved by the owner on 2026-11-29 (non-religious; the timing of 289 pages is to be checked by ear, FPS not measured on a real phone).')
lib['sections'] = [{'emoji': e, 'n': i + 1, 'name': shown, 'stories': by[m]} for i, (m, shown, e) in enumerate(SECTIONS)]
json.dump(lib, open(LIB, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print([(s['name'], len(s['stories'])) for s in lib['sections']])
