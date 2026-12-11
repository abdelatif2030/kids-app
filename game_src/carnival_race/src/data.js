// Game data for «سباق الملاهي» (Carnival race): racers, upgrades, tracks and the saved progress.
// Everything here is original (names, animals, numbers). Nothing is bought with money: tickets are only won by
// driving, and nothing a child has earned is ever taken away.

export const RACERS = [
  { id: 'raccoon', ar: 'رَكّون', en: 'Rocco', animal: 'raccoon', body: 0x4fd1c5, accent: 0xff5d8f, price: 0, trait: 'balanced' },
  { id: 'bunny', ar: 'أرنوبة', en: 'Bunny', animal: 'bunny', body: 0xff8fc7, accent: 0xffffff, price: 150, trait: 'grip' },
  { id: 'cat', ar: 'مِشمِش', en: 'Mishmish', animal: 'cat', body: 0xffa94d, accent: 0x7048e8, price: 250, trait: 'turbo' },
  { id: 'bear', ar: 'دُبدوب', en: 'Dubdub', animal: 'bear', body: 0x9775fa, accent: 0xffd43b, price: 350, trait: 'speed' },
  { id: 'fox', ar: 'ثعلوب', en: 'Foxy', animal: 'fox', body: 0xff6b6b, accent: 0xfff3bf, price: 500, trait: 'speed' },
  { id: 'panda', ar: 'بَندا', en: 'Panda', animal: 'panda', body: 0x69db7c, accent: 0x343a40, price: 650, trait: 'grip' },
  { id: 'lion', ar: 'سِباع', en: 'Simba', animal: 'lion', body: 0xffc94d, accent: 0xd9480f, price: 750, trait: 'speed' },
  { id: 'elephant', ar: 'دُلْدُل', en: 'Duldule', animal: 'elephant', body: 0x9aa7ff, accent: 0xffd8a8, price: 800, trait: 'balanced' },
  { id: 'giraffe', ar: 'زَقْزوق', en: 'Zaqzoq', animal: 'giraffe', body: 0xffd43b, accent: 0x8a5a00, price: 850, trait: 'grip' },
  { id: 'penguin', ar: 'بَطْبَط', en: 'Batbat', animal: 'penguin', body: 0x4dabf7, accent: 0xfff3bf, price: 900, trait: 'turbo' },
  { id: 'monkey', ar: 'قِرْدود', en: 'Qirdud', animal: 'monkey', body: 0xb197fc, accent: 0xffe066, price: 950, trait: 'balanced' },
  { id: 'turtle', ar: 'سُلْسول', en: 'Sulsool', animal: 'turtle', body: 0x63e6be, accent: 0x0b7285, price: 1000, trait: 'grip' },
];

export const TRAITS = {
  balanced: { ar: 'متوازن', en: 'Balanced', speed: 0.4, grip: 0.4, turbo: 0.4 },
  speed: { ar: 'سريع', en: 'Speedy', speed: 1.0, grip: 0.0, turbo: 0.2 },
  grip: { ar: 'ثابت', en: 'Steady', speed: 0.0, grip: 1.0, turbo: 0.2 },
  turbo: { ar: 'توربو', en: 'Turbo', speed: 0.2, grip: 0.2, turbo: 1.0 },
};

// Driving personalities of the rivals. Rivals use these for their AI; the player keeps full manual control and
// only takes the bumper "mass" of the racer they picked (a heavier animal nudges lighter ones a bit more).
// mass: heavier cars shove lighter ones in a bump. careful keeps away from others, bold takes tight lines,
// bumper steers into cars that are close (a soft, friendly nudge), mistake: how often a rival wobbles like a human.
export const PERSONALITIES = {
  raccoon: { mass: 1.0, careful: 0.3, bold: 0.3, bumper: 0.0, mistake: 0.0 },
  bunny: { mass: 0.9, careful: 1.0, bold: 0.0, bumper: 0.0, mistake: 0.5 },
  cat: { mass: 0.95, careful: 0.2, bold: 1.0, bumper: 0.2, mistake: 0.8 },
  bear: { mass: 1.25, careful: 0.1, bold: 0.3, bumper: 1.0, mistake: 0.6 },
  fox: { mass: 1.0, careful: 0.1, bold: 0.8, bumper: 0.4, mistake: 0.7 },
  panda: { mass: 1.15, careful: 0.8, bold: 0.1, bumper: 0.2, mistake: 0.4 },
  lion: { mass: 1.1, careful: 0.1, bold: 0.9, bumper: 0.3, mistake: 0.5 },
  elephant: { mass: 1.3, careful: 0.2, bold: 0.2, bumper: 1.0, mistake: 0.5 },
  giraffe: { mass: 1.05, careful: 0.9, bold: 0.1, bumper: 0.1, mistake: 0.6 },
  penguin: { mass: 0.85, careful: 0.4, bold: 0.5, bumper: 0.2, mistake: 0.8 },
  monkey: { mass: 0.9, careful: 0.2, bold: 0.9, bumper: 0.5, mistake: 1.0 },
  turtle: { mass: 1.2, careful: 1.0, bold: 0.0, bumper: 0.0, mistake: 0.3 },
};

const HORN_PITCH = [0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 0.85, 0.95, 1.05, 1.15, 0.75, 1.25];
/** ROUND 6: each rival has its own horn pitch (a multiplier on the shared honk) so children can tell them apart. */
export function rivalHornNote(id) {
  const i = RACERS.findIndex((r) => r.id === id);
  return HORN_PITCH[i] ?? 1;
}
export const UPGRADES = [
  { id: 'engine', ar: 'المحرك', en: 'Engine', icon: '⚙️' },
  { id: 'grip', ar: 'الثبات', en: 'Grip', icon: '🛞' },
  { id: 'turbo', ar: 'التوربو', en: 'Turbo', icon: '🚀' },
];
export const MAX_LEVEL = 5;
/** Ticket cost of the next level (level is the current one, 0..4). */
export const upgradeCost = (level) => 40 + level * 20;

