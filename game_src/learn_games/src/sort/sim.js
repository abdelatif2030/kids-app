// «رتّب في مجموعات» rules (pure): five rounds; each round the belt brings three to six things and the child puts each into the
// basket of its kind (ten kinds, see GROUPS). Two baskets up to age 4, three from round 3 at ages 5-6, up to four baskets at 7-8.
// A wrong basket only bounces the thing back (no loss); after two misses the right basket glows. One dashboard event
// per thing (skill 'vocab', first try right or not, the thing's word), like the old game.
import { rng } from '../maze/sim.js';
import { GROUP_ITEMS, COLOR_ITEMS, WORDS } from './groups_data.js';
import { colorOf } from '../letters/colors.js';

// Ten baskets (2026-12-17, was four): each has the label on the basket (`ar`/`en`), the words said after a right answer (`say`: a clip
// that already exists) and its things (tools/gen_sort_items.mjs: 121 things, every one a picture the kit draws with a word that
// already has a recording). The things of a group are listed from the most familiar to the least.
export const GROUPS = {
  fruit: { ar: 'فاكهة', say: 'الفاكهة', en: 'Fruit', color: 0xff5a5a, items: GROUP_ITEMS.fruit },
  veg: { ar: 'خضار', say: 'الخضار', en: 'Vegetables', color: 0x3ec86a, items: GROUP_ITEMS.veg },
  toys: { ar: 'لعب', say: 'ألعاب', en: 'Toys', color: 0x4aa8ff, items: GROUP_ITEMS.toys },
  vehicles: { ar: 'مواصلات', say: 'المواصلات', en: 'Vehicles', color: 0xffc23a, items: GROUP_ITEMS.vehicles },
  farm: { ar: 'حيوانات المزرعة', say: 'حيوانات المزرعة', en: 'Farm animals', color: 0xff8a3a, items: GROUP_ITEMS.farm },
  wild: { ar: 'حيوانات برية', say: 'الحيوانات البرية', en: 'Wild animals', color: 0xb87a4a, items: GROUP_ITEMS.wild },
  sea: { ar: 'حيوانات البحر', say: 'حيوانات البحر', en: 'Sea animals', color: 0x2ab8c8, items: GROUP_ITEMS.sea },
  birds: { ar: 'طيور', say: 'الطيور', en: 'Birds', color: 0xff7ab8, items: GROUP_ITEMS.birds },
  insects: { ar: 'حشرات', say: 'الحشرات', en: 'Insects', color: 0xb06aff, items: GROUP_ITEMS.insects },
  music: { ar: 'موسيقى', say: 'الموسيقى', en: 'Music', color: 0xe8b84a, items: GROUP_ITEMS.music },
};
export const GROUP_IDS = Object.keys(GROUPS); // the ten kinds
// Eight colour baskets (2026-12-17): sorting by a second thing, the colour. Used only in the last rounds of the older children, and never mixed
// with the kinds in one round (an apple is both a fruit and red). The colour words already have recordings.
const COLOR_EN = { red: 'Red', yellow: 'Yellow', orange: 'Orange', green: 'Green', blue: 'Blue', purple: 'Purple', pink: 'Pink', white: 'White' };
export const COLOR_IDS = Object.keys(COLOR_ITEMS).map((c) => `c_${c}`);
for (const c of Object.keys(COLOR_ITEMS)) {
  const col = colorOf(c);
  GROUPS[`c_${c}`] = { ar: col.name, say: col.name, en: COLOR_EN[c], color: c === 'white' ? 0xd8dce8 : col.hex, items: COLOR_ITEMS[c], byColor: true };
}
export const ROUNDS = 5;
/** Is round [i] (0-based) of a child of [age] a colour round: the last one at six, the last two at seven and eight. */
export const colorRound = (age, i) => (age >= 7 ? i >= 3 : age === 6 ? i === 4 : false);
export { WORDS };

