import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import * as L from '../src/logic.js';
import { ITEMS, SLOTS, THEMES, WORLDS, ACHIEVEMENTS, DAILY, PETS, ROOMS, COLLECTIONS, PASSPORT, STYLE_NAME, COLOR_NAME } from '../src/data.js';
import { S } from '../src/i18n.js';
import { THEME_ART, ROOM_ART } from '../src/art.js';

const fresh = () => L.normalizeSave(null);

test('data sizes: 100+ items, 8 themes, 7 pets, 6 rooms, 6 worlds', () => {
  assert.ok(ITEMS.length >= 100);
  assert.equal(THEMES.length, 8); assert.equal(PETS.length, 7); assert.equal(ROOMS.length, 6); assert.equal(WORLDS.length, 6);
  assert.ok(SLOTS.every((s) => ITEMS.some((i) => i.slot === s)));
});

test('save normalisation survives garbage and keeps valid data', () => {
  for (const bad of [null, 5, 'x', [], { coins: 'a', look: 7, pets: 3, rooms: [1], favs: 'z', own: { 'item:nope': 1, 'item:dress_gown_rose': 1 } }]) {
    const s = L.normalizeSave(bad);
    assert.equal(s.coins, L.START_COINS);
    assert.ok(Object.keys(s.pets).length === 7 && Object.keys(s.rooms).length === 6);
    assert.ok(!('item:nope' in s.own));
  }
  const s = fresh(); s.coins = 77; s.look.hairStyle = 'bob'; s.rooms.kitchen.items.push({ x: 1, y: 1, e: '🍳', c: null, f: false });
  const r = L.normalizeSave(JSON.parse(JSON.stringify(s)));
  assert.equal(r.coins, 77); assert.equal(r.look.hairStyle, 'bob'); assert.equal(r.rooms.kitchen.items.length, 1);
  const b = L.normalizeSave({ rooms: { kitchen: { items: [{ x: 99, y: 1, e: '🍳' }, { x: 1, y: 1, e: 'zzz' }] } }, look: { outfit: { dress: 'nope', shoes: 'dress_gown_rose' } } });
  assert.equal(b.rooms.kitchen.items.length, 0); assert.deepEqual(b.look.outfit, {});
});

test('nothing is locked: every item, hair, pet and decoration is owned from the start and costs nothing', () => {
  const s = fresh();
  for (const it of ITEMS) { assert.ok(L.isOwned(s, 'item', it.id), it.id); assert.deepEqual(L.priceOf('item', it.id), { coins: 0, dia: 0 }); }
  assert.equal(L.priceOf('item', 'nope'), null); // unknown ids are still unknown
  assert.equal(L.buy(s, 'item', ITEMS[0].id).reason, 'owned'); // nothing to buy
});

test('earn counts coins earned; events count; runwayStars is the best single show', () => {
  const s = fresh(); L.earn(s, { coins: 30, dia: 1, stars: 2 });
  assert.equal(s.coins, L.START_COINS + 30); assert.equal(s.stars, 2); assert.equal(s.events.coins, 30);
  L.addEvent(s, 'equip', 3); L.addEvent(s, 'equip'); assert.equal(s.events.equip, 4);
  L.addEvent(s, 'runwayStars', 2); L.addEvent(s, 'runwayStars', 1); assert.equal(s.events.runwayStars, 2);
  assert.equal(L.addEvent(s, 'bogus'), 0);
});

test('wearing: a dress replaces top and bottom and vice versa; toggling removes', () => {
  const s = fresh(); const top = ITEMS.find((i) => i.slot === 'top'); const bot = ITEMS.find((i) => i.slot === 'bottom'); const dress = ITEMS.find((i) => i.slot === 'dress');
  L.toggleItem(s.look, top.id); L.toggleItem(s.look, bot.id);
  assert.ok(!s.look.outfit.dress && s.look.outfit.top && s.look.outfit.bottom);
  assert.equal(L.toggleItem(s.look, dress.id), 'on'); assert.ok(!s.look.outfit.top && !s.look.outfit.bottom);
  assert.equal(L.toggleItem(s.look, dress.id), 'off'); assert.ok(!s.look.outfit.dress);
});

