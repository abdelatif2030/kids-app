# Makes Muse's story-book player (assets/book_stories/index.html, one file with 4 inline scripts) safe for the app's page rules:
#  1. the site's Content-Security-Policy allows scripts only from its own origin, so the 4 inline scripts are moved, in order, into book.js;
#  2. the «library» buttons no longer open Muse's own shelf: inside the app they tell the app to close the book
#     (iframe on the web: postMessage; phone/tablet browser view: the RehlatyRace channel) and the app shows its picture library.
# Input: game_src/book_stories_player/index.original.html (Muse's file, untouched). Output: assets/book_stories/index.html + book.js.
# Run again whenever Muse ships a new player.  python -X utf8 tools/book_integrate.py
import re, sys
src = open('game_src/book_stories_player/index.original.html', encoding='utf-8').read()
scripts = re.findall(r'<script>(.*?)</script>', src, re.S)
assert len(scripts) == 4, len(scripts)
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
open('assets/book_stories/book.js', 'w', encoding='utf-8').write('// made by tools/book_integrate.py from the inline scripts of Muse\'s player\n' + js + '\n')
open('assets/book_stories/index.html', 'w', encoding='utf-8').write(src[:first] + '<script src="book.js"></script>' + src[last:])
print('book.js', len(js), 'bytes; index.html', len(src) - len(between) + 30)
