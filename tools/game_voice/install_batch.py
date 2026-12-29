# Installs one batch of recorded clips from the voice partner: check every file against the index, upload to the media storage,
# list the ids as streamed. Then run: node tools/game_voice/generate.mjs --manifest && node tools/game_voice/voiced.mjs
#   python -I tools/game_voice/install_batch.py <folder with the zips or mp3s> <index.csv> [--lang ar] [--dry-run]
# index.csv columns: file_name,text and optionally lang and index (index = the name of the mp3 inside the zip).
# Upload keys come only from the environment (tools/r2_put.py). Nothing is installed when a single id does not match its text.
import csv, json, os, shutil, subprocess, sys, tempfile, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def clip_id(lang, text):
    h = 0x811c9dc5
    for b in f"{lang}|{' '.join(text.split())}".encode('utf-8'):
        h = ((h ^ b) * 0x01000193) & 0xffffffff
    return f'{h:08x}'


def main(argv):
    dry = '--dry-run' in argv
    lang_default = argv[argv.index('--lang') + 1] if '--lang' in argv else None
    source, index = Path(argv[0]), Path(argv[1])
    rows = list(csv.DictReader(index.open(encoding='utf-8-sig')))
    work = Path(tempfile.mkdtemp(prefix='voice_batch_'))
    got = work / 'in'
    got.mkdir()
    for z in sorted(source.glob('*.zip')):
        with zipfile.ZipFile(z) as f:
            for n in f.namelist():
                if n.endswith('.mp3'):  # flat names only: a path inside a zip is never followed
                    (got / Path(n).name).write_bytes(f.read(n))
    for p in source.glob('*.mp3'):
        shutil.copy(p, got / p.name)
    wrong, missing, small, out = [], [], [], {}
    for r in rows:
        lang = r.get('lang') or lang_default
        name = r['file_name']
        if not lang or name not in (clip_id(lang, r['text']) + '.mp3', clip_id(lang, r['text']) + '_slow.mp3'):
            wrong.append(name)
            continue
        src = next((got / n for n in ([f"{r.get('index')}.mp3"] if r.get('index') else []) + [name] if (got / n).exists()), None)
        if src is None:
            missing.append(name)
        elif src.stat().st_size < 2000:
            small.append(name)
        else:
            out.setdefault(lang, []).append((name, src))
    print(f'rows {len(rows)}  ready {sum(map(len, out.values()))}  wrong id {len(wrong)}  missing {len(missing)}  too small {len(small)}')
    if wrong:
        sys.exit('an id does not match its text: nothing installed. First: ' + ', '.join(wrong[:3]))
    listing = ROOT / 'tools/game_voice/remote.json'
    raw = listing.read_text(encoding='utf-8')
    remote = json.loads(raw)
    for lang, clips in out.items():
        have = set(remote.get(lang, []))
        new = [(n, s) for n, s in clips if n[:-4] not in have]
        print(lang, 'new', len(new), 'already there', len(clips) - len(new))
        if dry or not new:
            continue
        up = work / 'up' / lang
        up.mkdir(parents=True)
        for n, s in new:
            shutil.copy(s, up / n)
        subprocess.run([sys.executable, '-I', str(ROOT / 'tools/r2_put.py'), '--dir', str(work / 'up'), 'learn_voice'], check=True)
        shutil.rmtree(work / 'up')
        remote.setdefault(lang, []).extend(n[:-4] for n, _ in new)
        listing.write_text(json.dumps(remote, ensure_ascii=False, separators=(',', ':')) + ('\n' if raw.endswith('\n') else ''), encoding='utf-8', newline='')
    shutil.rmtree(work)


if __name__ == '__main__':
    main(sys.argv[1:])
