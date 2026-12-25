# The recording lists for the big sentence files: every word they use (so any of them can be heard word by word), then every whole sentence.
# Leaves out what is recorded already or asked for already. Shortest and most used first.
#   python -I tools/dictionary/tatoeba_voice_lists.py <sentences.jsonl> <outDir> <asked.csv>...
import collections, csv, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LANGS = ['ar', 'en', 'de', 'fr', 'it', 'zh']
EDGE = re.compile(r'^[^\w\u0621-\u0652]+|[^\w\u0621-\u0652]+$')


def clip_id(lang, text):
    h = 0x811c9dc5
    for b in f"{lang}|{' '.join(text.split())}".encode('utf-8'):
        h = ((h ^ b) * 0x01000193) & 0xffffffff
    return f'{h:08x}'


def main(argv):
    sentences, out, asked = Path(argv[0]), Path(argv[1]), argv[2:]
    remote = json.loads((ROOT / 'tools/game_voice/remote.json').read_text(encoding='utf-8'))
    have = {l: set(remote.get(l, [])) | {p.stem for p in (ROOT / 'assets/games/learn_voice' / l).glob('*.mp3')} for l in LANGS}
    for path in asked:
        for r in csv.DictReader(open(path, encoding='utf-8-sig')):
            lang = r.get('lang')
            if lang not in have:
                continue
            if r.get('file_name'):
                have[lang].add(r['file_name'].removesuffix('.mp3'))
            if r.get('text'):
                have[lang].add(clip_id(lang, r['text']))
    words = {l: collections.Counter() for l in LANGS}
    whole = {l: [] for l in LANGS}
    for line in sentences.open(encoding='utf-8'):
        lang, text = json.loads(line)
        whole[lang].append(text)
        if lang != 'zh':  # Chinese has no spaces: its words come from the dictionary lists
            words[lang].update(w for w in (EDGE.sub('', x) for x in text.split()) if w and not w.isdigit())
    out.mkdir(parents=True, exist_ok=True)
    totals = {}

    def write(name, pairs):
        n = 0
        with (out / name).open('w', encoding='utf-8-sig', newline='') as f:
            w = csv.writer(f)
            w.writerow(['file_name', 'lang', 'type', 'text'])
            for lang, kind, text in pairs:
                i = clip_id(lang, text)
                if i in have[lang]:
                    continue
                have[lang].add(i)
                w.writerow([i + '.mp3', lang, kind, text])
                n += 1
        totals[name] = n

    ranked = {l: [w for w, _ in words[l].most_common()] for l in LANGS}
    lowered = lambda lang, w: any(clip_id(lang, v) in have[lang] for v in (w.lower(), w[:1].upper() + w[1:]))  # the game tries these too
    write('tatoeba_words.csv', ((l, 'word', ranked[l][i]) for i in range(max(map(len, ranked.values()))) for l in LANGS
                                if i < len(ranked[l]) and not lowered(l, ranked[l][i])))
    for l in LANGS:
        write(f'tatoeba_sentences_{l}.csv', ((l, 'sentence', t) for t in sorted(set(whole[l]), key=lambda t: (len(t), t))))
    print(json.dumps(totals))


if __name__ == '__main__':
    main(sys.argv[1:])
