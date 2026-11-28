# docs/STORIES_90_VOICE_PLAN.csv: what Instinct has to prepare/record for the 90 stories, in waves of 10 (A1 first).
import csv, sys
sys.path.insert(0, 'tools/stories90')
from batch_a1 import STORIES, STYLE, STYLE_SONG
a1 = {s['gid'] for s in STORIES}
rows = list(csv.DictReader(open('docs/STORIES_90_MASTER.csv', encoding='utf-8-sig')))
prio = lambda r: 0 if r['trend_evidence'].startswith('مؤكد') else 1 if r['trend_evidence'].startswith('مؤشر: حواديت') else 2 if r['trend_evidence'].startswith('مؤشر: أغاني') else 3
rest = sorted([r for r in rows if r['id'] not in a1], key=prio)
wave = {r['id']: 'A1' for r in rows if r['id'] in a1}
for i, r in enumerate(rest):
    wave[r['id']] = f'A{2 + i // 10}'
def clips(r):
    if r['type'] == 'تفاعلية': return 18  # title + pages + the choice branches (estimate)
    return int(r['pages']) + 1
out = [['wave', 'id', 'title', 'ages', 'type', 'clips_est', 'voice', 'delivery_style', 'script_status']]
order = sorted(rows, key=lambda r: (wave[r['id']], r['id']))
tot = 0
for r in order:
    st = STYLE_SONG if r['type'] == 'نشيد' else STYLE[r['ages']]
    v = 'Aoede (الراوي) لكل الصفحات' if wave[r['id']] == 'A1' else r['voices']
    out.append([wave[r['id']], r['id'], r['title'], r['ages'], r['type'], clips(r), v, st, 'سكريبت جاهز (STORIES_A1_SCRIPTS.md)' if r['id'] in a1 else 'قيد الكتابة'])
    tot += clips(r)
with open('docs/STORIES_90_VOICE_PLAN.csv', 'w', encoding='utf-8-sig', newline='') as f:
    csv.writer(f).writerows(out)
from collections import Counter
print('total clips est', tot, Counter(wave.values()))