// Car customisation shop (A.2/x5, ROUND 2 item 2): cosmetics are unlocked with funfair tickets ONLY (earned by finishing races or
// playing) — never real money, never a timer, never lost. Purely cosmetic; nothing here changes the driving.
export const PAINTS = [
  { id: 'default', ar: 'زي الأصل', en: 'Original', color: null, price: 0 },
  { id: 'red', ar: 'أحمر', en: 'Red', color: 0xff4d4d, price: 60 },
  { id: 'blue', ar: 'أزرق', en: 'Blue', color: 0x4dabf7, price: 60 },
  { id: 'green', ar: 'أخضر', en: 'Green', color: 0x51cf66, price: 60 },
  { id: 'gold', ar: 'دهبي', en: 'Gold', color: 0xffd43b, price: 120 },
  { id: 'purple', ar: 'بنفسجي', en: 'Purple', color: 0xb197fc, price: 120 },
  { id: 'orange', ar: 'برتقالي', en: 'Orange', color: 0xff922b, price: 60 },
  { id: 'teal', ar: 'تركوازي', en: 'Teal', color: 0x22b8cf, price: 90 },
  { id: 'pink', ar: 'وردي', en: 'Pink', color: 0xff8cc6, price: 90 },
  { id: 'mint', ar: 'نعناعي', en: 'Mint', color: 0x63e6be, price: 70 },
  { id: 'coral', ar: 'مرجاني', en: 'Coral', color: 0xff8787, price: 70 },
  { id: 'lavender', ar: 'بنفسجي فاتح', en: 'Lavender', color: 0xb8a8ff, price: 90 },
];
export const HATS = [
  { id: 'none', ar: 'من غير', en: 'None', emoji: '🚫', price: 0 },
  { id: 'party', ar: 'قبعة حفلة', en: 'Party hat', emoji: '🎉', price: 60 },
  { id: 'crown', ar: 'تاج', en: 'Crown', emoji: '👑', price: 150 },
  { id: 'cap', ar: 'كاسكيت', en: 'Cap', emoji: '🧢', price: 90 },
  { id: 'flower', ar: 'زهرة', en: 'Flower', emoji: '🌸', price: 90 },
  { id: 'bow', ar: 'فيونكة', en: 'Bow', emoji: '🎀', price: 110 },
  { id: 'cowboy', ar: 'قبعة كاوبوي', en: 'Cowboy hat', emoji: '🤠', price: 100 },
  { id: 'tiara', ar: 'تاج صغير', en: 'Tiara', emoji: '👑', price: 120 },
];
export const TRAILS = [
  { id: 'none', ar: 'من غير', en: 'None', color: null, style: 'none', price: 0 },
  { id: 'pink', ar: 'وردي', en: 'Pink', color: 0xff8cc6, style: 'glow', price: 50 },
  { id: 'blue', ar: 'أزرق', en: 'Blue', color: 0x4dabf7, style: 'glow', price: 50 },
  { id: 'gold', ar: 'دهبي', en: 'Gold', color: 0xffe066, style: 'glow', price: 90 },
  { id: 'stars', ar: 'نجوم', en: 'Stars', color: 0xffe066, style: 'stars', price: 120 },
  { id: 'bubbles', ar: 'فقاقيع', en: 'Bubbles', color: 0x74c0fc, style: 'bubbles', price: 120 },
  { id: 'hearts', ar: 'قلوب', en: 'Hearts', color: 0xff6b6b, style: 'hearts', price: 120 },
];
export const HORNS = [
  { id: 'classic', ar: 'كلاكس عادي', en: 'Classic', note: 300, price: 0 },
  { id: 'high', ar: 'كلاكس عالي', en: 'High', note: 520, price: 40 },
  { id: 'low', ar: 'كلاكس غليظ', en: 'Low', note: 180, price: 40 },
  { id: 'chime', ar: 'جرس', en: 'Chime', note: 660, price: 120 },
];
export const HEADLIGHTS = [
  { id: 'round', ar: 'مدور', en: 'Round', emoji: '⭕', price: 0 },
  { id: 'star', ar: 'نجمة', en: 'Star', emoji: '⭐', price: 80 },
  { id: 'square', ar: 'مربع', en: 'Square', emoji: '🔲', price: 80 },
];
// ROUND 5: simple roof/body decals drawn on the car (A.2 decal patterns). Bought with tickets only, cosmetic.
export const DECALS = [
  { id: 'none', ar: 'من غير', en: 'None', price: 0 },
  { id: 'stripes', ar: 'خطوط', en: 'Stripes', price: 40 },
  { id: 'dots', ar: 'نقط', en: 'Dots', price: 40 },
  { id: 'star', ar: 'نجمة', en: 'Star', price: 70 },
  { id: 'checker', ar: 'مربعات', en: 'Checker', price: 60 },
  { id: 'zigzag', ar: 'متعرّج', en: 'Zigzag', price: 60 },
  { id: 'heart', ar: 'قلب', en: 'Heart', price: 70 },
  { id: 'diamond', ar: 'معيّن', en: 'Diamond', price: 60 },
  { id: 'waves', ar: 'موج', en: 'Waves', price: 60 },
  { id: 'sunburst', ar: 'شمس', en: 'Sunburst', price: 80 },
  { id: 'paw', ar: 'كفّ', en: 'Paw', price: 70 },
  { id: 'rainbow', ar: 'قوس قزح', en: 'Rainbow', price: 90 },
  { id: 'lightning', ar: 'برق', en: 'Lightning', price: 80 },
];
export function cosmeticList(cat) {
  return cat === 'paint' ? PAINTS : cat === 'hat' ? HATS : cat === 'trail' ? TRAILS : cat === 'horn' ? HORNS : cat === 'decal' ? DECALS : HEADLIGHTS;
}
export function defaultLook() {
  return { paint: 'default', hat: 'none', trail: 'none', horn: 'classic', headlight: 'round', decal: 'none' };
}
export function defaultCosmetics() {
  return { paint: ['default'], hat: ['none'], trail: ['none'], horn: ['classic'], headlight: ['round'], decal: ['none'] };
}
/** Buy a cosmetic with funfair tickets. Returns true if it was newly unlocked. Never spends real money; never removes tickets you cannot afford. */
export function buyCosmetic(save, cat, id) {
  const item = cosmeticList(cat).find((x) => x.id === id);
  if (!item) return false;
  if (!save.cosmetics) save.cosmetics = defaultCosmetics();
  const own = save.cosmetics[cat] || (save.cosmetics[cat] = []);
  if (own.includes(id)) return false;
  const price = item.price || 0;
  if ((save.tickets || 0) < price) return false;
  save.tickets -= price;
  own.push(id);
  return true;
}

/** Tickets won at the finish by place (1st..6th). Every finish wins something. */
export const PLACE_TICKETS = [50, 40, 32, 26, 20, 15];
/** Stars by place: 3 for the winner, 2 for the podium, 1 for every other finish. */
export const placeStars = (place) => (place === 1 ? 3 : place <= 3 ? 2 : 1);

