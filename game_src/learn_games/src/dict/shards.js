// The big open dictionary is cut into small files by the first letters of each way a word can be typed. This module is the single place that
// names those files: the build tool (tools/dictionary/build_big_dict.mjs) and the screen (big.js) both use it. No DOM.
import { normAr, normLatin, arabicStems, latinStems } from './search.js';

const AR = /[\u0600-\u06FF]/;
const HAN = /[\u3400-\u9FFF]/;

const hex = (s) => [...s].map((c) => c.codePointAt(0).toString(16)).join('-');
/** Chinese is cut by blocks of 64 characters of the first character typed. */
export const zhBucket = (ch) => (ch.codePointAt(0) >> 6).toString(16);

/** The folder and the letters a written key files under: { dir: 'lat'|'ar'|'zh', key } (key without spaces), or null when too short. */
export function shardKey(word) {
  const raw = String(word || '').trim();
  if (!raw) return null;
  if (HAN.test(raw)) return { dir: 'zh', key: [...raw].find((c) => HAN.test(c)) };
  const arabic = AR.test(raw);
  const key = (arabic ? normAr(raw) : normLatin(raw)).replace(/[\s'/]+/g, '');
  return [...key].length < 2 ? null : { dir: arabic ? 'ar' : 'lat', key };
}

/** The file name of a prefix (without «.json»); [top] = the short list of a prefix that was cut into three-letter files. */
export const shardName = (prefix, top = false) => `${hex(prefix)}${top ? '_top' : ''}`;

/** The files to read for [query], given the manifest { files: { 'lat': [names], … } } (at most three). */
export function filesFor(query, manifest) {
  const first = shardKey(query);
  if (!first) return [];
  const has = (dir, name) => !!manifest.files[dir] && manifest.files[dir].includes(name);
  const out = [];
  const add = (k) => {
    if (!k) return;
    let name;
    if (k.dir === 'zh') name = zhBucket(k.key);
    else {
      const c = [...k.key];
      const two = c.slice(0, 2).join('');
      name = shardName(two);
      if (!has(k.dir, name)) name = c.length >= 3 ? shardName(c.slice(0, 3).join('')) : shardName(two, true);
    }
    if (has(k.dir, name) && !out.includes(`${k.dir}/${name}`)) out.push(`${k.dir}/${name}`);
  };
  add(first);
  // the singular or the dictionary form may file elsewhere («بالبركان» → «بركان», «feet» → «foot»)
  if (first.dir !== 'zh') {
    const stems = first.dir === 'ar' ? arabicStems(normAr(query)) : latinStems(normLatin(query));
    for (const s of stems) { if (out.length >= 3) break; add(shardKey(s)); }
  }
  return out;
}
