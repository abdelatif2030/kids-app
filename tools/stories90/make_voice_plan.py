# docs/STORIES_90_VOICE_PLAN.csv: what Instinct has to prepare/record for the 90 stories, by wave (A1..A9), from the real scripts.
import csv, importlib, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
from common import VOICE, STYLE, STYLE_SONG
from batch_a1 import STORIES as A1
WAVES = {'A1': A1}
for n in range(2, 10):
    WAVES[f'A{n}'] = importlib.import_module(f'batch_a{n}').STORIES
master = {r['id']: r for r in csv.DictReader(open('docs/STORIES_90_MASTER.csv', encoding='utf-8-sig'))}
out = [['wave', 'id', 'title', 'ages', 'type', 'clips', 'voices', 'delivery_style', 'script_status']]
tot = 0
for wave, stories in WAVES.items():
    for s in sorted(stories, key=lambda s: s['gid']):
        clips = len(s['pages']) + 1
        voices = ' + '.join(sorted({VOICE[w] for w, _, _ in s['pages']} | {VOICE['N']}))
        out.append([wave, s['gid'], master[s['gid']]['title'], s['band'], s['kind'], clips, voices, STYLE_SONG if s['kind'] == 'نشيد' else STYLE[s['band']], f'سكريبت جاهز (STORIES_{wave}_SCRIPTS.md)'])
        tot += clips
with open('docs/STORIES_90_VOICE_PLAN.csv', 'w', encoding='utf-8-sig', newline='') as f:
    csv.writer(f).writerows(out)
print('stories', len(out) - 1, 'clips', tot)