/** Cup points by finishing place (1st..6th). A whole cup is scored on these; nothing is lost for a low place. */
export const CUP_POINTS = [5, 4, 3, 2, 1, 0];

export const LAPS = 2;

export function emptySave() {
  return {
    v: 1, tickets: 0, upgrades: { engine: 0, grip: 0, turbo: 0 }, owned: ['raccoon'], selected: 'raccoon', unlocked: 1, best: {},
    cameraView: 'chase', difficulty: 'normal', tutorialDone: false, stickers: [], ghost: {}, cupBest: {}, trialBest: {}, bigText: false,
    steerAssist: 'full', volume: 'normal', voiceOn: true, secrets: [], goldens: [],
    autoSteer: null, bigButtons: false, leftHanded: false, moments: [],
    look: defaultLook(),
    cosmetics: defaultCosmetics(),
  };
}

// Stickers are little "fun firsts" — silly Arabic captions, one per first, never taken away. Not stars.
export const STICKERS = [
  { id: 'first_finish', ar: 'أول سباق!', en: 'First race', emoji: '🏁' },
  { id: 'first_lap', ar: 'لفة كاملة!', en: 'First lap', emoji: '⏱️' },
  { id: 'first_bump', ar: 'بووم!', en: 'First bump', emoji: '💥' },
  { id: 'first_podium', ar: 'على المنصة!', en: 'On the podium', emoji: '🥉' },
  { id: 'first_win', ar: 'إنت الأول!', en: 'First win', emoji: '🏆' },
  { id: 'first_party', ar: 'حفلة البومب!', en: 'Bumper party', emoji: '🎉' },
  { id: 'first_trial', ar: 'سباق الوقت!', en: 'Time trial', emoji: '⏰' },
  { id: 'first_cup', ar: 'كأس الملاهي!', en: 'Funfair cup', emoji: '🏅' },
  { id: 'first_secret', ar: 'لقيت السرّ!', en: 'Found a secret', emoji: '🔮' },
  { id: 'first_golden', ar: 'تذكرة دهبية!', en: 'Golden ticket', emoji: '🎫' },
  { id: 'first_magnet', ar: 'مغناطيس سحري!', en: 'Magic magnet', emoji: '🧲' },
  { id: 'first_cheer', ar: 'الجمهور بيشجّعني!', en: 'The crowd cheers', emoji: '📣' },
];
export function awardSticker(save, id) {
  if (!STICKERS.some((x) => x.id === id)) return false;
  if (!Array.isArray(save.stickers)) save.stickers = [];
  if (save.stickers.includes(id)) return false;
  save.stickers.push(id);
  return true;
}

/** Map the parent difficulty setting (easy / normal / challenge) to the race flags. Normal keeps the age-based easy rule. */
export function difficultyFlags(save, ageEasy) {
  const d = (save && save.difficulty) || 'normal';
  return {
    easy: d === 'easy' ? true : d === 'challenge' ? false : !!ageEasy,
    rivalBoost: d === 'challenge' ? 0.8 : 0,
  };
}

/** Accepts whatever the host stored (maybe nothing, maybe damaged) and returns a valid save. */
export function normalizeSave(raw) {
  const s = emptySave();
  if (!raw || typeof raw !== 'object') return s;
  const n = (v, lo, hi, d) => (Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.floor(v))) : d);
  s.tickets = n(raw.tickets, 0, 999999, 0);
  if (raw.upgrades && typeof raw.upgrades === 'object') {
    for (const u of UPGRADES) s.upgrades[u.id] = n(raw.upgrades[u.id], 0, MAX_LEVEL, 0);
  }
  if (Array.isArray(raw.owned)) {
    const ids = new Set(RACERS.map((r) => r.id));
    s.owned = [...new Set(['raccoon', ...raw.owned.filter((id) => ids.has(id))])];
  }
  if (typeof raw.selected === 'string' && s.owned.includes(raw.selected)) s.selected = raw.selected;
  s.unlocked = n(raw.unlocked, 1, TRACK_COUNT, 1);
  if (raw.muted === true) s.muted = true;
  // Parent preferences (optional, old saves simply keep the defaults): camera view and a forced reduce-motion.
  if (raw.cameraView === 'high') s.cameraView = 'high';
  if (raw.reduceMotion === true) s.reduceMotion = true;
  if (raw.bigText === true) s.bigText = true;
  if (raw.steerAssist === 'light' || raw.steerAssist === 'full') s.steerAssist = raw.steerAssist;
  if (raw.volume === 'quiet' || raw.volume === 'normal' || raw.volume === 'loud') s.volume = raw.volume;
  if (raw.voiceOn === false) s.voiceOn = false; // ROUND 5: parent can silence spoken lines without muting all sound
  // Secret finds per track (device-local record of hidden mascots / golden tickets). Optional.
  if (Array.isArray(raw.secrets)) s.secrets = [...new Set(raw.secrets.filter((x) => typeof x === 'string'))].slice(0, 64);
  if (Array.isArray(raw.goldens)) s.goldens = [...new Set(raw.goldens.filter((x) => typeof x === 'string'))].slice(0, 64);
  // Controls (extra #10): auto-steer can be explicitly on/off; big buttons and left-handed layout are simple flags.
  if (typeof raw.autoSteer === 'boolean') s.autoSteer = raw.autoSteer;
  if (raw.bigButtons === true) s.bigButtons = true;
  if (raw.leftHanded === true) s.leftHanded = true;
  // "Moments" album (extra #7): small device-only records of a trick / funny bump / find. No image capture, no upload.
  if (Array.isArray(raw.moments)) {
    s.moments = raw.moments
      .filter((m) => m && typeof m.kind === 'string' && typeof m.track === 'string')
      .map((m) => ({ kind: m.kind, track: m.track, at: Number.isFinite(m.at) ? m.at : 0 }))
      .slice(0, 40);
  }
  // Car customisation shop (A.2/x5, round 2): validate ownership (unlocked with tickets) and the selected look; old/damaged data is safe.
  const cos = raw.cosmetics && typeof raw.cosmetics === 'object' ? raw.cosmetics : {};
  s.cosmetics = defaultCosmetics();
  for (const cat of ['paint', 'hat', 'trail', 'horn', 'headlight', 'decal']) {
    const known = new Set(cosmeticList(cat).map((x) => x.id));
    const arr = Array.isArray(cos[cat]) ? cos[cat].filter((id) => known.has(id)) : [];
    s.cosmetics[cat] = [...new Set([...s.cosmetics[cat], ...arr])];
  }
  const lk = raw.look && typeof raw.look === 'object' ? raw.look : {};
  const pickOwned = (cat, want, fb) => (cosmeticList(cat).some((x) => x.id === want) && s.cosmetics[cat].includes(want) ? want : fb);
  s.look = {
    paint: pickOwned('paint', lk.paint, 'default'),
    hat: pickOwned('hat', lk.hat, 'none'),
    trail: pickOwned('trail', lk.trail, 'none'),
    horn: pickOwned('horn', lk.horn, 'classic'),
    headlight: pickOwned('headlight', lk.headlight, 'round'),
    decal: pickOwned('decal', lk.decal, 'none'),
  };
  // Phase 4: difficulty, tutorial flag, stickers, recorded ghosts and cup bests — all optional, old saves keep defaults.
  if (raw.difficulty === 'easy' || raw.difficulty === 'normal' || raw.difficulty === 'challenge') s.difficulty = raw.difficulty;
  if (raw.tutorialDone === true) s.tutorialDone = true;
  if (Array.isArray(raw.stickers)) {
    const known = new Set(STICKERS.map((x) => x.id));
    s.stickers = [...new Set(raw.stickers.filter((x) => typeof x === 'string' && known.has(x)))].slice(0, STICKERS.length);
  }
  if (raw.ghost && typeof raw.ghost === 'object') {
    for (const [k, v] of Object.entries(raw.ghost)) {
      if (Array.isArray(v)) s.ghost[k] = v.filter((q) => q && Number.isFinite(q.s) && Number.isFinite(q.x)).slice(0, 6000);
    }
  }
  if (raw.cupBest && typeof raw.cupBest === 'object') {
    for (const [k, v] of Object.entries(raw.cupBest)) if (Number.isFinite(v)) s.cupBest[k] = Math.max(0, Math.floor(v));
  }
  if (raw.trialBest && typeof raw.trialBest === 'object') {
    for (const [k, v] of Object.entries(raw.trialBest)) if (Number.isFinite(v) && v > 0) s.trialBest[k] = Math.min(9999, v);
  }
  if (raw.best && typeof raw.best === 'object') {
    for (const [k, v] of Object.entries(raw.best)) if (Number.isFinite(v)) s.best[k] = n(v, 1, 6, 6);
  }
  return s;
}

