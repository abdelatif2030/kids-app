# Colouring books (in the app)

Owner requirement 2026-12-10: the books are free inside the app, the child colours on the screen, the parent can print
the same page. Code: `lib/coloring/`. Tests: `test/coloring_*_test.dart`.

## What the child does
Creative area (the «إبداع» picture or the «استوديو الإبداع» picture) -> pill «كتب التلوين / Colouring books» -> books
(banner, title, small brush mark `pages coloured / pages`) -> page grid (thumbnails show the child's own colours) -> page.
On the page: 12 large colour swatches, tap a place to fill that whole region, undo (last fill), start over (asks first),
pinch-zoom and pan. Every fill is saved at once (autosave), per child, on this device only.
Opening a book or a page first checks the session timer (`restIfTimeUp`), like the other creative screens.

## Parent print
The print button on the page opens the parent check first (PIN, or the grown-up question before a PIN exists), then the
system print dialog. It always prints the ORIGINAL page PNG (`coloringPrintSource`), centred on A4. The mask and the child's
colours never reach the PDF (unit tests pin this). Nothing is uploaded.

## Data layout
```
assets/coloring/<bookId>/p01.png ... pNN.png       black line art on white (original, printed as is)
assets/coloring/<bookId>/masks/p01.png ...          region masks, same size, byte-exact copies (never re-encoded)
assets/coloring/<bookId>/banner.webp                book cover
lib/coloring/coloring_books.dart                    GENERATED index (id, Arabic title, ages, page ids)
```
Mask contract (from the book factory): every closed region has its own flat RGB colour = the region id (0xRRGGBB);
black = line, never fillable; true RGB above 255 regions (a PNG may also be palette mode, the decoder gives RGBA).
The region that touches the border most is the page background: it is NOT fillable (the paper stays white).
No flood fill, no gap repair. A tap on a thin line looks at most about 0.4% of the page width around for a fillable
region (never the background).

## How it works
- `RegionMap` (pure + one dart:ui decode): per-pixel slot map, pixel lists per region, built once per page.
  A fill writes only that region's pixels into one RGBA buffer, then the buffer becomes the fill image.
- Drawing order: white paper, fill image, then the line art PNG with `BlendMode.multiply` (white lets colour through,
  black stays black, so the lines stay crisp and on top).
- `ColoringPageState`: region id -> colour, undo stack (memory only), JSON. `ColoringStore`: key
  `coloring_<childId>_<book>_<page>` in shared_preferences; damaged data loads as an empty page.
- Erased with the child: `deleteOneChild` (`ColoringStore.forgetChild`) and `deleteChildData` (every `coloring_` key).
- Free drawing (`lib/drawing_screen.dart`, `lib/studio/*`) is untouched; fills never use the stroke model.
- Page thumbnails with colours are composed by sampling the mask (no region map, no fill of every pixel).

## Adding a book
1. Put the finished book folder under the source root (`finished_books/bNN - title/` with `pages/pNN.png`,
   `masks/pNN_mask.png`, `bNN_banner.webp`) and its row in `manifest.csv`.
2. `python tools/coloring_index.py "<source root>"` (needs Pillow). It copies the files into `assets/coloring/<id>/`,
   regenerates `lib/coloring/coloring_books.dart` from the manifest (titles and ages are never invented) and prints
   the two `pubspec.yaml` asset lines to add (`assets/coloring/<id>/` and `assets/coloring/<id>/masks/`).
3. It skips a book (and says why) when: there is no `pages` folder, a page has no mask, a mask has another size, there is
   no banner, or a page's mask has no fillable region besides the background.

## Books in the app now (2026-12-23)
65 books (b01-b72; b16 was archived by the factory and b39 replaces it), installed from the factory's READY list with
`python -X utf8 tools/coloring_import.py "<APP_READY csv>" <staging dir> <finished_books dir> <delivery dir>`.
It pairs page and mask by file name, checks the mask size and that it has fillable regions, then compresses the page
drawings to 16 greys (`tools/coloring_compress.py`; masks are never re-encoded). None was skipped.
The half-finished pages of b01, b02 and b09 are free-drawing pages with no mask: they are NOT in the app (free-draw
mode inside a book is not built).

## Limits and not verified
- Not run on a real phone or tablet; speed was measured in the VM test only (see the test output of
  `coloring_region_map_test.dart`). A page keeps about 26 MB in memory while open (index map, pixel list, RGBA buffer).
- Printing was tested as PDF bytes (A4, the page PNG); never on a real printer or through the platform dialog.
- Titles are Arabic only (the manifest has no English title); the English UI shows the Arabic title.
- Undo history lives only while the page is open; the colours themselves persist.
- `manifest.json` in the source folder stops at b11; the script reads `manifest.csv`.
