// Every bundled game page must get the shared three.js engine when its game.js needs it: in the phone view from
// index.html, on the web from the list in web_game_view_web.dart. A game missing from either one does not start.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const games = path.join(root, 'assets/games');
const needsThree = fs.readdirSync(games).filter((g) => {
  const js = path.join(games, g, 'game.js');
  return fs.existsSync(js) && fs.readFileSync(js, 'utf8').includes('shared three.js engine is not loaded');
});

test('some games are built on the shared engine', () => assert.ok(needsThree.length > 20));

test('phone view: index.html loads three_shared.js before game.js', () => {
  const missing = needsThree.filter((g) => {
    const html = fs.readFileSync(path.join(games, g, 'index.html'), 'utf8');
    const a = html.indexOf('three_shared.js');
    return a < 0 || a > html.indexOf('src="game.js"');
  });
  assert.deepEqual(missing, []);
});

test('web view: the game is listed in _sharedThree', () => {
  const dart = fs.readFileSync(path.join(root, 'lib/games/web_games/web_game_view_web.dart'), 'utf8');
  const set = dart.slice(dart.indexOf('_sharedThree = {'), dart.indexOf('};', dart.indexOf('_sharedThree = {')));
  assert.deepEqual(needsThree.filter((g) => !set.includes(`'${g}'`)), []);
});