/** Applies a finished race to the save. Returns what changed, for the results screen. */
export function applyResult(save, trackIndex, place, collected, easy) {
  const won = PLACE_TICKETS[place - 1] + collected;
  save.tickets += won;
  const id = TRACKS[trackIndex].id;
  save.best[id] = Math.min(save.best[id] ?? 6, place);
  let unlockedNext = false;
  // The next track opens with a podium finish; in easy mode (the youngest) any finish opens it.
  if ((place <= 3 || easy) && trackIndex + 1 < TRACK_COUNT && save.unlocked < trackIndex + 2) {
    save.unlocked = trackIndex + 2;
    unlockedNext = true;
  }
  return { won, stars: placeStars(place), unlockedNext };
}

export function buyUpgrade(save, id) {
  const lvl = save.upgrades[id];
  if (lvl >= MAX_LEVEL) return false;
  const cost = upgradeCost(lvl);
  if (save.tickets < cost) return false;
  save.tickets -= cost;
  save.upgrades[id] = lvl + 1;
  return true;
}

export function buyRacer(save, id) {
  const r = RACERS.find((x) => x.id === id);
  if (!r || save.owned.includes(id)) return false;
  if (save.tickets < r.price) return false;
  save.tickets -= r.price;
  save.owned.push(id);
  save.selected = id;
  return true;
}

// ---- Tracks --------------------------------------------------------------------------------------------------
// A track is a closed loop of control points (x, z in metres, y = height). Optional per point:
//   up: [x,y,z]  the road's up direction (loops lean the road around a circle)
// Features are placed by fraction of the lap (0..1): items, ticket lines, ramps, hazards, tunnels.

function loopPoints(start, dir, radius, shift) {
  // A vertical loop that starts at `start` heading `dir` (unit x,z) and drifts sideways by `shift` so the exit
  // passes beside the entry. Returns control points with the road's up pointing to the loop's centre.
  const pts = [];
  const side = [-dir[1], dir[0]];
  const steps = 10;
  for (let i = 1; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const f = Math.sin(a) * radius;
    const y = radius - Math.cos(a) * radius;
    const sd = (i / steps) * shift;
    const x = start[0] + dir[0] * f + side[0] * sd;
    const z = start[1] + dir[1] * f + side[1] * sd;
    const cx = start[0] + side[0] * sd;
    const cz = start[1] + side[1] * sd;
    // up points from the road to the loop centre (cx, radius, cz) along the loop plane
    const ux = cx - x;
    const uy = radius - y;
    const uz = cz - z;
    const l = Math.hypot(ux, uy, uz) || 1;
    pts.push({ p: [x, y, z], up: [ux / l, uy / l, uz / l] });
  }
  return pts;
}

