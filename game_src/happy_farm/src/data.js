// «مزرعتي السعيدة» data: crops, the twelve farms, the tool-shed upgrades and the saved progress.
// World units are metres: x to the right, z towards the bottom of the screen. The barn and its unloading grate sit at
// the bottom of every farm; fields lie above them.

export const CELL = 0.5; // one crop cell, metres

export const CROPS = {
  wheat: { ar: 'قمح', en: 'Wheat', yield: 1, price: 0.16, color: 0xf2c14e, product: 'flour' },
  corn: { ar: 'ذرة', en: 'Corn', yield: 1.4, price: 0.15, color: 0xf7d34a, product: 'corn' },
  sunflower: { ar: 'عباد الشمس', en: 'Sunflowers', yield: 1.2, price: 0.18, color: 0xffc928, product: 'seeds' },
};

export const ANIMALS = {
  sheep: { ar: 'خرفان', en: 'Sheep', r: 0.55 },
  cow: { ar: 'بقر', en: 'Cows', r: 0.8 },
  chicken: { ar: 'فراخ', en: 'Chickens', r: 0.35 },
};

// Each farm: a size (w x d metres inside the fence), fields [x, z, w, d, crop], rocks [x, z], animals [kind, x, z]
// and a pen [x, z, w, d] where animals can be guided. Original layouts.
export const LEVELS = [
  { id: 1, ar: 'وادي الدلتا الذهبي', en: 'Golden Delta Valley', w: 30, d: 34, fields: [[-8, -12, 16, 12, 'wheat']], rocks: [], animals: [], pen: null },
  { id: 2, ar: 'تلة برسيم الدلتا', en: 'Delta Clover Hill', w: 34, d: 36, fields: [[-10, -14, 20, 14, 'wheat']], rocks: [[-4, -9], [5, -5]], animals: [], pen: null },
  { id: 3, ar: 'بستان ذرة المنصورة', en: 'Mansoura Corn Corner', w: 38, d: 38, fields: [[-14, -15, 14, 14, 'corn'], [2, -13, 10, 10, 'wheat']], rocks: [[-8, -9], [6, -8], [-2, -3]], animals: [['sheep', 10, 2], ['sheep', 12, 4]], pen: [8, 6, 7, 5] },
  { id: 4, ar: 'حقول شمس طنطا', en: 'Tanta Sunny Fields', w: 40, d: 40, fields: [[-12, -16, 22, 16, 'sunflower']], rocks: [[-6, -11], [4, -9], [-2, -5], [7, -3]], animals: [['sheep', -10, 4], ['sheep', -12, 2], ['sheep', -8, 6]], pen: [-16, 8, 7, 5] },
  { id: 5, ar: 'مزرعة ساقية الفيوم', en: 'Faiyum Sakieh Farm', w: 44, d: 44, fields: [[-18, -18, 12, 14, 'wheat'], [-4, -18, 12, 12, 'corn'], [10, -16, 10, 12, 'sunflower']], rocks: [[-13, -12], [0, -10], [14, -8], [-8, -2], [5, -1]], animals: [['cow', 12, 4], ['cow', 15, 6], ['cow', 10, 8]], pen: [13, 10, 8, 6] },
  { id: 6, ar: 'سهل الدلتا الكبير', en: 'Great Delta Plain', w: 48, d: 46, fields: [[-16, -20, 30, 20, 'wheat']], rocks: [[-10, -15], [-2, -12], [6, -16], [9, -6], [-6, -5], [2, -3]], animals: [['sheep', -18, 6], ['sheep', -14, 8], ['chicken', -16, 4], ['chicken', -12, 6]], pen: [-20, 10, 8, 6] },
  { id: 7, ar: 'وادي فرع رشيد', en: 'Rosetta Branch Valley', w: 50, d: 48, fields: [[-20, -21, 18, 16, 'corn'], [2, -21, 18, 16, 'sunflower']], rocks: [[-14, -15], [-6, -9], [-17, -7], [8, -16], [14, -10], [5, -7], [18, -14], [-1, -2]], animals: [['cow', 14, 6], ['sheep', 18, 4], ['sheep', 16, 8], ['chicken', 12, 4]], pen: [16, 11, 9, 6] },
  { id: 8, ar: 'مزرعة الدلتا الكبيرة', en: 'Grand Delta Farm', w: 54, d: 52, fields: [[-22, -23, 14, 14, 'wheat'], [-6, -23, 12, 18, 'corn'], [8, -23, 14, 14, 'sunflower'], [8, -7, 14, 8, 'wheat']], rocks: [[-17, -18], [-11, -12], [-2, -17], [2, -9], [12, -18], [18, -13], [-15, -6], [13, -3], [-4, -3], [19, -4]], animals: [['cow', -18, 6], ['cow', -14, 8], ['sheep', -20, 4], ['sheep', -16, 2], ['chicken', -12, 4]], pen: [-22, 11, 10, 6] },
  { id: 9, ar: 'مزرعة التلج في سانت كاترين', en: 'Snow Farm', w: 46, d: 46, fields: [[-18, -19, 13, 22, 'wheat'], [-1, -19, 19, 10, 'wheat']], rocks: [[-13, -12], [-9, -4], [3, -15], [11, -13], [6, -4], [15, -3]], animals: [['sheep', 10, 2], ['sheep', 14, 4], ['sheep', 8, 6]], pen: [-21, 9, 9, 6] },
  { id: 10, ar: 'غروب النوبة', en: 'Nubian Sunset', w: 50, d: 48, fields: [[-21, -21, 9, 25, 'corn'], [-7, -21, 9, 25, 'sunflower'], [7, -21, 9, 25, 'wheat']], rocks: [[-17, -10], [-3, -16], [11, -6], [19, -15], [3, 2]], animals: [['chicken', 16, 6], ['chicken', 18, 8], ['chicken', 14, 9], ['cow', 20, 3]], pen: [-23, 10, 10, 6] },
  { id: 11, ar: 'ليلة الحصاد تحت القمر', en: 'Harvest Moon Night', w: 48, d: 48, fields: [[-20, -21, 40, 9, 'wheat'], [-20, -9, 9, 14, 'corn'], [11, -9, 9, 14, 'sunflower']], rocks: [[6, -15], [-4, -5], [4, -2], [0, -9], [15, 8]], animals: [['cow', 2, 0], ['sheep', -4, 2], ['sheep', 6, -6]], pen: [-22, 11, 10, 6] },
  { id: 12, ar: 'حصاد المطر في الساحل', en: 'Rainy Coast Harvest', w: 56, d: 54, fields: [[-24, -24, 20, 13, 'sunflower'], [4, -24, 20, 13, 'corn'], [-24, -7, 20, 11, 'wheat'], [4, -7, 20, 11, 'wheat']], rocks: [[-18, -19], [-9, -15], [10, -19], [18, -16], [-15, -2], [9, -1], [0, -12], [1, 3], [22, 10]], animals: [['cow', 16, 9], ['sheep', 20, 7], ['sheep', 12, 10], ['chicken', 0, -18], ['chicken', -2, -4]], pen: [-25, 12, 10, 7] },
  { id: 13, ar: 'دايرة القمح الكبيرة', en: 'The Great Wheat Circle', w: 50, d: 50, fields: [[-17, -22, 30, 26, 'wheat', 'round']], rocks: [[-23, -6], [21, -10], [20, -2], [-23, 2]], animals: [['sheep', 18, 8], ['sheep', 20, 12], ['cow', 15, 12]], pen: [-23, 11, 10, 6] },
  { id: 14, ar: 'دواير الري في الوادي الجديد', en: 'New Valley Crop Circles', w: 60, d: 54, fields: [[-25, -22, 16, 16, 'wheat', 'round'], [-7, -23, 16, 16, 'corn', 'round'], [11, -23, 16, 16, 'sunflower', 'round'], [-13, -5, 14, 12, 'wheat', 'round']], rocks: [[-20, 4], [7, 5], [23, 2]], animals: [['chicken', 18, 8], ['chicken', 20, 11], ['sheep', 15, 12]], pen: [-25, 11, 10, 7] },
  { id: 15, ar: 'خطوط الذرة والقمح', en: 'Corn and Wheat Stripes', w: 52, d: 52, fields: [[-20, -22, 40, 6, 'wheat'], [-20, -14, 40, 6, 'corn'], [-20, -6, 40, 6, 'sunflower']], rocks: [[-14, 4], [8, 5], [-3, 9]], animals: [['cow', 14, 8], ['cow', 18, 10], ['sheep', 12, 12], ['chicken', 20, 6]], pen: [-23, 11, 10, 7] },
  { id: 16, ar: 'مهرجان الحصاد الكبير', en: 'The Big Harvest Festival', w: 62, d: 58, fields: [[-25, -23, 16, 14, 'wheat'], [-6, -24, 12, 12, 'sunflower', 'round'], [9, -23, 16, 14, 'corn'], [-25, -5, 14, 10, 'sunflower'], [11, -5, 14, 10, 'wheat', 'round']], rocks: [[-4, 1], [3, 3], [0, -6]], animals: [['cow', 16, 12], ['cow', 20, 9], ['sheep', 12, 13], ['sheep', 22, 14], ['chicken', 8, 10], ['chicken', 0, -10]], pen: [-27, 12, 10, 7] },
];

