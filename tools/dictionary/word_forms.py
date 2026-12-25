# The most common written word forms of a language that have no recording and were not asked for yet: what makes a whole
# typed sentence listenable word by word. Order = how common (FrequencyWords, CC BY-SA 4.0: only the word order is used).
#   python -I tools/dictionary/word_forms.py <rawDir with freq_<lang>.txt and bad_<lang>.txt> <out.csv> <lang,...> <asked.csv>...
# <asked.csv> = lists already sent for recording (any with text,lang or file_name columns).
import csv, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
FREQ = {'zh': 'freq_zh_cn.txt'}
LETTERS = {
    'ar': re.compile(r'^[\u0621-\u064a]{2,}$'),
    'en': re.compile(r"^(?:[a-z][a-z']*[a-z]|a|i)$"),
    'de': re.compile(r"^[a-zäöüß][a-zäöüß']+$"),
    'fr': re.compile(r"^[a-zàâçéèêëîïôûùüÿœ][a-zàâçéèêëîïôûùüÿœ'-]*$"),
    'it': re.compile(r"^[a-zàèéìíòóù][a-zàèéìíòóù']*$"),
    'zh': re.compile(r'^[\u4e00-\u9fff]+$'),
}


def clip_id(lang, text):
    h = 0x811c9dc5
    for b in f"{lang}|{' '.join(text.split())}".encode('utf-8'):
        h = ((h ^ b) * 0x01000193) & 0xffffffff
    return f'{h:08x}'


def main(argv):
    raw, out, langs, asked = Path(argv[0]), Path(argv[1]), argv[2].split(','), argv[3:]
    remote = json.loads((ROOT / 'tools/game_voice/remote.json').read_text(encoding='utf-8'))
    have = {l: set(remote.get(l, [])) | {p.stem for p in (ROOT / 'assets/games/learn_voice' / l).glob('*.mp3')} for l in langs}
    for path in asked:
        for r in csv.DictReader(open(path, encoding='utf-8-sig')):
            lang = r.get('lang')
            if lang not in have:
                continue
            if r.get('file_name'):
                have[lang].add(r['file_name'].removesuffix('.mp3'))
            if r.get('text'):
                have[lang].add(clip_id(lang, r['text']))
    rows, counts = [], {}
    for lang in langs:
        bad_file = raw / f'bad_{lang}.txt'
        bad = {w.strip().lower() for w in bad_file.read_text(encoding='utf-8').splitlines() if w.strip()} if bad_file.exists() else set()
        n = 0
        for line in (raw / FREQ.get(lang, f'freq_{lang}.txt')).read_text(encoding='utf-8').splitlines():
            word = line.split(' ')[0]
            if not LETTERS[lang].match(word) or word in bad or clip_id(lang, word) in have[lang]:
                continue
            n += 1
            rows.append((n, {'file_name': clip_id(lang, word) + '.mp3', 'lang': lang, 'type': 'word', 'text': word}))
        counts[lang] = n
    rows.sort(key=lambda r: r[0])  # the most common of every language first
    out.parent.mkdir(parents=True, exist_ok=True)
    with out.open('w', encoding='utf-8-sig', newline='') as f:
        w = csv.DictWriter(f, ['file_name', 'lang', 'type', 'text'])
        w.writeheader()
        w.writerows(r for _, r in rows)
    print(len(rows), counts)


if __name__ == '__main__':
    main(sys.argv[1:])