export const TRACKS = [
  {
    id: 'pier',
    ar: 'ملاهي النيل',
    en: 'Nile Funfair',
    width: 13,
    difficulty: 0,
    points: [
      { p: [0, 0, 0] }, { p: [0, 0, 60] }, { p: [6, 0, 110] }, { p: [30, 2, 150] }, { p: [75, 3, 165] },
      { p: [120, 2, 150] }, { p: [140, 0, 110] }, { p: [135, 0, 70] }, { p: [110, 0, 40] }, { p: [118, 1, 0] },
      { p: [130, 2, -40] }, { p: [115, 1, -80] }, { p: [75, 0, -100] }, { p: [35, 0, -90] }, { p: [8, 0, -55] },
    ],
    items: [0.12, 0.42, 0.7],
    tickets: [[0.06, 0], [0.22, -0.5], [0.35, 0.45], [0.55, -0.4], [0.8, 0.4], [0.9, 0]],
    ramps: [0.52],
    hazards: [{ type: 'teacups', at: 0.3 }, { type: 'teacups', at: 0.76 }],
    tunnels: [],
    cheers: [0.2, 0.62],
    arches: [0.62],
  },
  {
    id: 'lanterns',
    ar: 'ملاهي الإسكندرية',
    en: 'Alexandria Pier',
    width: 12,
    difficulty: 1,
    points: [
      { p: [0, 0, 0] }, { p: [0, 0, 70] }, { p: [-20, 2, 120] }, { p: [-60, 5, 135] }, { p: [-95, 6, 110] },
      { p: [-100, 4, 70] }, { p: [-70, 2, 45] }, { p: [-55, 0, 10] }, { p: [-75, 0, -30] }, { p: [-110, 2, -55] },
      { p: [-100, 4, -100] }, { p: [-60, 3, -120] }, { p: [-20, 1, -100] }, { p: [-5, 0, -50] },
    ],
    items: [0.1, 0.36, 0.62, 0.85],
    tickets: [[0.05, 0], [0.18, 0.5], [0.3, -0.5], [0.47, 0], [0.58, 0.45], [0.74, -0.45], [0.92, 0.3]],
    ramps: [0.44, 0.9],
    hazards: [{ type: 'hammer', at: 0.25 }, { type: 'hammer', at: 0.68 }, { type: 'teacups', at: 0.8 }],
    tunnels: [[0.5, 0.6]],
    puddles: [[0.5, 0.58]],
    arches: [0.15],
  },
  {
    id: 'stars',
    ar: 'ليلة العيد',
    en: 'Eid Night',
    width: 12,
    difficulty: 2,
    points: [
      { p: [0, 0, 0] }, { p: [0, 0, 50] },
      ...loopPoints([0, 75], [0, 1], 16, 14),
      // the loop drifts to the left (-x), so the rest of the lap continues on that side
      { p: [-14, 0, 100] }, { p: [-20, 0, 140] }, { p: [-50, 4, 175] }, { p: [-95, 8, 170] }, { p: [-120, 8, 130] },
      { p: [-110, 5, 90] }, { p: [-130, 2, 50] }, { p: [-150, 0, 0] }, { p: [-130, 2, -50] }, { p: [-85, 4, -70] },
      { p: [-45, 2, -60] }, { p: [-10, 0, -40] },
    ],
    items: [0.08, 0.34, 0.58, 0.82],
    tickets: [[0.04, 0], [0.12, 0], [0.28, 0.5], [0.42, -0.4], [0.52, 0.4], [0.66, -0.5], [0.76, 0], [0.92, 0.45]],
    ramps: [0.48, 0.72],
    hazards: [{ type: 'boat', at: 0.31 }, { type: 'hammer', at: 0.55 }, { type: 'boat', at: 0.8 }, { type: 'teacups', at: 0.64 }],
    tunnels: [[0.36, 0.44], [0.86, 0.95]],
    cheers: [0.3, 0.8],
    arches: [0.25],
  },
];

// 2026-11-21: three more tracks, each one an existing track MIRRORED left-to-right with extra hazards (a new feel for the same family of places).
function mirrorTrack(src, id, ar, en, difficulty, extraHazards) {
  const flip = (v) => [-v[0], v[1], v[2]];
  return {
    ...src, id, ar, en, difficulty,
    points: src.points.map((q) => { const o = { ...q, p: flip(q.p) }; if (q.up) o.up = flip(q.up); return o; }),
    tickets: src.tickets.map(([a, b]) => [a, -b]),
    hazards: [...src.hazards, ...extraHazards],
  };
}
TRACKS.push(
  mirrorTrack(TRACKS[0], 'pier2', 'ملاهي باريس', 'Paris Fair', 1, [{ type: 'hammer', at: 0.18 }]),
  mirrorTrack(TRACKS[1], 'lanterns2', 'ملاهي السندباد', 'Sinbad Fair', 2, [{ type: 'teacups', at: 0.4 }]),
  mirrorTrack(TRACKS[2], 'stars2', 'ملاهي الثلج', 'Snow Fair', 3, [{ type: 'hammer', at: 0.18 }]),
);

// Certification Sweep A: tracks 4-6 began as exact left-right mirrors of tracks 1-3 — a child who
// learned one already knew the other, and the layout read as the same track. They are now authored
// variants: several corners moved by metres (point COUNTS unchanged, so the pinned identities and
// save behaviour hold), and their ramps/tunnels/arches/items/hazard placements re-authored so each
// drives differently from its source. Hazard counts are unchanged; hazard spots/types moved.
function varyTrack(t, moved, feats) {
  for (const [i, x, z] of moved) { t.points[i].p[0] = x; t.points[i].p[2] = z; }
  Object.assign(t, feats);
  return t;
}
varyTrack(TRACKS[3], // pier2 «Paris Fair»: wider north bend, tighter south return, a tunnel the pier never had
  [[3, -44, 158], [7, -122, 58], [11, -128, -66], [13, -24, -102]],
  {
    items: [0.18, 0.5, 0.82],
    ramps: [0.3, 0.78],
    hazards: [{ type: 'teacups', at: 0.22 }, { type: 'hammer', at: 0.55 }, { type: 'teacups', at: 0.84 }],
    tunnels: [[0.6, 0.68]],
    arches: [0.4],
  });
varyTrack(TRACKS[4], // lanterns2 «Sinbad Fair»: swung-out east loop (mirrored side), tunnel moved to the opening straight
  [[2, 34, 128], [5, 112, 62], [8, 88, -44], [11, 48, -128]],
  {
    items: [0.14, 0.44, 0.7, 0.9],
    ramps: [0.2, 0.66],
    hazards: [{ type: 'teacups', at: 0.18 }, { type: 'hammer', at: 0.47 }, { type: 'boat', at: 0.7 }, { type: 'teacups', at: 0.88 }],
    tunnels: [[0.14, 0.22]],
    arches: [0.5],
  });
varyTrack(TRACKS[5], // stars2 «Snow Fair»: only post-loop points move (indices 0-10 are the loop itself)
  [[12, 34, 152], [15, 132, 118], [18, 138, -28], [21, 58, -44]],
  {
    items: [0.14, 0.4, 0.66, 0.88],
    ramps: [0.6],
    hazards: [{ type: 'hammer', at: 0.18 }, { type: 'teacups', at: 0.38 }, { type: 'hammer', at: 0.55 }, { type: 'boat', at: 0.72 }, { type: 'teacups', at: 0.9 }],
    tunnels: [[0.55, 0.63]],
    arches: [0.45, 0.8],
  });

