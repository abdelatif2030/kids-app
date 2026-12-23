#!/usr/bin/env python3
"""Import the colouring books listed in the factory's live READY list (page <-> mask pairs named explicitly).

    python tools/coloring_import.py "<READY csv>" <staging dir> "<books root>" ["<books root>" ...]

Sources are only read. Every file is first copied to the staging dir (resumable), checked there, and only a book that
passes is moved into assets/coloring/<id>/. Then lib/coloring/coloring_books.dart and the pubspec asset lines are
rewritten from the books present. Books in the app but no longer in the list are removed.
"""
import csv
import re
import shutil
import sys
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
from coloring_index import OUT_ASSETS, OUT_DART, REPO, page_order, parse_ages  # noqa: E402


def names(cell):
    """'a.png=<driveId>; b.png=<driveId>' -> ['a.png', 'b.png']"""
    return [p.split('=')[0].strip() for p in (cell or '').split(';') if p.strip()]


def pairs_of(row):
    masks = set(names(row['mask_files']))
    out = []
    for page in names(row['page_files']):
        stem = page.rsplit('.', 1)[0]
        mask = next((m for m in (f'{stem}_mask.png', f'{stem}_mask_v2.png', f'{stem}.png') if m in masks), None)
        if mask:
            out.append((stem, page, mask))
    return out


def stage(row, folders, staging):
    """Copy one book to staging. Returns (pages, None) or (None, reason)."""
    book = row['book_id']
    pairs = pairs_of(row)
    if not pairs or len(pairs) != int(row['pages_with_mask']):
        return None, f'{len(pairs)} pairs by name, the list says {row["pages_with_mask"]}'
    banner = names(row['banner'])[0]
    why = 'no folder found'
    for folder in folders:
        def find(name, *subs):
            return next((folder / s / name for s in subs if (folder / s / name).is_file()), None)

        wanted = {'banner.webp': find(banner, '', 'pages')}
        for stem, page, mask in pairs:
            wanted[f'{stem}.png'] = find(page, 'pages', '')
            wanted[f'masks/{stem}.png'] = find(mask, 'masks')
        missing = [k for k, v in wanted.items() if v is None]
        if missing:
            why = f'{len(missing)} files missing in {folder.name} (e.g. {missing[0]})'
            continue
        dest = staging / book
        (dest / 'masks').mkdir(parents=True, exist_ok=True)
        for rel, src in wanted.items():
            out = dest / rel
            if out.is_file() and out.stat().st_size == src.stat().st_size:
                continue
            shutil.copyfile(src, out)
        for stem, _, _ in pairs:
            a, m = Image.open(dest / f'{stem}.png'), Image.open(dest / 'masks' / f'{stem}.png')
            if a.size != m.size:
                return None, f'{stem}: mask size {m.size} differs from page {a.size}'
            colours = m.convert('RGB').getcolors(1 << 24) or []
            if len([c for _, c in colours if c != (0, 0, 0)]) < 2:
                return None, f'{stem}: mask has no fillable region besides the background'
        return sorted((s for s, _, _ in pairs), key=page_order), None
    return None, why


def main(csv_path, staging_arg, roots):
    staging = Path(staging_arg)
    with open(csv_path, encoding='utf-8-sig', newline='') as f:
        rows = [r for r in csv.DictReader(f) if r['state'] == 'READY']
    dirs = [d for root in roots for d in Path(root).iterdir() if d.is_dir() and re.match(r'b\d\d', d.name)]
    books, failed = {}, {}
    for r in rows:
        book = r['book_id']
        try:
            pages, why = stage(r, [d for d in dirs if d.name[:3] == book], staging)
        except OSError as e:
            pages, why = None, f'read error: {e}'
        if pages is None:
            failed[book] = why
        else:
            ages = parse_ages(r['age_band']) or (3, 6)
            books[book] = (r['title'], ages, pages)
        print(book, 'OK' if pages else 'SKIP ' + why, flush=True)

    # Books already in the app and still listed stay as they are when their new copy failed.
    old = {m.group(1): m.group(0) for m in re.finditer(r"  ColoringBook\(id: '(b\d\d)'.*\),", OUT_DART.read_text(encoding='utf-8'))}
    listed = {r['book_id'] for r in rows}
    for book in books:
        shutil.rmtree(OUT_ASSETS / book, ignore_errors=True)
        shutil.copytree(staging / book, OUT_ASSETS / book)
    for book in set(old) - listed:
        shutil.rmtree(OUT_ASSETS / book, ignore_errors=True)
        print('removed (not in the list any more):', book)

    lines = {b: old[b] for b in old if b in listed}
    for book, (title, ages, pages) in books.items():
        quoted = ', '.join(f"'{p}'" for p in pages)
        t = title.replace("'", "\\'")
        lines[book] = f"  ColoringBook(id: '{book}', title: '{t}', ageMin: {ages[0]}, ageMax: {ages[1]}, pages: [{quoted}]),"
    head = OUT_DART.read_text(encoding='utf-8').split('const List<ColoringBook> kColoringBooks = [')[0]
    head = head.replace('coloring_index.py', 'coloring_import.py')
    OUT_DART.write_text(head + 'const List<ColoringBook> kColoringBooks = [\n' + '\n'.join(lines[b] for b in sorted(lines)) + '\n];\n',
                        encoding='utf-8', newline='\n')

    pubspec = (REPO / 'pubspec.yaml').read_bytes().decode('utf-8')
    nl = '\r\n' if '\r\n' in pubspec else '\n'
    kept = [ln for ln in pubspec.split(nl) if not ln.strip().startswith('- assets/coloring/b')]
    at = next(i for i, ln in enumerate(pubspec.split(nl)) if ln.strip().startswith('- assets/coloring/b'))
    entries = [f'    - assets/coloring/{b}/{s}' for b in sorted(lines) for s in ('', 'masks/')]
    kept[at:at] = entries
    (REPO / 'pubspec.yaml').write_bytes(nl.join(kept).encode('utf-8'))
    print(f'DONE: {len(books)} copied, {len(lines)} in the app, {len(failed)} skipped: {failed}')


if __name__ == '__main__':
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2], sys.argv[3:])
