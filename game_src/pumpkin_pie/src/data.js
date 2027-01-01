// «مخبز اليقطين» — shared numbers, the layout of a shop (built from levels.js) and the save format. Pure data, no DOM.
import { LEVELS, SPOT, FIELD } from './levels.js';

export { LEVELS, ITEMS, PRICES } from './levels.js';

export const BOUNDS = { x0: -12.4, x1: 12.4, z0: -6.4, z1: 13.2 };
export const COUNTER = { x: 0, z: -6, w: 5, d: 1.2 };
export const COUNTER_ZONE = { x: -0.9, z: -4.5, r: 1.3 };
export const CASH_ZONE = { x: 1.9, z: -4.5, r: 1.0 };
export const CART_ZONE = { x: 10.4, z: -4.4, r: 1.5 };
export const BIN = { x: 0, z: -0.4, r: 0.9 };
export const ZONE_R = 1.25;
export const PLOT = 1.45;
export const COUNTER_CAP = 18;
export const ITEM_CAP = 8; // of one product on the counter
export const OUT_CAP = 12; // on a machine's table

// Only the next two expansions show at a time, so they take turns on two spots in the middle of the yard: a child
// always knows where to look, and the walk is short.
const PAD_SPOTS = [{ x: -3.6, z: 4.4 }, { x: 3.6, z: 4.4 }];

const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

/** Everything that stands in one shop, with its places worked out. */
export function buildLayout(index) {
  const L = LEVELS[index] ?? LEVELS[0];
  const machines = L.machines.map((m) => {
    const s = SPOT[m.spot];
    return {
      ...m, x: s.x, z: s.z,
      input: { x: s.x, z: s.z + 2.1 },
      shelf: { x: s.x + s.shelfDx, z: s.z + (m.spot === 'C' || m.spot === 'D' ? 0.2 : 0) },
    };
  });
  const sources = L.sources.map((s) => {
    const f = FIELD[s.at];
    const plots = [];
    for (let r = 0; r < s.rows; r++) {
      for (let c = 0; c < s.cols; c++) plots.push({ x: f.x + (c - (s.cols - 1) / 2) * PLOT, z: f.z + (r - (s.rows - 1) / 2) * PLOT });
    }
    return { ...s, x: f.x, z: f.z, plots };
  });
  const tables = (L.tables ?? []).map((t) => ({ ...t }));
  const pads = L.pads.map((p, k) => ({ ...p, ...(p.at ? { x: p.at[0], z: p.at[1] } : PAD_SPOTS[k % 2]), cost: Math.max(8, Math.round((p.cost * (L.scale ?? 1)) / 2) * 2) }));
  return { index, level: L, machines, sources, tables, pads };
}

const num = (v) => (Number.isFinite(Number(v)) && Number(v) > 0 ? Math.floor(Number(v)) : 0);

/** The progress inside one shop, made safe. */
function shopState(raw, index) {
  const s = raw && typeof raw === 'object' ? raw : {};
  const defs = LEVELS[index].pads;
  const ids = new Set(defs.map((p) => p.id));
  const unlocked = Array.isArray(s.unlocked) ? [...new Set(s.unlocked.filter((id) => ids.has(id)))] : [];
  const paid = {};
  if (s.paid && typeof s.paid === 'object') {
    for (const p of buildLayout(index).pads) {
      const v = Math.floor(Number(s.paid[p.id]));
      if (v > 0 && v < p.cost && !unlocked.includes(p.id)) paid[p.id] = v;
    }
  }
  return { coins: Math.min(num(s.coins), 999999), unlocked, paid, served: num(s.served) };
}

/**
 * A save from the app (new, old one-shop version, or damaged) made safe. The shop being played lives in the top fields
 * (as the old version did), the others under `shops`; `done[i]` is the stars of a finished shop.
 */
export function normalizeSave(raw) {
  const s = raw && typeof raw === 'object' ? raw : {};
  const level = Math.min(LEVELS.length - 1, num(s.level));
  const done = LEVELS.map((_, i) => (Array.isArray(s.done) ? Math.min(3, num(s.done[i])) : 0));
  // the old one-shop game: a finished bakery counts as the first shop done
  if (!Array.isArray(s.done) && s.complete === true && Array.isArray(s.unlocked) && s.unlocked.length >= LEVELS[0].pads.length) done[0] = 3;
  const shops = {};
  if (s.shops && typeof s.shops === 'object') {
    for (let i = 0; i < LEVELS.length; i++) if (i !== level && s.shops[i]) shops[i] = shopState(s.shops[i], i);
  }
  return {
    level,
    done,
    shops,
    ...shopState(s, level),
    pies: num(s.pies),
    total: num(s.total) || num(s.served),
    complete: done.every((v) => v > 0),
    muted: s.muted === true,
    chef: s.chef === 'boy' || s.chef === 'girl' ? s.chef : null,
  };
}

/** A shop may be opened when the one before it is finished (the first is always open). */
export const isOpen = (save, i) => i === 0 || save.done[i - 1] > 0 || save.done[i] > 0;

/** Puts the current shop away and takes out shop `index` (`fresh` starts it again). */
export function enterShop(save, index, fresh = false) {
  if (!isOpen(save, index)) return false;
  if (save.level !== index) {
    save.shops[save.level] = { coins: save.coins, unlocked: save.unlocked, paid: save.paid, served: save.served };
    const st = shopState(save.shops[index], index);
    delete save.shops[index];
    save.level = index;
    Object.assign(save, st);
  }
  if (fresh) Object.assign(save, shopState(null, index));
  return true;
}