// Phase 2F: three NEW authored tracks (not mirrors), appended so existing ids/order never change.
// Each has its own layout identity: a pinched two-lobe "figure-eight" for the moulid crowds, a long
// riverside loop for Luxor, and a wide flowing beach loop for Matrouh. Only the hazard types the
// engine already supports (teacups / hammer / boat) are used.
TRACKS.push(
  {
    id: 'moulid',
    ar: 'ملاهي مولد القاهرة',
    en: 'Cairo Moulid Fair',
    width: 12,
    difficulty: 2,
    // Two lobes joined at a narrow waist near the start: the road pinches in, loops the east crowd
    // lobe, squeezes back through the waist and loops the west lobe — a figure-eight feel with no
    // self-crossing, so track space stays unambiguous.
    points: [
      { p: [0, 0, 0] }, { p: [10, 0, 35] }, { p: [35, 1, 70] }, { p: [70, 2, 85] }, { p: [100, 2, 70] },
      { p: [110, 1, 40] }, { p: [95, 0, 10] }, { p: [65, 0, -2] }, { p: [35, 0, 8] }, { p: [10, 0, 16] },
      { p: [-8, 0, -8] }, { p: [-30, 0, -32] }, { p: [-58, 1, -60] }, { p: [-88, 2, -72] }, { p: [-108, 1, -48] },
      { p: [-106, 0, -14] }, { p: [-82, 0, 6] }, { p: [-48, 0, 10] }, { p: [-22, 0, 4] },
    ],
    items: [0.08, 0.3, 0.52, 0.74, 0.9],
    tickets: [[0.05, 0], [0.16, 0.45], [0.28, -0.45], [0.42, 0], [0.58, -0.4], [0.7, 0.45], [0.84, 0], [0.95, -0.35]],
    ramps: [0.46, 0.86],
    hazards: [{ type: 'teacups', at: 0.18 }, { type: 'hammer', at: 0.4 }, { type: 'boat', at: 0.68 }, { type: 'teacups', at: 0.82 }],
    tunnels: [[0.54, 0.62]],
    cheers: [0.15, 0.5, 0.85],
    arches: [0.25, 0.75],
  },
  {
    id: 'luxor',
    ar: 'ملاهي الأقصر',
    en: 'Luxor Fair',
    width: 13,
    difficulty: 3,
    // A long riverside loop: two long straights along the Nile joined by sweeping temple-end curves,
    // with a gentle climb over the middle of the lap.
    points: [
      { p: [0, 0, 0] }, { p: [0, 0, 80] }, { p: [5, 1, 150] }, { p: [20, 2, 210] }, { p: [45, 3, 245] },
      { p: [80, 3, 250] }, { p: [105, 2, 225] }, { p: [115, 1, 170] }, { p: [105, 0, 110] }, { p: [110, 0, 50] },
      { p: [125, 1, -10] }, { p: [110, 2, -60] }, { p: [70, 2, -85] }, { p: [30, 1, -80] }, { p: [5, 0, -45] },
    ],
    items: [0.07, 0.28, 0.5, 0.71, 0.9],
    tickets: [[0.04, 0], [0.14, -0.45], [0.24, 0.4], [0.38, 0], [0.55, -0.45], [0.66, 0.45], [0.8, 0], [0.93, -0.4]],
    ramps: [0.33, 0.66, 0.92],
    hazards: [{ type: 'hammer', at: 0.15 }, { type: 'boat', at: 0.42 }, { type: 'teacups', at: 0.58 }, { type: 'hammer', at: 0.78 }, { type: 'boat', at: 0.95 }],
    tunnels: [[0.2, 0.29], [0.82, 0.9]],
    arches: [0.12, 0.6],
  },
  {
    id: 'matrouh',
    ar: 'ملاهي شاطئ مطروح',
    en: 'Matrouh Beach Fair',
    width: 14,
    difficulty: 4,
    // The widest, most flowing loop: big sweepers around the bay, gentle heights, long sight-lines —
    // the fastest-feeling track, kept kind by its width.
    points: [
      { p: [0, 0, 0] }, { p: [-10, 0, 70] }, { p: [-35, 1, 130] }, { p: [-80, 2, 165] }, { p: [-130, 2, 160] },
      { p: [-165, 1, 115] }, { p: [-160, 0, 60] }, { p: [-120, 0, 25] }, { p: [-70, 1, -5] }, { p: [-40, 2, -50] },
      { p: [-30, 2, -105] }, { p: [-5, 1, -150] }, { p: [40, 0, -165] }, { p: [85, 0, -140] }, { p: [105, 1, -90] },
      { p: [95, 1, -40] }, { p: [55, 0, -15] }, { p: [20, 0, 5] },
    ],
    items: [0.06, 0.24, 0.44, 0.63, 0.82, 0.94],
    tickets: [[0.03, 0], [0.12, 0.45], [0.22, -0.4], [0.36, 0], [0.5, 0.45], [0.68, -0.45], [0.78, 0], [0.9, 0.4]],
    ramps: [0.3, 0.55, 0.8],
    hazards: [{ type: 'boat', at: 0.14 }, { type: 'hammer', at: 0.38 }, { type: 'teacups', at: 0.56 }, { type: 'boat', at: 0.74 }, { type: 'hammer', at: 0.9 }],
    tunnels: [[0.6, 0.68]],
    puddles: [[0.18, 0.26], [0.68, 0.76]],
    arches: [0.2, 0.66],
  },
);
// ROUND 2 item 3: a 10th authored track — «ملاهي الواحة» (Oasis Fair): flowing desert loop with a palm-lined oasis puddle, a
// sunset-arch landmark and gentle heights. Appended last so existing ids/order (and the unlock chain) never change.
TRACKS.push({
  id: 'oasis',
  ar: 'ملاهي الواحة',
  en: 'Oasis Fair',
  width: 13,
  difficulty: 3,
  points: [
    { p: [0, 0, 0] }, { p: [0, 0, 70] }, { p: [10, 1, 130] }, { p: [40, 2, 175] }, { p: [85, 3, 185] },
    { p: [125, 2, 160] }, { p: [150, 0, 120] }, { p: [150, 0, 65] }, { p: [128, 1, 25] }, { p: [140, 2, -20] },
    { p: [122, 2, -68] }, { p: [86, 1, -95] }, { p: [45, 1, -92] }, { p: [14, 0, -62] }, { p: [0, 0, -28] },
  ],
  items: [0.1, 0.35, 0.6, 0.85],
  tickets: [[0.05, 0], [0.16, 0.45], [0.27, -0.45], [0.4, 0], [0.55, -0.45], [0.68, 0.45], [0.8, 0], [0.93, -0.4]],
  ramps: [0.4, 0.78],
  hazards: [{ type: 'teacups', at: 0.2 }, { type: 'hammer', at: 0.47 }, { type: 'boat', at: 0.66 }, { type: 'teacups', at: 0.88 }],
  tunnels: [[0.5, 0.58]],
  puddles: [[0.3, 0.37]],
  cheers: [0.25, 0.7],
  arches: [0.15, 0.65],
});
// ROUND 6 item 2: four new tracks (total 14), each an authored oval with its own theme, weather (in world.js),
// landmark, tune (in audio.js), ambience (in audio.js) and story/secret/spring/rainbow/shortcut/fun entries below.
function ovalPoints(rx, rz, n, h) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    pts.push({ p: [Math.cos(a) * rx, (h || 0) * (0.5 + 0.5 * Math.sin(a * 2)), Math.sin(a) * rz] });
  }
  return pts;
}
TRACKS.push(
  {
    id: 'nilebridge', ar: 'كوبري النيل', en: 'Nile Bridge Fair', width: 13, difficulty: 2,
    points: ovalPoints(160, 120, 16, 3),
    items: [0.1, 0.4, 0.7], tickets: [[0.06, 0], [0.2, 0.45], [0.34, -0.45], [0.55, 0.4], [0.75, -0.4], [0.9, 0]],
    ramps: [0.5], hazards: [{ type: 'teacups', at: 0.3 }, { type: 'hammer', at: 0.75 }], tunnels: [],
    puddles: [[0.15, 0.22], [0.6, 0.68]], cheers: [0.25, 0.65], arches: [0.4],
  },
  {
    id: 'carousel', ar: 'نفق الكاروسيل', en: 'Carousel Tunnel Fair', width: 12, difficulty: 2,
    points: ovalPoints(100, 85, 16, 2),
    items: [0.12, 0.5], tickets: [[0.06, 0], [0.22, -0.4], [0.4, 0.45], [0.58, -0.45], [0.74, 0.4], [0.9, 0]],
    ramps: [0.35, 0.8], hazards: [{ type: 'teacups', at: 0.25 }, { type: 'boat', at: 0.6 }], tunnels: [[0.45, 0.56]],
    arches: [0.2],
  },
  {
    id: 'pyramids', ar: 'طريق الأهرامات', en: 'Pyramid Trail', width: 13, difficulty: 3,
    points: ovalPoints(145, 100, 16, 4),
    items: [0.1, 0.45, 0.8], tickets: [[0.05, 0], [0.18, 0.45], [0.3, -0.45], [0.5, 0], [0.68, 0.4], [0.86, -0.4]],
    ramps: [0.4, 0.75], hazards: [{ type: 'hammer', at: 0.3 }, { type: 'teacups', at: 0.7 }], tunnels: [],
    puddles: [[0.55, 0.62]], cheers: [0.35, 0.8], arches: [0.25],
  },
  {
    id: 'alley', ar: 'زنقة الفوانيس', en: 'Lantern Alley', width: 10, difficulty: 3,
    points: ovalPoints(85, 70, 16, 1),
    items: [0.15, 0.6], tickets: [[0.08, 0], [0.24, 0.4], [0.42, -0.4], [0.6, 0.4], [0.78, -0.4], [0.92, 0]],
    ramps: [0.5], hazards: [{ type: 'teacups', at: 0.28 }, { type: 'boat', at: 0.72 }], tunnels: [[0.4, 0.5]],
    arches: [0.15, 0.65],
  },
);
export const TRACK_COUNT = TRACKS.length;