test('favourite looks: save (counts), limit, load only owned items, delete', () => {
  const s = fresh();
  assert.ok(L.saveFav(s, s.look)); assert.equal(s.events.fav, 1);
  const paid = ITEMS.find((i) => i.slot === 'top' && i.price > 0);
  s.favs[0].outfit.top = paid.id; delete s.favs[0].outfit.dress;
  assert.ok(L.loadFav(s, 0)); assert.equal(s.look.outfit.top, paid.id); // everything is owned now, so a saved look loads fully
  for (let i = 0; i < 20; i++) L.saveFav(s, s.look);
  assert.equal(s.favs.length, L.MAX_FAVS);
  assert.ok(L.deleteFav(s, 0)); assert.equal(s.favs.length, L.MAX_FAVS - 1);
});

test('fashion score: matching, complete outfit with makeup beats mismatch and nothing; 1..3 stars', () => {
  const th = THEMES.find((t) => t.id === 'beach');
  const pick = (slot, tag) => ITEMS.find((i) => i.slot === slot && i.tags.includes(tag)).id;
  const good = { outfit: { dress: pick('dress', 'beach'), shoes: pick('shoes', 'beach'), bag: pick('bag', 'beach'), head: pick('head', 'beach'), face: pick('face', 'beach') }, lips: '#ff0000', blush: '#ff00ff', shadow: '#0000ff', lash: 'glam' };
  const bad = { outfit: { dress: pick('dress', 'wedding'), shoes: pick('shoes', 'winter') } };
  const none = { outfit: {} };
  const a = L.scoreOutfit(good, th); const b = L.scoreOutfit(bad, th); const c = L.scoreOutfit(none, th);
  assert.equal(a.stars, 3); assert.ok(a.total > b.total && b.total > c.total); assert.equal(c.stars, 1); assert.ok(a.total <= 100 && c.total >= 0);
  for (const t of THEMES) { const r = L.scoreOutfit(good, t); assert.ok(r.stars >= 1 && r.stars <= 3); }
});

test('runway: rewards by stars, stars added only when beating best, events counted', () => {
  const s = fresh();
  const r1 = L.finishRunway(s, 'beach', 2); assert.equal(r1.stars, 2); assert.equal(s.stars, 2); assert.equal(s.events.runway, 1);
  const r2 = L.finishRunway(s, 'beach', 3); assert.equal(r2.stars, 1); assert.equal(r2.dia, 1); assert.equal(s.stars, 3);
  const r3 = L.finishRunway(s, 'beach', 1); assert.equal(r3.stars, 0); assert.equal(s.events.runwayStars, 3); assert.equal(s.runway.beach, 3);
});

test('worlds: locked by stars, level needs its objective, claim gives rewards, chest at the end', () => {
  const s = fresh(); const city = WORLDS[0]; const beauty = WORLDS[1];
  assert.equal(L.worldState(s, beauty).unlocked, false);
  assert.equal(L.claimLevel(s, 'city').ok, false);
  let guard = 0;
  while (!L.worldState(s, city).done && guard++ < 10) {
    const st = L.worldState(s, city); s.events[st.cur.k] = Math.max(s.events[st.cur.k], st.cur.n);
    const before = s.stars; const r = L.claimLevel(s, 'city'); assert.ok(r.ok); assert.ok(s.stars > before);
    if (st.last) assert.ok(r.chest && r.chest.dia === 2); else assert.equal(r.chest, null);
  }
  assert.equal(s.levels.city, 5); assert.ok(s.stars >= beauty.need); assert.ok(L.worldState(s, beauty).unlocked);
  assert.equal(L.claimLevel(s, 'beauty').ok, false);
});

test('every objective uses a real event key', () => {
  for (const w of WORLDS) for (const l of w.levels) assert.ok(L.EVENT_KEYS.includes(l.k), `${w.id}:${l.k}`);
  for (const a of ACHIEVEMENTS) assert.ok(L.EVENT_KEYS.includes(a.k));
  for (const d of DAILY) assert.ok(L.EVENT_KEYS.includes(d.k));
});