// The barn and unloading grate: bottom centre of every farm.
export function barnSpot(level) {
  const z = level.d / 2 - 6;
  return { barn: { x: -6, z: z + 1, w: 7, d: 5 }, pad: { x: 2.5, z, w: 4, d: 4 } };
}

export const UPGRADES = [
  { id: 'cutter', ar: 'السكينة', en: 'Cutter', sub: ['أعرض', 'Wider'], icon: 'art:wheat', base: 1.8, step: 0.45, unit: 'm' },
  { id: 'engine', ar: 'الموتور', en: 'Engine', sub: ['أسرع', 'Faster'], icon: 'art:combine', base: 3.2, step: 0.4, unit: 'm/s' },
  { id: 'trailer', ar: 'المقطورة', en: 'Trailer', sub: ['أكبر', 'Bigger'], icon: 'art:trailer', base: 400, step: 200, unit: '' },
  { id: 'barn', ar: 'المخزن', en: 'Barn', sub: ['أسعار أحسن', 'Better prices'], icon: 'art:barn', base: 0, step: 10, unit: '%' },
];
export const MAX_LEVEL = 6;

/** The garage: several machines, each with its own shape. Bought once with coins (never real money); all drive the same. */
export const TRACTORS = [
  { id: 'red', ar: 'الجرار الأحمر', en: 'Red tractor', cost: 0 },
  { id: 'harvester', ar: 'الحصّادة الزرقا', en: 'Blue harvester', cost: 0 },
  { id: 'green', ar: 'الجرار الأخضر', en: 'Green tractor', cost: 60 },
  { id: 'yellow', ar: 'الجرار الأصفر أبو مظلة', en: 'Yellow canopy tractor', cost: 150 },
  { id: 'white', ar: 'الجرار السوبر', en: 'Super tractor', cost: 300 },
  { id: 'classic', ar: 'جرار جدو القديم', en: 'Grandpa tractor', cost: 90 },
  { id: 'orange', ar: 'الجرار أبو جنزير', en: 'Crawler tractor', cost: 220 },
  { id: 'pink', ar: 'جرار الورد', en: 'Flower tractor', cost: 260 },
  { id: 'blue', ar: 'العملاق أبو ٨ عجلات', en: 'Giant eight wheeler', cost: 400 },
  { id: 'purple', ar: 'الجرار السريع', en: 'Racing tractor', cost: 500 },
  { id: 'gold', ar: 'الجرار الدهبي', en: 'Golden tractor', cost: 900 },
];

