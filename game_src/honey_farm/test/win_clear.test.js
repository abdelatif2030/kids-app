// Regression test for the D2 win-clear bypass: winning used to leave mode === 'play',
// so showMenu()'s _persistFarm() re-saved the winning farm over the null _won() had
// just posted, and the next session restored it at GOAL-1 and won on the first cash
// pick-up. This test drives the real Game (not the sim alone): win -> Menu -> new
// session, through the real _update() event path and the real showMenu()/start().
//
// main.js is DOM/canvas-heavy, so the test installs the lightest honest browser stub
// that lets the real code run: fake elements (h() builds the real UI tree on them),
// a no-op 2d context (the draw loop is parked: requestAnimationFrame never fires),
// FontFace/ResizeObserver stubs, and no AudioContext (all synth paths guard on it).
// The win itself is reached through the real Farm.step() 'won' event, not by calling
// _won() directly.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { SPOTS, GOAL } from '../src/sim.js';

class FakeStyle {
  constructor() { this.cssText = ''; }
  setProperty() {}
}
class FakeClassList {
  constructor() { this._s = new Set(); }
  toggle(name, force) { if (force === undefined) { this._s.has(name) ? this._s.delete(name) : this._s.add(name); } else if (force) this._s.add(name); else this._s.delete(name); }
  add(name) { this._s.add(name); }
  remove(name) { this._s.delete(name); }
  contains(name) { return this._s.has(name); }
}
class FakeEl {
  constructor(tag) {
    this.tagName = String(tag).toUpperCase();
    this.nodeType = 1;
    this.children = [];
    this.style = new FakeStyle();
    this.classList = new FakeClassList();
    this.className = '';
    this.textContent = '';
    this._listeners = {};
    // Detached: keeps the sound-pill ticker from rescheduling its setTimeout loop.
    this.isConnected = false;
    this.offsetParent = null;
    this.disabled = false;
  }
  append(...kids) { for (const k of kids) if (k !== null && k !== undefined) this.children.push(k); return this; }
  appendChild(k) { this.children.push(k); return k; }
  replaceChildren(...kids) { this.children = [...kids]; }
  addEventListener(type, fn) { (this._listeners[type] ??= []).push(fn); }
  removeEventListener() {}
  setAttribute() {}
  getAttribute() { return null; }
  getBoundingClientRect() { return { width: 800, height: 600, left: 0, top: 0 }; }
  getContext() {
    // Every canvas method is a no-op; property writes are swallowed. _draw never
    // runs in this harness (rAF is parked), but the constructor still asks for one.
    return new Proxy({}, { get: () => () => {}, set: () => true });
  }
  setPointerCapture() {}
  remove() { this.isConnected = false; }
}

const head = new FakeEl('head');
globalThis.window = {
  innerWidth: 800, innerHeight: 600, devicePixelRatio: 1,
  addEventListener() {}, removeEventListener() {}, speechSynthesis: undefined,
};
globalThis.document = {
  hidden: false,
  head,
  fonts: { add() {} },
  createElement: (tag) => new FakeEl(tag),
  createTextNode: (t) => ({ nodeType: 3, textContent: String(t) }),
  getElementById: () => null,
  addEventListener() {},
  removeEventListener() {},
};
// Park the animation loop: frames are never delivered, so _draw/_update only run
// when the test calls _update() directly.
globalThis.requestAnimationFrame = () => 0;
globalThis.cancelAnimationFrame = () => {};
globalThis.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
globalThis.FontFace = class { constructor() {} load() { return Promise.resolve(this); } };

// The 3D view needs WebGL: this test is about saving, so the view is swapped for a quiet one.
const QUIET_VIEW = `export class View { constructor() { this.canvas = globalThis.document.createElement('canvas'); this.d = { follow() {}, screen: () => [0, 0], render() {} }; this.people = new Map(); } resize() {} update() {} throw() {} dispose() {} }`;
registerHooks({ resolve: (spec, ctx, next) => (spec === './view.js' ? { url: `data:text/javascript,${encodeURIComponent(QUIET_VIEW)}`, shortCircuit: true } : next(spec, ctx)) });

const { default: api } = await import('../src/main.js');

// Let the Game constructor's _fonts().then(showMenu) microtask chain settle.
const settle = () => new Promise((r) => setImmediate(() => setImmediate(r)));

const lastSave = (posts) => posts.filter((p) => p.type === 'save').at(-1).save;

test('win -> Menu -> new session: the farm stays cleared, no instant win', async () => {
  const posts = [];
  const game = api.start(new FakeEl('div'), { lang: 'en', age: 5, gender: 'boy', save: null }, (m) => posts.push(JSON.parse(JSON.stringify(m))));
  await settle();
  const g = api.last;
  assert.equal(g.mode, 'menu');
  g.start();
  assert.equal(g.mode, 'play');

  // One cash pick-up short of the goal, standing on the cash pile: the real
  // Farm.step() emits 'cash' then 'won', and _update() routes 'won' to _won().
  g.f.earned = GOAL - 10;
  g.f.cashPile = 20;
  g.f.me.x = SPOTS.cash.x; g.f.me.y = SPOTS.cash.y;
  g._update(1 / 30);
  assert.equal(g.mode, 'won');
  assert.ok(g.f.earned >= GOAL, `earned ${g.f.earned} reached the goal ${GOAL}`);
  assert.equal(lastSave(posts).farm, null, '_won() posts the cleared farm');

  // The win card's Menu button (and the app back-gesture, which clicks it) calls
  // showMenu(). Before the fix this re-saved the winning farm over the null.
  g.showMenu();
  assert.equal(g.mode, 'menu');
  assert.equal(lastSave(posts).farm, null, 'showMenu() after a win must not re-save the farm');

  // Next session: a fresh game booted with the posted save starts from zero, and
  // its first cash pick-up does not win instantly.
  const posts2 = [];
  const game2 = api.start(new FakeEl('div'), { lang: 'en', age: 5, gender: 'boy', save: lastSave(posts) }, (m) => posts2.push(m));
  await settle();
  const g2 = api.last;
  g2.start();
  assert.equal(g2.f.earned, 0);
  g2.f.cashPile = 5;
  g2.f.me.x = SPOTS.cash.x; g2.f.me.y = SPOTS.cash.y;
  g2._update(1 / 30);
  assert.equal(g2.f.state, 'play');
  assert.equal(g2.mode, 'play');
  assert.equal(g2.f.earned, 5);
  assert.equal(g2.f.state, 'play', 'no instant win on the first cash pick-up');

  game.dispose();
  game2.dispose();
});

test('mid-game Menu still banks the farm (the fix must not break the normal exit)', async () => {
  const posts = [];
  const game = api.start(new FakeEl('div'), { lang: 'en', age: 5, gender: 'boy', save: null }, (m) => posts.push(JSON.parse(JSON.stringify(m))));
  await settle();
  const g = api.last;
  g.start();
  g.f.earned = 320; g.f.cash = 120;
  g.showMenu();
  const saved = lastSave(posts);
  assert.equal(saved.farm.earned, 320, 'a live session farm is still snapshotted on Menu');
  assert.equal(saved.farm.cash, 120);
  game.dispose();
});
