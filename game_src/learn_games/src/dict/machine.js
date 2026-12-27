// «القاموس» full-sentence translation (owner 2026-12-24: «يا ماما أنا عايز آكل تفاح» must come out as one translated sentence, not word by
// word). Mozilla's Bergamot engine runs on the device (translate/translator.js): the models are downloaded once from the owner's storage
// on the first tap of «ترجم الجملة» (the size is written under it, no question in between: owner 2026-12-25), then it works offline. Nothing typed leaves the device. Machine translation can be wrong, and can turn a harmless
// word into a rude one, so the result is filtered. No «machine translation» note under it (owner 2026-12-25).
import { h } from '../kit/shell.js';
import { createTranslator } from './translate/translator.js';
import { clipsFor } from './listen.js';
import { sayInArabic } from './translit.js';

const BASE = 'https://pub-0be2a52cbdc9457abd633a86141df8da.r2.dev/translator/v1/';
let shared = null; // one translator for the page: the models stay in memory between searches
let engine = null;
let report = () => {};

/** bergamot-translator.js defines a global function: a script tag (allowed by the page's security rules), once. */
function loadEngine(dir) {
  if (window.loadBergamot) return Promise.resolve();
  return engine || (engine = new Promise((resolve, reject) => {
    const sc = document.createElement('script');
    sc.src = `${dir}bergamot-translator.js`;
    sc.onload = () => resolve();
    sc.onerror = () => { engine = null; sc.remove(); reject(new Error('engine')); };
    document.head.append(sc);
  }));
}

async function translator(dir) {
  await loadEngine(dir);
  if (!shared) shared = createTranslator({ baseUrl: window.__translatorBase || BASE, autoDownload: true, onProgress: (p) => report(p) });
  return shared;
}

const LANG_NAME = { ar: 'بالعربي', en: 'بالإنجليزي', de: 'بالألماني', fr: 'بالفرنساوي', it: 'بالإيطالي', zh: 'بالصيني' };

let zhWords = null;
const chineseWords = () => {
  if (zhWords && zhWords.size) return zhWords;
  const d = (typeof window !== 'undefined' && window.__learnDict) || {};
  zhWords = new Set([...(d.words || []), ...(d.core || [])].map((r) => r[5]).filter(Boolean));
  return zhWords;
};

/** «النطق: …», how the foreign text is said in Arabic letters; null when nothing can be said safely. */
export const pronLine = (t, lang, py) => {
  const said = sayInArabic(t, lang, py);
  return said ? h('em', { class: 'dc-pron', dir: 'rtl' }, `النطق: ${said}`) : null;
};

/** What can be heard of [t] in [lang]: its recording, or all its words' recordings; null when something is missing. */
export const clipsOf = (sh, t, lang) => (sh.voice ? clipsFor(t, lang, (x, l) => sh.voice.has(sh.voice._item({ t: x, lang: l })), chineseWords()) : null);

/** Listen buttons, one for each of [parts] ({ t, lang }) that can be heard; nothing at all when none can: the device voice is never used. */
export function listenRow(sh, parts) {
  const has = parts.map((p) => ({ ...p, clips: clipsOf(sh, p.t, p.lang) })).filter((p) => p.clips);
  if (!has.length) return null;
  return h('div', { class: 'dc-listen' }, has.map((p) => h('button', { class: 'dc-say', onclick: () => sh.speak(p.clips.parts.map((t) => ({ t, lang: p.lang }))) },
    `🔊 ${LANG_NAME[p.lang] || 'اسمع'}${p.clips.byWords ? ' · كلمة كلمة' : ''}`)));
}

/** Translations already made while the page is open: shown again at once. */
const done = new Map();
/** The ones being made now: a block drawn again waits for the same answer instead of asking twice. */
const running = new Map();

/** A model that is already on the device is loaded while the child is still looking at the page, so the first sentence does not wait. Never
 *  downloads anything. */