/** Trailers: different shapes and colours, the same size (the size is the upgrade). */
export const TRAILERS = [
  { id: 'wood', ar: 'مقطورة الخشب', en: 'Wooden trailer', cost: 0 },
  { id: 'steel', ar: 'المقطورة القلاب', en: 'Tipper trailer', cost: 80 },
  { id: 'hay', ar: 'عربية القش', en: 'Hay wagon', cost: 140 },
  { id: 'round', ar: 'المقطورة المدورة', en: 'Grain tub', cost: 240 },
  { id: 'party', ar: 'عربية المهرجان', en: 'Festival wagon', cost: 450 },
];
export const upgradeCost = (id, lvl) => ({ cutter: 120, engine: 150, trailer: 100, barn: 200 }[id] + lvl * ({ cutter: 100, engine: 90, trailer: 90, barn: 120 }[id]));
export const statOf = (id, lvl) => {
  const u = UPGRADES.find((x) => x.id === id);
  return u.base + u.step * lvl;
};

export function emptySave() {
  return { v: 1, tractor: 'red', owned: ['red', 'harvester'], trailer: 'wood', trailers: ['wood'], coins: 0, unlocked: 1, stars: {}, up: { cutter: 0, engine: 0, trailer: 0, barn: 0 }, store: { flour: 0, hay: 0, corn: 0, seeds: 0 } };
}

