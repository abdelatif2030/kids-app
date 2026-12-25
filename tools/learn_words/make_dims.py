# Adds the size of every picture the new words use to game_src/learn_games/src/kit/art_dims.json (the game needs it to draw a
# picture with the right shape). Run after make_words.mjs and make_lang_rows.mjs: python tools/learn_words/make_dims.py
import json, os
from PIL import Image

root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
src = os.path.join(root, 'game_src', 'learn_games', 'src')
path = os.path.join(src, 'kit', 'art_dims.json')
dims = json.load(open(path, encoding='utf-8'))
things = {w['thing'] for w in json.load(open(os.path.join(src, 'letters', 'words_1225.json'), encoding='utf-8'))}
for rows in json.load(open(os.path.join(src, 'english', 'more_rows.json'), encoding='utf-8')).values():
    things |= {r['thing'] for r in rows}
added = 0
for t in sorted(things):
    if t not in dims:
        with Image.open(os.path.join(root, 'assets', 'games', 'art', t + '.webp')) as im:
            dims[t] = list(im.size)
        added += 1
text = json.dumps(dims, separators=(',', ':'), ensure_ascii=False)
open(path, 'w', encoding='utf-8', newline='').write(text)
print('added', added, 'of', len(things))