export async function warmUp(sh, lang) {
  try {
    const pairs = lang === 'ar' ? [['en', 'ar']] : [['ar', lang], [lang, 'ar']];
    const tr = await translator(`${sh.base}`);
    for (const [from, to] of pairs) if (!(await tr.warm(from, to))) return;
  } catch (e) { /* no engine, no storage: the translation loads when it is asked for */ }
}

const total = async (tr, pairs) => { let n = 0; for (const [f, t] of pairs) n += await tr.pendingBytes(f, t); return n; };

/**
 * The «الترجمة» block for one typed sentence. [live]() says whether this block is still on the screen (the child typed on): a stale one does
 * no work. Returns the element at once and fills it in.
 */
export function machineBlock(sh, text, from, to, live, typed = text) {
  const body = h('div', { class: 'dc-mtbody' });
  const box = h('div', { class: 'dc-group dc-mt' }, h('b', {}, 'الترجمة'), body);
  const say = (...children) => body.replaceChildren(...children);
  const wait = (msg) => say(h('span', { class: 'dc-note' }, msg));
  const dir = `${sh.base}`;
  const key = `${from}|${to}|${text}`;
  const result = (r) => {
    if (!r.text || r.flagged || r.suspect) { wait('مقدرتش أترجم الجملة دي، جرّب تكتبها بشكل تاني'); return; }
    // listen to the translation, and to what was typed, when the sentence or every word of it has a recording
    const listen = listenRow(sh, [{ t: r.text, lang: to }, { t: clipsOf(sh, typed, from) ? typed : text, lang: from }]);
    const pron = to === 'ar' ? pronLine(text, from) : pronLine(r.text, to);
    say(...[h('strong', { dir: 'auto' }, r.text), to === 'ar' ? null : pron, h('small', { dir: 'auto' }, text), to === 'ar' ? pron : null, listen].filter(Boolean));
  };
  const show = async (tr) => {
    wait('بترجم…');
    report = (p) => { if (p.phase === 'download') wait(`بيحمّل الترجمة… ${Math.round((p.loaded / Math.max(1, p.total)) * 100)}٪`); };
    let job = running.get(key);
    if (!job) {
      job = tr.translate(text, from, to).finally(() => running.delete(key));
      running.set(key, job);
    }
    const r = await job;
    if (r.text) done.set(key, r);
    result(r);
  };
  const failed = () => say(h('span', { class: 'dc-note' }, 'الترجمة محتاجة إنترنت أول مرة. جرّب تاني بعدين.'));
  // a block that was drawn over (the big dictionary arrived, the child typed on) does no work
  const alive = () => box.isConnected && live();
  const start = async () => {
    if (!alive()) return;
    try {
      const tr = await translator(dir);
      // one question per language: both directions come together with Arabic; between two other languages only the way asked (four models
      // would be about 100 MB)
      const pairs = from === 'ar' || to === 'ar' ? [[from, to], [to, from]] : [[from, to]];
      if (!(await tr.pendingBytes(from, to))) { if (alive()) await show(tr); return; }
      const mb = Math.ceil((await total(tr, pairs)) / 1e6);
      if (!alive()) return;
      say(h('button', { class: 'dc-say', onclick: async () => {
        try {
          report = (p) => { if (p.phase === 'download') wait(`بيحمّل الترجمة… ${Math.round((p.loaded / Math.max(1, p.total)) * 100)}٪`); };
          wait('بيحمّل الترجمة…');
          for (const [f, t] of pairs) await tr.prepare(f, t);
          await show(tr);
        } catch (e) { failed(); }
      } }, 'ترجم الجملة'), h('em', {}, `أول مرة بس: تحميل حوالي ${mb} ميجا`));
    } catch (e) { failed(); }
  };
  if (done.has(key)) { result(done.get(key)); return box; }
  wait('…');
  setTimeout(start, 350); // the child is still typing: wait for a pause
  return box;
}
