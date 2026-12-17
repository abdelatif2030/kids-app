// Builds src/sort/groups_data.js: which things go in which basket of «رتّب في مجموعات» and the words of every thing.
// Every Arabic word comes from the learn-mode lists (so it already has a recorded clip) and every picture is one the
// kit already draws (things3d / toys3d / the owner's art). Run: node tools/gen_sort_items.mjs
import fs from 'node:fs';
import * as S from '../src/learn/sections.js';
import { ITEM_WORDS } from '../src/kit/words.js';

const ar = new Map(); const en = new Map();
for (const sec of S.learnSections('ar')) for (const it of sec.items) if (it.show && it.show.type === 'thing' && !ar.has(it.show.thing)) ar.set(it.show.thing, it.label);
for (const sec of S.learnSections('en')) for (const it of sec.items) if (it.show && it.show.type === 'thing' && !en.has(it.show.thing)) en.set(it.show.thing, it.label);

const G = {
  fruit: 'apple banana orange strawberry pear grapes watermelon pineapple mango pomegranate q_kiwi q_melon q_cherry q_plum q_fig q_apricot q_avocado q_coconut',
  veg: 'v_tomato v_cucumber v_potato v_onion v_eggplant v_pepper v_lettuce v_broccoli v_peas v_pumpkin v_garlic v_mushroom corn carrot',
  toys: 'ball teddy blocks drum yoyo r_kite',
  vehicles: 'car bus boat plane train firetruck ambulance police helicopter rocket c_taxi c_tram c_bulldozer h_bike d_jeep d_balloon c_schoolbus',
  farm: 'cow horse f_donkey f_goat f_sheep cat dog bunny',
  wild: 'j_lion j_tiger j_elephant j_giraffe j_zebra j_gorilla monkey bear panda cheetah w_fox d_camel w_reindeer',
  sea: 'fish u_dolphin shark u_whale u_octopus u_crab u_jelly u_seahorse u_star b_clown u_puffer u_turtle w_seal',
  birds: 'chick hen f_rooster j_parrot j_toucan goose mallard pigeon peacock owl i_eagle i_ostrich i_swan i_sparrow crow i_flamingo b_gull',
  insects: 'bee butterfly ladybug dragonfly mantis i_ant i_fly caterpillar',
  music: 'm_guitar m_piano m_violin m_flute m_trumpet m_tambourine m_oud',
};
// the things of one colour (letters/colors.js COLOR_THINGS), only those that have a word with a recording
import { COLOR_THINGS } from '../src/letters/colors.js';
const COLOR_KEEP = ['red', 'yellow', 'orange', 'green', 'blue', 'purple', 'pink', 'white'];
const colorItems = {};
const items = {}; const words = {};
for (const [g, list] of Object.entries(G)) {
  items[g] = list.split(' ');
  for (const id of items[g]) {
    if (ITEM_WORDS[id]) { words[id] = ITEM_WORDS[id]; continue; }
    const a = ar.get(id); const e = en.get(id);
    if (!a || !e) throw new Error(`no word for ${id}`);
    words[id] = [a, e.toLowerCase(), a.startsWith('ال') ? a : `ال${a}`];
  }
}
for (const c of COLOR_KEEP) {
  colorItems[c] = [];
  for (const id of COLOR_THINGS[c]) {
    if (ITEM_WORDS[id]) { words[id] = ITEM_WORDS[id]; colorItems[c].push(id); continue; }
    const a = ar.get(id); const e = en.get(id);
    if (!a || !e) continue; // no word with a recording: left out
    words[id] = [a, e.toLowerCase(), a.startsWith('ال') ? a : `ال${a}`];
    colorItems[c].push(id);
  }
}
const out = `// made by tools/gen_sort_items.mjs: the things of each basket and the words of every thing [Arabic, English, Arabic with "the"]
export const GROUP_ITEMS = ${JSON.stringify(items, null, 1)};
export const COLOR_ITEMS = ${JSON.stringify(colorItems, null, 1)};
export const WORDS = ${JSON.stringify(words, null, 1)};
`;
fs.writeFileSync(new URL('../src/sort/groups_data.js', import.meta.url), out);
console.log('written', Object.values(items).flat().length, 'things');
