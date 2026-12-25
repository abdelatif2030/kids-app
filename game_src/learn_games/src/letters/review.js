// «راجع اللي فاتك» (pure rules): a short game made only of what this child missed lately, in any level of the language
// they are learning. Every question is one the levels already ask, so nothing new has to be recorded. A thing leaves the
// review once it is found at the first try (FreshMemory), and comes back once more a few games later (spaced review).
import { rng } from '../maze/sim.js';
import { ROUNDS, fishCount, question, LETTERS, letterById } from './sim.js';
import { findColorQ, colorOf, colorChoices, COLORS } from './colors.js';
import { findQ } from './numbers.js';
import { findShapeQ, shapeSay, shapeOf, SHAPES_ALL, SHAPE_COLORS } from './shapes_all.js';
import { lookAlike } from './lookalikes.js';
import { LevelPlay, PICKS, HABITS, HABIT_ITEMS, WORD_ITEMS, wordQ, wordReward, sayInstead } from './levels.js';
import { EN_LEVELS, DE_LEVELS, FR_LEVELS, IT_LEVELS, ZH_LEVELS, englishRound, poolOfLevel, wordKey, skillOfLevel } from '../english/levels.js';

export const REVIEW_MIN = 3; // fewer missed things: no review game yet
const LANG_LEVELS = { en: EN_LEVELS, de: DE_LEVELS, fr: FR_LEVELS, it: IT_LEVELS, zh: ZH_LEVELS };
const NAMES = { ar: 'راجع اللي فاتك', en: 'Review', de: 'Wiederholen', fr: 'Je révise', it: 'Ripasso', zh: '复习' };

export const reviewLevel = (lang) => ({ id: `review_${lang}`, mode: 'review', ar: NAMES[lang] || NAMES.ar, emoji: '🔁', skill: 'vocab' });

const shuffled = (list, r) => [...list].sort(() => r() - 0.5);