// A tiny, gentle funfair story per track (extra backlog #1). Shown as a picture bubble before a single race; a soft goal, no
// pressure, and stars still only come from finishing. Text is Arabic-first with an English fallback.
export const TRACK_STORIES = {
  pier: { emoji: '🎈', ar: 'بالونة طارت فوق الملاهي! نساعد نوصلها لصاحبها؟', en: 'A balloon floated away over the fair! Shall we help it back?' },
  lanterns: { emoji: '🦁', ar: 'الأسد الصغير نايم في الملاهي... نصحّيه بصوت الكلاكس؟', en: 'The little lion is asleep at the fair... shall we wake him with a honk?' },
  stars: { emoji: '🎉', ar: 'في عرض للملاهي الليلة! نلحق العرض ونجري معاه؟', en: "There's a parade tonight! Shall we join it?" },
  pier2: { emoji: '🎩', ar: 'القط مِشمِش ضيّع قبعته! ندوّر عليها في اللفة؟', en: 'Mishmish the cat lost his hat! Shall we look for it?' },
  lanterns2: { emoji: '⛵', ar: 'المركب الصغير عايز يوصل للمرسى! نساعده؟', en: 'The little boat wants to reach the harbour! Shall we help?' },
  stars2: { emoji: '⛄', ar: 'الرجل الثلجي عايز يلعب معانا! يلا نجري؟', en: 'The snowman wants to play! Shall we race?' },
  moulid: { emoji: '🎪', ar: 'عربة المولد محتاجة نجوم تزيّنها! نجمّعها؟', en: 'The Moulid cart needs stars to decorate it! Shall we gather them?' },
  luxor: { emoji: '🏺', ar: 'في كنز مستخبّي ورا المعابد! ندوّر عليه؟', en: 'A treasure is hidden by the temples! Shall we find it?' },
  matrouh: { emoji: '🐢', ar: 'السلحفاة عايمة وتعبانه، نساعدها توصل للشط؟', en: 'The turtle is tired in the water; shall we help her to the beach?' },
  oasis: { emoji: '🐪', ar: 'الجمل عطشان! ندوّر على الواحة ونسقيه؟', en: 'The camel is thirsty! Shall we find the oasis and give it a drink?' },
  nilebridge: { emoji: '🌉', ar: 'الكوبري عايز يفتح للسفينة! نعدّي بأمان؟', en: 'The bridge opens for a boat! Shall we cross safely?' },
  carousel: { emoji: '🎠', ar: 'كاروسيل الأضواء بيلفّ! نلفّ معاه؟', en: 'The light carousel is spinning! Shall we ride along?' },
  pyramids: { emoji: '🔺', ar: 'في كنز جوه الهرم! ندخل من الطريق السريع؟', en: 'Treasure inside the pyramid! Shall we take the fast way?' },
  alley: { emoji: '🪔', ar: 'زنقة الفوانيس منوّرة! نعدّي بين الفوانيس؟', en: 'The lantern alley is glowing! Shall we weave through?' },
};

