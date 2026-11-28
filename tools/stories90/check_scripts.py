# Self-review of the story scripts: structure, size per age band, banned words, violence flags, lesson line, quotes.
import re, sys, csv
sys.path.insert(0, 'tools/stories90')
from batch_a1 import STORIES
PAGES = {'2-4': 6, '4-6': 8, '6-8': 10}
MAXW = {'2-4': 40, '4-6': 48, '6-8': 56}
BANNED = ['سيمبا', 'ديزني', 'Disney', 'أنا الفرخة', 'في البحر سمكة', 'نونو', 'أرنوب', 'لولو', 'ميكي', 'سبونج']
VIOLENCE = ['يموت', 'مات', 'قتل', 'دم ', 'دبح', 'يحرق', 'ابتلع', 'مخيف', 'يقطع', 'قطع رجل']
master = {r['id']: r for r in csv.DictReader(open('docs/STORIES_90_MASTER.csv', encoding='utf-8-sig'))}
bad = 0
def fail(msg):
    global bad; bad += 1; print('FAIL', msg)
ids = set()
for s in STORIES:
    code = s['code']
    if code in ids: fail(code + ' duplicate')
    ids.add(code)
    n = len(s['pages'])
    if n != PAGES[s['band']]: fail(f"{code}: {n} pages, expected {PAGES[s['band']]} for {s['band']}")
    m = master.get(s['gid'])
    if not m: fail(code + ' gid not in master'); continue
    if s['title'] != m['title']: print('NOTE title (script vs master):', s['gid'], '|', s['title'], '|', m['title'])
    if m['ages'] != s['band']: fail(f"{code}: band {s['band']} vs master {m['ages']}")
    for i, (who, text, vis) in enumerate(s['pages'], 1):
        w = len(text.split())
        if w > MAXW[s['band']]: fail(f"{code} p{i}: {w} words > {MAXW[s['band']]}")
        if re.search(r'[A-Za-z]', text): fail(f'{code} p{i}: Latin letters')
        letters = len(re.findall(r'[ء-ي]', text)); marks = len(re.findall(r'[ً-ٟ]', text))
        if letters and marks / letters > 0.15: fail(f'{code} p{i}: looks fully diacritized (script must be plain; Muse adds tashkeel)')
        if text.count('«') != text.count('»'): fail(f'{code} p{i}: unbalanced quotes')
        for b in BANNED:
            if re.search(r'(?<![ء-ي])' + re.escape(b) + r'(?![ء-ي])', text): fail(f'{code} p{i}: banned word {b}')
        for v in VIOLENCE:
            if v in text: print('FLAG violence word', v, 'in', code, 'p', i)
        if 'كان في ' in text or 'كان فى' in text: fail(f'{code} p{i}: use «كان فيه»')
    last = s['pages'][-1][1]
    if s['kind'] != 'نشيد' and 'واتعلمنا' not in last: fail(code + ': last page has no «واتعلمنا» lesson')
    if s['kind'] == 'نشيد' and not re.search(r'تصبحوا|نام|ليل', last): print('NOTE song ending:', code)
print('stories', len(STORIES), 'fails', bad)
sys.exit(1 if bad else 0)