/** The question for one Arabic memory key (`t:duck`, `n:7`, `l:baa`, `c:red`, ...), or null when it cannot be asked. */
function arabicRound(key, nOpt, r) {
  const at = key.indexOf(':');
  const kind = key.slice(0, at), id = key.slice(at + 1);
  const make = (right, others, extra) => ({ ...extra, key, options: shuffled([right, ...others.slice(0, nOpt - 1)], r), answer: right.id });
  if (kind === 't') {
    const w = WORD_ITEMS.find((x) => x.thing === id);
    if (w) {
      const others = shuffled(WORD_ITEMS.filter((x) => x.thing !== id && x.age <= Math.max(3, w.age) && !lookAlike(x.thing, id)), r);
      const tile = (x) => ({ id: x.id, kind: 'thing', thing: x.thing });
      return make(tile(w), others.map(tile), { prompt: wordQ(w), ...sayInstead(wordQ(w), w), reward: wordReward(w), ...sayInstead(wordReward(w), w, 'rewardSay'), skill: 'vocab', detail: w.id });
    }
    const l = LETTERS.find((x) => x.thing === id);
    if (!l) return null;
    const tile = (x) => ({ id: x.id, kind: 'thing', thing: x.thing, plaque: x.ch });
    return make(tile(l), shuffled(LETTERS.filter((x) => x.id !== l.id), r).map(tile), { prompt: question(l), reward: `${l.the} زي ${l.word}`, skill: 'letters_ar', detail: l.id });
  }
  if (kind === 'l') {
    const l = letterById(id);
    if (!l) return null;
    const tile = (x) => ({ id: x.id, kind: 'letter', ch: x.ch });
    return make(tile(l), shuffled(LETTERS.filter((x) => x.id !== id), r).map(tile), { prompt: question(l), reward: `${l.the} زي ${l.word}`, skill: 'letters_ar', detail: id });
  }
  if (kind === 'n') {
    const n = Number(id);
    if (!Number.isInteger(n) || n < 0 || n > 100) return null;
    const near = new Set();
    for (let t = 0; near.size < nOpt - 1 && t < 200; t++) { const x = n + Math.floor(r() * 11) - 5; if (x >= 0 && x <= 100 && x !== n) near.add(x); }
    const tile = (x) => ({ id: `n${x}`, kind: 'number', n: x });
    return make(tile(n), [...near].map(tile), { prompt: findQ(n), n, skill: 'counting', detail: `n${n}` });
  }
  if (kind === 'c') {
    const c = colorOf(id);
    if (!c || c.id !== id) return null;
    const opts = colorChoices(c, COLORS, nOpt, r, new Map());
    return { prompt: findColorQ(c), key, answer: c.id, skill: 'colors', detail: id, options: shuffled(opts, r).map((x) => ({ id: x.id, kind: 'color', hex: x.hex, metal: x.metal || 0 })) };
  }
  if (kind === 's') {
    const s = shapeOf(id);
    if (!s) return null;
    const cols = shuffled(SHAPE_COLORS, r);
    const tile = (x, i) => (x.render === 'code' ? { id: x.id, kind: 'shape', shape: x.id, color: cols[i % cols.length].id } : { id: x.id, kind: 'thing', thing: x.art });
    return make(tile(s, 0), shuffled(SHAPES_ALL.filter((x) => x.id !== id), r).slice(0, nOpt - 1).map((x, i) => tile(x, i + 1)), { prompt: findShapeQ(s), reward: shapeSay(s), skill: 'shapes', detail: id });
  }
  if (kind === 'hb') {
    const h = HABITS.find((x) => x.text === id);
    if (!h) return null;
    const tile = (x) => ({ id: x, kind: 'thing', thing: x });
    const others = shuffled(HABIT_ITEMS.filter((x) => x !== h.answer && !(h.not || []).includes(x) && !lookAlike(x, h.answer)), r);
    return make(tile(h.answer), others.map(tile), { prompt: h.text, skill: 'listening', detail: h.answer });
  }
  if (kind === 'tp') {
    const [table, item] = id.split(':');
    const tab = PICKS[table];
    const it = tab && tab.items.find((x) => x.id === item);
    if (!it) return null;
    const tile = (x) => (x.hex != null ? { id: x.id, kind: 'color', hex: x.hex } : { id: x.id, kind: 'thing', thing: x.thing });
    const others = shuffled(tab.items.filter((x) => x.id !== it.id && !lookAlike(x.thing, it.thing)), r);
    return make(tile(it), others.map(tile), { prompt: tab.prompt(it), ...(it.word ? sayInstead(tab.prompt(it), it) : {}), skill: 'vocab', detail: it.id });
  }
  return null;
}

/** The rounds of a review game for [lang] from the missed [keys], oldest first; at most eight. */
export function reviewRounds(lang, keys, age, seed) {
  const r = rng(seed);
  const nOpt = fishCount(age);
  const out = [];
  let words = null;
  if (lang !== 'ar') {
    words = new Map();
    for (const lv of LANG_LEVELS[lang] || []) {
      const all = poolOfLevel(lv);
      for (const e of all) if (!words.has(wordKey(e))) words.set(wordKey(e), { e, all, lv });
    }
  }
  for (const key of keys) {
    if (out.length >= ROUNDS) break;
    let round = null;
    if (lang === 'ar') round = arabicRound(key, nOpt, r);
    else {
      const hit = words.get(key);
      if (hit) round = { ...englishRound(hit.e, hit.all, r, nOpt, { review: true }), skill: skillOfLevel(hit.lv), detail: `${hit.e.cat}|${hit.e.en}` };
    }
    if (round) out.push(round);
  }
  return out;
}

/** A playable review game, or null when there is not enough to review yet. */
export function reviewPlay(lang, age, seed, mem) {
  const rounds = reviewRounds(lang, mem ? mem.missed() : [], age, seed);
  if (rounds.length < REVIEW_MIN) return null;
  return new LevelPlay(`review_${lang}`, age, seed, mem, null, { level: reviewLevel(lang), rounds });
}