test('daily tasks reset per day, count only new events, pay once, chest after all', () => {
  const s = fresh(); L.addEvent(s, 'equip', 50); L.addEvent(s, 'salon', 50);
  assert.ok(L.ensureDaily(s, '2026-11-19')); assert.equal(s.daily.pick.length, 3);
  assert.equal(L.ensureDaily(s, '2026-11-19'), false);
  const idx = s.daily.pick[0]; assert.equal(L.dailyProgress(s, idx), 0);
  L.addEvent(s, DAILY[idx].k, DAILY[idx].n);
  assert.ok(L.dailyReady(s, idx)); assert.ok(L.claimDaily(s, idx)); assert.equal(L.claimDaily(s, idx), null); assert.equal(s.events.daily, 1);
  assert.equal(L.claimDailyChest(s), null);
  for (const i of s.daily.pick) { L.addEvent(s, DAILY[i].k, DAILY[i].n); L.claimDaily(s, i); }
  assert.ok(L.claimDailyChest(s)); assert.equal(L.claimDailyChest(s), null);
  assert.ok(L.ensureDaily(s, '2026-11-20')); assert.deepEqual(s.daily.claimed, {});
  assert.equal(L.dayKey(new Date(2026, 10, 9)), '2026-11-09');
});

test('achievements: claim once, pay, count', () => {
  const s = fresh(); const a = ACHIEVEMENTS[0];
  assert.equal(L.claimAch(s, a.id), null);
  s.events[a.k] = a.n; assert.ok(L.claimableCount(s) >= 1);
  const c = s.coins; assert.ok(L.claimAch(s, a.id)); assert.ok(s.coins > c); assert.equal(L.claimAch(s, a.id), null); assert.equal(s.events.achieve, 1);
});

test('pets: slow decay with a floor, full pet refuses food, catch-up is capped', () => {
  const p = L.newPet(); L.decayPet(p, 10); assert.ok(p.hunger > 70 && p.hunger < 80);
  L.decayPet(p, 1e6); assert.ok(Object.keys(L.PET_RATES).every((k) => p[k] === L.PET_MIN)); assert.equal(L.petMood(p), 'sad');
  p.hunger = 96; assert.equal(L.feedPet(p), false); p.hunger = 50; assert.ok(L.feedPet(p)); assert.equal(p.hunger, 80);
  L.carePet(p, 'clean', 500); assert.equal(p.clean, 100);
  const s = fresh(); s.petsT = 1000; L.catchUpPets(s, 1000 + 3 * 3600 * 1000); assert.ok(s.pets.puppy.hunger > 40);
});

test('rooms: place, no overlap, move, flip, recolour, remove, save counts only on change', () => {
  const s = fresh(); const r = s.rooms.bedroom;
  assert.ok(L.placeFurn(r, 1, 1, '🛏️')); assert.equal(L.placeFurn(r, 1, 1, '🪞'), false); assert.equal(L.placeFurn(r, 9, 1, '🪞'), false);
  assert.ok(L.moveFurn(r, 0, 2, 2)); assert.equal(L.furnAt(r, 2, 2), 0);
  L.flipFurn(r, 0); assert.equal(r.items[0].f, true); L.recolorFurn(r, 0); assert.ok(r.items[0].c);
  assert.ok(L.saveRoom(s, 'bedroom')); assert.equal(L.saveRoom(s, 'bedroom'), false); assert.equal(s.events.room, 1);
  L.removeFurn(r, 0); assert.equal(r.items.length, 0); assert.ok(L.saveRoom(s, 'bedroom')); assert.equal(s.events.room, 2);
});

test('a robot player can finish every world with only normal actions', () => {
  const s = fresh(); L.ensureDaily(s);
  for (let round = 0; round < 80; round++) {
    L.addEvent(s, 'equip', 3); L.addEvent(s, 'buy'); L.addEvent(s, 'fav'); L.addEvent(s, 'salon', 2); L.addEvent(s, 'makeup'); L.addEvent(s, 'petcare', 2);
    L.addEvent(s, 'place', 2); L.addEvent(s, 'room'); L.finishRunway(s, THEMES[round % 8].id, 3);
    for (const i of s.daily.pick) L.claimDaily(s, i);
    for (const a of ACHIEVEMENTS) L.claimAch(s, a.id);
    s.events.petunlock = Math.max(s.events.petunlock, 3);
    for (const w of WORLDS) L.claimLevel(s, w.id);
  }
  for (const w of WORLDS) assert.ok(L.worldState(s, w).done, w.id);
});