/** Which baskets a child of [age] can meet: the very different ones first, the look-alikes (farm / wild, sea / birds) later. */
export function groupPoolFor(age) {
  if (age <= 2) return ['fruit', 'vehicles', 'toys', 'farm'];
  if (age <= 4) return ['fruit', 'veg', 'toys', 'vehicles', 'farm', 'wild'];
  if (age <= 6) return ['fruit', 'veg', 'toys', 'vehicles', 'farm', 'wild', 'sea', 'birds'];
  return GROUP_IDS;
}
/** How many things of a group a child of [age] can be given (the most familiar come first in each list). */
export function reachFor(age) { return age <= 2 ? 8 : age <= 4 ? 10 : 99; }

/** The kind of a thing (fruit, toys...). In a colour round the basket is the colour: see the `of` map of the round. */
export function groupOf(item) { return GROUP_IDS.find((g) => GROUPS[g].items.includes(item)); }

/** How many baskets in round [i] (0-based) for [age]: two for the little ones, three from round 3 at five and six, up to four at seven and eight. */
export function basketsFor(age, i) {
  if (age >= 7) return i < 1 ? 2 : i < 3 ? 3 : 4;
  return age >= 5 && i >= 2 ? 3 : 2;
}
/** How many things ride the belt in round [i]: three for a one- or two-year-old, four for most, two more than the baskets at seven and eight. */
export function perRound(age, i) { return age <= 2 ? 3 : age >= 7 ? basketsFor(age, i) + 2 : 4; }
export const PER_ROUND = 4;

/** [due]: words missed lately (as the game reports them); up to two of their things are preferred when their basket is on. */
export function makeSet(age, seed, due = []) {
  const missed = new Set(due);
  let back = 0;
  const r = rng(seed);
  const pick = (arr) => arr[Math.floor(r() * arr.length)];
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const used = new Set();
  const rounds = [];
  for (let i = 0; i < ROUNDS; i++) {
    const nb = basketsFor(age, i);
    const per = perRound(age, i);
    const byColor = colorRound(age, i);
    const groups = shuffle([...(byColor ? COLOR_IDS : groupPoolFor(age))]).slice(0, nb);
    const items = [];
    const reach = reachFor(age);
    const listOf = (g) => GROUPS[g].items.slice(0, reach);
    // every basket gets at least one thing; then the rest at random
    const slots = shuffle([...groups, ...Array.from({ length: per - groups.length }, () => pick(groups))]);
    for (const g of slots) {
      const fresh = listOf(g).filter((it) => !used.has(it) && !items.includes(it));
      const again = back < 2 ? fresh.filter((x) => missed.has(WORDS[x] && WORDS[x][0])) : [];
      if (again.length) back++;
      const it = again.length ? pick(again) : fresh.length ? pick(fresh) : pick(listOf(g).filter((x) => !items.includes(x)));
      used.add(it);
      items.push(it);
    }
    const of = {};
    for (const g of groups) for (const it of GROUPS[g].items) if (items.includes(it) && !(it in of)) of[it] = g;
    rounds.push({ groups, items, of, byColor });
  }
  return rounds;
}

export class SortPlay {
  constructor(age, seed = Date.now(), due = []) {
    this.rounds = makeSet(age, seed, due);
    this.round = 0;
    this.index = 0;
    this.misses = 0;
    this.log = [];
  }

  get finished() { return this.round >= this.rounds.length; }
  get current() { return this.finished ? null : this.rounds[this.round]; }
  get item() { return this.finished ? null : this.current.items[this.index]; }
  get rightBasket() { return this.current.groups.indexOf(this.current.of[this.item]); }
  /** after two misses the right basket glows */
  get hint() { return this.misses >= 2 ? this.rightBasket : -1; }

  /** Puts the current thing into basket [b]: {ok, first, item, group, roundDone, finished}. */
  drop(b) {
    if (this.finished) return null;
    const item = this.item;
    const group = this.current.of[item];
    const ok = this.current.groups[b] === group;
    if (!ok) { this.misses++; return { ok, item, group, wrong: this.current.groups[b] }; }
    const first = this.misses === 0;
    this.log.push({ item, first });
    this.misses = 0;
    this.index++;
    let roundDone = false;
    if (this.index >= this.current.items.length) { roundDone = true; this.index = 0; this.round++; }
    return { ok, first, item, group, roundDone, finished: this.finished };
  }
}