export function normalizeSave(raw) {
  const s = emptySave();
  if (!raw || typeof raw !== 'object') return s;
  const n = (v, lo, hi, d) => (Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.floor(v))) : d);
  s.coins = n(raw.coins, 0, 9999999, 0);
  s.unlocked = n(raw.unlocked, 1, LEVELS.length, 1);
  if (raw.stars && typeof raw.stars === 'object') for (const l of LEVELS) if (raw.stars[l.id] !== undefined) s.stars[l.id] = n(raw.stars[l.id], 0, 3, 0);
  if (raw.up && typeof raw.up === 'object') for (const u of UPGRADES) s.up[u.id] = n(raw.up[u.id], 0, MAX_LEVEL, 0);
  if (raw.store && typeof raw.store === 'object') for (const k of Object.keys(s.store)) s.store[k] = n(raw.store[k], 0, 9999999, 0);
  if (raw.muted === true) s.muted = true;
  if (Array.isArray(raw.owned)) for (const m of TRACTORS) if (m.cost && raw.owned.includes(m.id)) s.owned.push(m.id);
  if (s.owned.includes(raw.tractor)) s.tractor = raw.tractor;
  if (Array.isArray(raw.trailers)) for (const m of TRAILERS) if (m.cost && raw.trailers.includes(m.id)) s.trailers.push(m.id);
  if (s.trailers.includes(raw.trailer)) s.trailer = raw.trailer;
  return s;
}

export function buyUpgrade(save, id) {
  const lvl = save.up[id];
  if (lvl >= MAX_LEVEL) return 'max';
  const cost = upgradeCost(id, lvl);
  if (save.coins < cost) return 'poor';
  save.coins -= cost;
  save.up[id] = lvl + 1;
  return 'bought';
}

/** A finished farm: coins were already added while selling; this opens the next farm and keeps the best stars. */
export function finishLevel(save, index, stars) {
  const id = LEVELS[index].id;
  save.stars[id] = Math.max(save.stars[id] ?? 0, stars);
  let opened = false;
  if (index + 1 < LEVELS.length && save.unlocked < index + 2) {
    save.unlocked = index + 2;
    opened = true;
  }
  return { opened };
}
