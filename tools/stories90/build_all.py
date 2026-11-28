# Builds every wave of scripts (docs/STORIES_A<n>_SCRIPTS.md + STORIES_A<n>_VOICE_DRAFT.csv), the combined index and runs the self-check.
# Run: python tools/stories90/build_all.py
import csv, importlib, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
from common import VOICE, STYLE, STYLE_SONG
from batch_a1 import STORIES as A1

WAVES = {'A1': A1}
for n in range(2, 10):
    try:
        WAVES[f'A{n}'] = importlib.import_module(f'batch_a{n}').STORIES
    except ModuleNotFoundError:
        pass

PAGES = {'2-4': 7, '4-6': 8, '6-8': 10}
MINW = {'2-4': 105, '4-6': 135, '6-8': 165}  # total words of the story (the 62 existing stories average 158 words and 123 seconds)
WPS = 1.28  # measured on the 62: words per second of finished narration (pauses included)
TARGET_SEC = 123
MAXW = {'2-4': 40, '4-6': 48, '6-8': 56}
BANNED = ['سيمبا', 'ديزني', 'Disney', 'أنا الفرخة', 'في البحر سمكة', 'كتاكيت بيبي', 'نونو', 'أرنوب', 'لولو', 'ميكي', 'سبونج', 'خنزير', 'خنازير']
VIOLENCE = ['يموت', 'مات', 'قتل', 'دم ', 'دبح', 'يحرق', 'ابتلع', 'مخيف', 'يقطع', 'تموت']
master = {r['id']: r for r in csv.DictReader(open('docs/STORIES_90_MASTER.csv', encoding='utf-8-sig'))}
bad = 0
flags = []


def fail(msg):
    global bad
    bad += 1
    print('FAIL', msg)


seen = set()
EST = {}
for wave, stories in WAVES.items():
    for s in stories:
        code, gid = s['code'], s['gid']
        if gid in seen: fail(f'{gid} appears twice')
        seen.add(gid)
        m = master[gid]
        n = len(s['pages'])
        if s['kind'] == 'نشيد':
            if n != 7: fail(f'{code}: song must have 7 stanzas, has {n}')
        elif s['kind'] == 'تفاعلية':
            if not 10 <= n <= 14: fail(f'{code}: interactive has {n} pages (10-14 expected)')
        elif n != PAGES[s['band']]: fail(f"{code}: {n} pages, expected {PAGES[s['band']]} for {s['band']}")
        eff = [p for p in s['pages'] if 'مسار ب' not in p[2]]  # an interactive story is heard along ONE path
        words_total = sum(len(p[1].split()) for p in eff)
        est = round(words_total / WPS + 4)
        EST[s['gid']] = (s['band'], s['kind'], words_total, est)
        floor = 88 if s['kind'] == 'نشيد' else 140 if s['kind'] == 'تفاعلية' else MINW[s['band']]
        if words_total < floor: fail(f"{code}: only {words_total} words (~{est} s), needs >= {floor} to match the 62 stories")
        if est > 195: fail(f'{code}: ~{est} s is longer than the longest existing story (184 s)')
        if m['ages'] != s['band']: fail(f"{code}: band {s['band']} vs master {m['ages']}")
        if m['type'] != s['kind']: fail(f"{code}: kind {s['kind']} vs master {m['type']}")
        for i, (who, text, vis) in enumerate(s['pages'], 1):
            w = len(text.split())
            if w > MAXW[s['band']]: fail(f"{code} p{i}: {w} words > {MAXW[s['band']]}")
            if re.search(r'[A-Za-z]', text): fail(f'{code} p{i}: Latin letters')
            letters = len(re.findall(r'[ء-ي]', text)); marks = len(re.findall(r'[َُِْ]', text))
            if letters and marks / letters > 0.15: fail(f'{code} p{i}: looks diacritized (the script must be plain)')
            if text.count('«') != text.count('»'): fail(f'{code} p{i}: unbalanced quotes')
            for b in BANNED:
                if re.search(r'(?<![ء-ي])' + re.escape(b) + r'(?![ء-ي])', text): fail(f'{code} p{i}: banned word {b}')
            for v in VIOLENCE:
                if re.search(r'(?<![ء-ي])' + re.escape(v.strip()) + r'(?![ء-ي])', text): flags.append(f'{code} p{i}: «{v.strip()}»')
            if 'كان في ' in text or 'كان فى' in text: fail(f'{code} p{i}: use «كان فيه»')
            if who not in VOICE: fail(f'{code} p{i}: unknown voice {who}')
        if s['kind'] not in ('نشيد', 'تفاعلية') and 'واتعلمنا' not in s['pages'][-1][1]: fail(f'{code}: last page has no «واتعلمنا»')