test('every text key used in the source exists in both languages', () => {
  const dir = new URL('../src/', import.meta.url);
  const used = new Set();
  for (const f of readdirSync(dir)) {
    if (!f.endsWith('.js') || f === 'i18n.js') continue;
    const src = readFileSync(new URL(f, dir), 'utf8');
    for (const m of src.matchAll(/\bt\('([a-zA-Z0-9_]+)'\)/g)) used.add(m[1]);
    for (const m of src.matchAll(/\bt\(`([a-zA-Z_]+)\$\{/g)) used.add(`prefix:${m[1]}`);
    for (const m of src.matchAll(/\bt\([^()]*\?\s*'([a-zA-Z0-9_]+)'\s*:\s*'([a-zA-Z0-9_]+)'/g)) { used.add(m[1]); used.add(m[2]); }
  }
  assert.ok(used.size > 60);
  for (const k of used) {
    if (k.startsWith('prefix:')) { assert.ok(Object.keys(S).some((x) => x.startsWith(k.slice(7))), k); continue; }
    assert.ok(S[k], `missing text: ${k}`); assert.ok(S[k][0] && S[k][1], `both languages: ${k}`);
  }
  for (const th of THEMES) for (const tag of th.need) assert.ok(S[`tag_${tag}`], tag);
  for (const k of ['wash', 'dry', 'style', 'color', 'makeup', 'jewel']) assert.ok(S[`act_${k}`]);
  for (const k of ['feed', 'wash', 'brush', 'play', 'outfit', 'bed']) assert.ok(S[`pact_${k}`]);
  for (const k of ['shadow', 'lips', 'blush', 'skin', 'lash', 'nails']) assert.ok(S[`mk_${k}`]);
  for (const k of ['clothes', 'hair', 'pets', 'decor']) assert.ok(S[`shop_${k}`]);
  for (const k of ['natural', 'long', 'wing', 'glam']) assert.ok(S[`lash_${k}`]);
});

// ---- Phase 2H: Egyptian wardrobe expansion + style passport -----------------------------------------------------------

const FROZEN_IDS = ["dress_gown_rose","dress_gown_white","dress_gown_purple","dress_gown_blue","dress_gown_red","dress_mermaid_rose","dress_mermaid_white","dress_mermaid_purple","dress_mermaid_blue","dress_mermaid_red","dress_mini_rose","dress_mini_white","dress_mini_purple","dress_mini_blue","dress_mini_red","dress_aline_rose","dress_aline_white","dress_aline_purple","dress_aline_blue","dress_aline_red","dress_ball_rose","dress_ball_white","dress_ball_purple","dress_ball_blue","dress_ball_red","dress_wrap_rose","dress_wrap_white","dress_wrap_purple","dress_wrap_blue","dress_wrap_red","top_tee_white","top_tee_pink","top_tee_sky","top_blouse_white","top_blouse_pink","top_blouse_sky","top_hoodie_white","top_hoodie_pink","top_hoodie_sky","top_sweater_white","top_sweater_pink","top_sweater_sky","top_crop_white","top_crop_pink","top_crop_sky","bottom_skirt_black","bottom_skirt_denim","bottom_skirt_cream","bottom_longskirt_black","bottom_longskirt_denim","bottom_longskirt_cream","bottom_pleat_black","bottom_pleat_denim","bottom_pleat_cream","bottom_jeans_black","bottom_jeans_denim","bottom_jeans_cream","bottom_leggings_black","bottom_leggings_denim","bottom_leggings_cream","bottom_shorts_black","bottom_shorts_denim","bottom_shorts_cream","shoes_heels_white","shoes_heels_rose","shoes_heels_gold","shoes_flats_white","shoes_flats_rose","shoes_flats_gold","shoes_boots_white","shoes_boots_rose","shoes_boots_gold","shoes_sandals_white","shoes_sandals_rose","shoes_sandals_gold","shoes_sneakers_white","shoes_sneakers_rose","shoes_sneakers_gold","shoes_crystal_white","shoes_crystal_rose","shoes_crystal_gold","bag_clutch_rose","bag_clutch_gold","bag_tote_rose","bag_tote_gold","bag_mini_rose","bag_mini_gold","bag_backpack_rose","bag_backpack_gold","bag_crossbody_rose","bag_crossbody_gold","neck_pearls_white","neck_pearls_gold","neck_heart_white","neck_heart_gold","neck_star_white","neck_star_gold","neck_choker_white","neck_choker_gold","ears_studs_gold","ears_studs_silver","ears_hoops_gold","ears_hoops_silver","ears_drops_gold","ears_drops_silver","wrist_bracelet_gold","wrist_bracelet_rose","wrist_watch_gold","wrist_watch_rose","wrist_bangles_gold","wrist_bangles_rose","head_crown_gold","head_crown_rose","head_tiara_gold","head_tiara_rose","head_bow_gold","head_bow_rose","head_sunhat_gold","head_sunhat_rose","head_flowers_gold","head_flowers_rose","head_veil_gold","head_veil_rose","head_beanie_gold","head_beanie_rose","face_sunglasses_black","face_sunglasses_rose","face_heartglasses_black","face_heartglasses_rose"];

test('2H freeze: the 129 original items are byte-identical and first; Egyptian items are append-only', () => {
  assert.deepEqual(ITEMS.slice(0, FROZEN_IDS.length).map((i) => i.id), FROZEN_IDS);
  assert.equal(ITEMS.length, FROZEN_IDS.length + 20);
  assert.equal(new Set(ITEMS.map((i) => i.id)).size, ITEMS.length); // no duplicate ids
  const orig = ITEMS.slice(0, FROZEN_IDS.length);
  assert.ok(orig.every((i) => i.col === undefined)); // originals untouched by the collection field
});

test('2H Egyptian collection: 20 items, 4 collections, named styles/colours, free like everything else', () => {
  const eg = ITEMS.filter((i) => i.col);
  assert.equal(eg.length, 20);
  assert.deepEqual(COLLECTIONS.map((c) => c.id), ['galabeya', 'pharaoh', 'alex', 'nubian']);
  for (const c of COLLECTIONS) assert.ok(eg.some((i) => i.col === c.id), c.id);
  const s = fresh();
  for (const it of eg) {
    assert.ok(L.isOwned(s, 'item', it.id), it.id);
    assert.ok(STYLE_NAME[it.style] && STYLE_NAME[it.style][0] && STYLE_NAME[it.style][1], it.style);
    assert.ok(COLOR_NAME[it.colorName], it.colorName);
    assert.ok(it.tags.includes('egypt'), it.id);
    assert.ok(SLOTS.includes(it.slot), it.id);
  }
  // the new drawing styles exist as item styles
  for (const st of ['galabeya', 'sundress', 'collar', 'nemes']) assert.ok(eg.some((i) => i.style === st), st);
});

test('2H Egyptian looks score kindly: the pharaoh set is a 3-star royal look, a galabeya dresses a full outfit', () => {
  const royal = THEMES.find((t) => t.id === 'royal');
  const look = { outfit: { dress: 'dress_gown_gold', neck: 'neck_collar_gold', head: 'head_nemes_gold', shoes: 'shoes_crystal_gold' }, lips: '#ff0000', blush: '#ff00ff', shadow: '#0000ff', lash: 'glam' };
  assert.equal(L.scoreOutfit(look, royal).stars, 3);
  const beach = THEMES.find((t) => t.id === 'beach');
  const alex = { outfit: { dress: 'dress_sundress_sky', head: 'head_sunhat_white', shoes: 'shoes_sandals_white', face: 'face_sunglasses_black' } };
  assert.ok(L.scoreOutfit(alex, beach).total > L.scoreOutfit({ outfit: {} }, beach).total);
});

test('2H passport: 18 stamps derived from the save — themes, worlds, collections; locked ones leak no name', () => {
  assert.equal(PASSPORT.length, 18);
  assert.equal(PASSPORT.filter((e) => e.kind === 'theme').length, 8);
  assert.equal(PASSPORT.filter((e) => e.kind === 'world').length, 6);
  assert.equal(PASSPORT.filter((e) => e.kind === 'collection').length, 4);
  for (const e of PASSPORT) assert.ok(e.hintAr && e.hintEn, e.id);
  const s = fresh();
  assert.equal(L.passportCount(s), 0);
  L.finishRunway(s, 'beach', 1); // even a kind 1-star show stamps its theme
  assert.ok(L.passportState(s).find((e) => e.id === 'theme_beach').got);
  s.levels.city = WORLDS[0].levels.length;
  assert.ok(L.passportState(s).find((e) => e.id === 'world_city').got);
  // a saved look wearing a galabeya stamps the collection; merely wearing it without saving does not
  L.toggleItem(s.look, 'dress_galabeya_cream');
  assert.ok(!L.passportState(s).find((e) => e.id === 'col_galabeya').got);
  assert.ok(L.saveFav(s, s.look));
  assert.ok(L.passportState(s).find((e) => e.id === 'col_galabeya').got);
  assert.equal(L.passportCount(s), 3);
});

test('protocol: every runway theme and every house room has a DIFFERENT code-drawn backdrop identity', () => {
  assert.deepEqual(Object.keys(THEME_ART).sort(), THEMES.map((t) => t.id).sort());
  const sig = (a) => `${a.wash}|${a.floor || ''}|${a.motif.join(',')}`;
  assert.equal(new Set(THEMES.map((t) => sig(THEME_ART[t.id]))).size, THEMES.length); // no two themes share a backdrop
  assert.deepEqual(Object.keys(ROOM_ART).sort(), ROOMS.map((r) => r.id).sort());
  assert.equal(new Set(ROOMS.map((r) => sig(ROOM_ART[r.id]))).size, ROOMS.length); // no two rooms share a backdrop
  for (const t of THEMES) assert.ok(THEME_ART[t.id].motif.length >= 3 && THEME_ART[t.id].wash && THEME_ART[t.id].floor, t.id);
});

test('2H migration: a pre-2H save keeps everything and earns its passport stamps retroactively', () => {
  const old = { v: 1, coins: 500, stars: 9, runway: { princess: 3, beach: 2 }, levels: { city: 5 }, favs: [{ skin: '#ffe0c8', hairStyle: 'long', hairColor: '#7a4a2a', outfit: { dress: 'dress_wrap_orange', shoes: 'shoes_sandals_gold' } }], look: { outfit: { dress: 'dress_gown_rose' } } };
  const s = L.normalizeSave(JSON.parse(JSON.stringify(old)));
  assert.equal(s.coins, 500); assert.equal(s.runway.princess, 3); assert.equal(s.levels.city, 5);
  assert.equal(s.favs[0].outfit.dress, 'dress_wrap_orange'); // the new Nubian wrap survives look cleaning
  const st = L.passportState(s);
  assert.ok(st.find((e) => e.id === 'theme_princess').got && st.find((e) => e.id === 'theme_beach').got);
  assert.ok(st.find((e) => e.id === 'world_city').got);
  assert.ok(st.find((e) => e.id === 'col_nubian').got); // derived from the saved look, no new save field needed
  assert.ok(!('passport' in s) && !('stamps' in s)); // the save shape did not grow
  const r = L.normalizeSave(JSON.parse(JSON.stringify(s)));
  assert.equal(L.passportCount(r), L.passportCount(s)); // stable across a save/load round-trip
});

test('P2H voices: lookHasEgyptian detects Egyptian-collection pieces', () => {
  assert.equal(L.lookHasEgyptian(null), false);
  assert.equal(L.lookHasEgyptian({ outfit: {} }), false);
  // Known ids from data.js addEgypt (galabeya collection) vs a plain gown.
  assert.ok(L.itemById('dress_galabeya_cream'), 'galabeya item exists in data');
  assert.equal(L.lookHasEgyptian({ outfit: { dress: 'dress_galabeya_cream' } }), true);
  assert.equal(L.lookHasEgyptian({ outfit: { dress: 'dress_gown_rose' } }), false);
});

test('P2H voices: passport/stamp/egypt_look triggers are wired (main.js wiring)', () => {
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const screens = readFileSync(new URL('../src/screens_main.js', import.meta.url), 'utf8');
  const closet = readFileSync(new URL('../src/closet.js', import.meta.url), 'utf8');
  assert.ok(screens.includes("playClip('passport_open', g.t('v_passport_open'))"), 'passport view speaks on open');
  assert.ok(main.includes("playClip('stamp', t('v_stamp'))"), 'new stamp speaks after the voice gap');
  assert.ok(main.includes('this._passport = L.passportCount(this.save)'), 'stamp count is tracked for changes');
  assert.ok(closet.includes("playClip('egypt_look', g.t('v_egypt_look'))"), 'Egyptian look speaks on save');
  assert.ok(closet.includes('L.lookHasEgyptian(g.save.look)'), 'egypt_look is gated on an Egyptian piece');
});
