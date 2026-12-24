# Makes Muse's story-book players (one file with inline scripts) safe for the app's page rules:
#  1. the site's Content-Security-Policy allows scripts only from its own origin, so the inline scripts are moved, in order, into book.js;
#  2. the «library» buttons no longer open Muse's own shelf: inside the app they tell the app to close the book
#     (iframe on the web: postMessage; phone/tablet browser view: the RehlatyRace channel) and the app shows its own library.
# Two players: the 62 religious stories (4 scripts) and the 90 new stories (6 scripts).
#   python -X utf8 tools/book_integrate.py            -> the 62:  game_src/book_stories_player/index.original.html -> assets/book_stories/
#   python -X utf8 tools/book_integrate.py 90         -> the 90:  game_src/book_stories_90_player/index.original.html -> assets/book_stories_90/
# Run again whenever Muse ships a new player (put her untouched file at the input path first).
import re, sys

PLAYERS = {
    '62': ('game_src/book_stories_player/index.original.html', 'assets/book_stories', 4),
    '90': ('game_src/book_stories_90_player/index.original.html', 'assets/book_stories_90', 6),
}
which = sys.argv[1] if len(sys.argv) > 1 else '62'
inp, out, count = PLAYERS[which]
src = open(inp, encoding='utf-8').read()
scripts = re.findall(r'<script>(.*?)</script>', src, re.S)
assert len(scripts) == count, (len(scripts), count)
first = src.index('<script>')
last = src.rindex('</script>') + len('</script>')
between = src[first:last]
assert len(re.sub(r'<script>.*?</script>', '', between, flags=re.S).strip()) == 0, 'HTML found between the scripts'
js = '\n'.join(scripts)
old = "function goLibrary(){ location.href=location.pathname; }"
assert old in js
js = js.replace(old, """function goLibrary(){
  // inside the app: ask it to close the book (it shows its own picture library); alone in a browser: Muse's shelf
  try { if (window.parent && window.parent !== window) { window.parent.postMessage({ type: 'book-close' }, location.origin); return; } } catch (_) {}
  try { if (window.RehlatyRace && window.RehlatyRace.postMessage) { window.RehlatyRace.postMessage(JSON.stringify({ type: 'book-close' })); return; } } catch (_) {}
  location.href = location.pathname;
}""")
# long pages are clipped on a phone held sideways: shrink that page's words until they fit (the 90 collection has this already)
if 'function fitWords' not in js:
    a = open('assets/book_stories_90/book.js', encoding='utf-8').read()
    fit = a[a.index('/* ---------- text auto-fit ----------'):a.index('/* ---------- clocks ---------- */')]
    js = js.replace('  S.curWord=-2; S.lastT=0;\n}\n', '  S.curWord=-2; S.lastT=0;\n  fitWords();\n}\n').replace('/* ---------- clocks ---------- */', fit + '/* ---------- clocks ---------- */')
open(out + '/book.js', 'w', encoding='utf-8').write('// made by tools/book_integrate.py from the inline scripts of Muse\'s player\n' + js + '\n')
open(out + '/index.html', 'w', encoding='utf-8').write(src[:first] + '<script src="book.js"></script>' + src[last:])
print(which, 'book.js', len(js), 'bytes; index.html', len(src) - len(between) + 30)