import statistics
if EST:
    allsec = [v[3] for v in EST.values()]
    print(f'estimated minutes: average {round(statistics.mean(allsec))} s ({statistics.mean(allsec)/60:.1f} min) vs 123 s for the 62 stories; shortest {min(allsec)} s, longest {max(allsec)} s')
    for b in ('2-4', '4-6', '6-8'):
        x = [v[3] for v in EST.values() if v[0] == b]
        if x: print(f'  {b}: {len(x)} stories, average {round(statistics.mean(x))} s')
missing = [g for g in master if g not in seen]
print('waves', {w: len(s) for w, s in WAVES.items()}, '| stories', len(seen), '| still to write', len(missing))
if flags: print('FLAGS for a human look (not errors):', *flags, sep='\n  ')

for wave, stories in WAVES.items():
    md = [f'# سكريبتات الموجة {wave} — {len(stories)} حكايات (للمراجعة وبدء التنفيذ)', '',
          '**النص عامية مصرية بدون تشكيل.** ميوس تضيف التشكيل الكامل بنفس قواعد الدفعات السابقة وترفع v1 للمراجعة قبل أي تسجيل.',
          '**الأصوات:** الراوي Aoede (والشخصيات بصوته)، وزين Puck / ليان Leda لصفحات الحوار الخالص لطفل. كل صفحة بصوت واحد.', '']
    rows = [['file_name', 'voice', 'text', 'delivery_style']]
    for s in stories:
        n = len(s['pages'])
        md += ['---', '', f"## {s['gid']} — {master[s['gid']]['title']}", '',
               f"- **العمر:** {s['band']} — **النوع:** {s['kind']} — **المقاطع:** عنوان + {n} = {n + 1}",
               f"- **المصدر والحقوق:** {s['src']}", f"- **ملاحظة:** {s['note']}"]
        if s.get('art'): md.append(f"- **الرسم (أصلي بالكود):** {s['art']}")
        md += ['', f"**العنوان:** {master[s['gid']]['title']}", '']
        for i, (who, text, vis) in enumerate(s['pages'], 1):
            md.append(f"**ص{i}** ({VOICE[who]}): {text}")
            if vis: md.append(f'> {vis}' if vis.startswith('مسار:') else f'> رسم: {vis}')
            md.append('')
        style = STYLE_SONG if s['kind'] == 'نشيد' else STYLE[s['band']]
        rows.append([f"{wave.lower()}_{s['code']}_title.mp3", VOICE['N'], master[s['gid']]['title'], style])
        for i, (who, text, vis) in enumerate(s['pages'], 1):
            rows.append([f"{wave.lower()}_{s['code']}_p{i:02d}.mp3", VOICE[who], text, style])
    open(f'docs/STORIES_{wave}_SCRIPTS.md', 'w', encoding='utf-8').write('\n'.join(md) + '\n')
    with open(f'docs/STORIES_{wave}_VOICE_DRAFT.csv', 'w', encoding='utf-8-sig', newline='') as f:
        csv.writer(f).writerows(rows)
    print(wave, 'stories', len(stories), 'clips', len(rows) - 1)
sys.exit(1 if bad else 0)