// Hidden secrets per track (extra backlog #2): one golden ticket and one hidden mascot at an out-of-the-way spot (fraction of lap,
// sideways offset in units of the track half-width). Finding them is a gentle discovery, never required, never lost.
export const TRACK_SECRETS = {
  pier: { golden: [0.47, -0.7], mascot: [0.9, 0.7] },
  lanterns: { golden: [0.66, 0.7], mascot: [0.32, -0.7] },
  stars: { golden: [0.6, -0.7], mascot: [0.78, 0.7] },
  pier2: { golden: [0.36, 0.7], mascot: [0.84, -0.7] },
  lanterns2: { golden: [0.52, -0.7], mascot: [0.24, 0.7] },
  stars2: { golden: [0.44, 0.7], mascot: [0.7, -0.7] },
  moulid: { golden: [0.58, -0.7], mascot: [0.3, 0.7] },
  luxor: { golden: [0.5, 0.7], mascot: [0.86, -0.7] },
  matrouh: { golden: [0.4, -0.7], mascot: [0.72, 0.7] },
  oasis: { golden: [0.6, -0.7], mascot: [0.3, 0.7] },
  nilebridge: { golden: [0.5, -0.7], mascot: [0.8, 0.7] },
  carousel: { golden: [0.4, 0.7], mascot: [0.7, -0.7] },
  pyramids: { golden: [0.6, -0.7], mascot: [0.3, 0.7] },
  alley: { golden: [0.55, 0.7], mascot: [0.82, -0.7] },
};

// Spring "boing" pads (depth backlog A.5): a glowing bouncy pad you can drive over for a big, soft jump and a boing. Position is
// [fraction of lap, side offset in half-width units] — slightly off the racing line, so it is a playful choice, never required.
export const TRACK_SPRINGS = {
  pier: [[0.58, 0.35]],
  lanterns: [[0.3, -0.35]],
  stars: [[0.6, 0.35]],
  pier2: [[0.55, 0.35]],
  lanterns2: [[0.42, -0.35]],
  stars2: [[0.3, -0.35]],
  moulid: [[0.3, 0.35]],
  luxor: [[0.5, -0.35]],
  matrouh: [[0.42, 0.35]],
  oasis: [[0.5, 0.35]],
  nilebridge: [[0.35, 0.35]],
  carousel: [[0.5, -0.35]],
  pyramids: [[0.45, 0.35]],
  alley: [[0.3, -0.35]],
};

// Rainbow boost pads (depth backlog A.5): a glowing rainbow pad you can drive over for a long, sparkly forward boost — a playful
// "rainbow ride". Position is [fraction of lap, side offset in half-width units], off the racing line. No points, nothing lost.
export const TRACK_RAINBOW = {
  pier: [[0.32, -0.35]],
  lanterns: [[0.62, 0.35]],
  stars: [[0.3, -0.35]],
  pier2: [[0.4, -0.35]],
  lanterns2: [[0.5, 0.35]],
  stars2: [[0.45, 0.35]],
  moulid: [[0.62, -0.35]],
  luxor: [[0.25, 0.35]],
  matrouh: [[0.62, -0.35]],
  oasis: [[0.6, 0.35]],
  nilebridge: [[0.65, -0.35]],
  carousel: [[0.3, 0.35]],
  pyramids: [[0.55, -0.35]],
  alley: [[0.5, 0.35]],
};

// Real rainbow shortcut (ROUND 2 item 1a): a rainbow ramp whose hop carries the child over a stretch and lands them further along the
// lap (a genuine distance shortcut), always safely. `at` = fraction of lap, `side` = half-width offset, `len` = metres skipped.
export const TRACK_SHORTCUT = {
  pier: { at: 0.45, side: -0.3, len: 28 },
  lanterns: { at: 0.55, side: 0.3, len: 30 },
  stars: { at: 0.4, side: 0.3, len: 26 },
  pier2: { at: 0.65, side: -0.3, len: 28 },
  lanterns2: { at: 0.3, side: 0.3, len: 26 },
  stars2: { at: 0.72, side: -0.3, len: 24 },
  moulid: { at: 0.5, side: -0.3, len: 30 },
  luxor: { at: 0.72, side: 0.3, len: 32 },
  matrouh: { at: 0.25, side: -0.3, len: 30 },
  oasis: { at: 0.55, side: -0.3, len: 28 },
  nilebridge: { at: 0.6, side: 0.3, len: 26 },
  carousel: { at: 0.62, side: -0.3, len: 24 },
  pyramids: { at: 0.5, side: -0.3, len: 30 },
  alley: { at: 0.7, side: 0.3, len: 22 },
};

// Interactive funfair spots (extra backlog #4): drive through them for a soft, funny moment — ring a big bell, splash a fountain,
// pop a ring of bubbles. Position is [fraction of lap, side offset in half-width units]. Pure fun: no points, no pressure.
export const TRACK_FUN = {
  pier: [{ kind: 'bell', at: [0.34, 0.6] }, { kind: 'fountain', at: [0.72, -0.5] }],
  lanterns: [{ kind: 'bubbles', at: [0.42, 0.5] }, { kind: 'bell', at: [0.8, -0.5] }],
  stars: [{ kind: 'fountain', at: [0.3, 0.6] }, { kind: 'bubbles', at: [0.7, -0.5] }],
  pier2: [{ kind: 'bell', at: [0.5, 0.6] }],
  lanterns2: [{ kind: 'fountain', at: [0.36, -0.5] }],
  stars2: [{ kind: 'bubbles', at: [0.55, 0.6] }],
  moulid: [{ kind: 'bell', at: [0.3, 0.6] }, { kind: 'bubbles', at: [0.7, -0.5] }],
  luxor: [{ kind: 'fountain', at: [0.45, 0.6] }],
  matrouh: [{ kind: 'bubbles', at: [0.5, -0.5] }, { kind: 'bell', at: [0.82, 0.6] }],
  oasis: [{ kind: 'bell', at: [0.4, 0.6] }, { kind: 'bubbles', at: [0.75, -0.5] }],
  nilebridge: [{ kind: 'fountain', at: [0.4, 0.5] }],
  carousel: [{ kind: 'bell', at: [0.55, -0.5] }],
  pyramids: [{ kind: 'bubbles', at: [0.45, 0.6] }],
  alley: [{ kind: 'bell', at: [0.6, -0.5] }],
};
