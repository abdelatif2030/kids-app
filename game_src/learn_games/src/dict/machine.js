// «القاموس» full-sentence translation (owner 2026-12-24: «يا ماما أنا عايز آكل تفاح» must come out as one translated sentence, not word by
// word). Mozilla's Bergamot engine runs on the device (translate/translator.js): the models are downloaded once from the owner's storage
// on the first tap of «ترجم الجملة» (the size is written under it, no question in between: owner 2026-12-25), then it works offline. Nothing typed leaves the device. Machine translation can be wrong, and can turn a harmless
// word into a rude one, so the result is filtered. No «machine translation» note under it (owner 2026-12-25).
import { h } from '../kit/shell.js';
import { createTranslator } from './translate/translator.js';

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

/** Listen buttons, one for each of [parts] ({ t, lang }) that has a recording; nothing at all when none has: the device voice is never used. */
export function listenRow(sh, parts) {
  const has = parts.filter((p) => p.t && sh.voice && sh.voice.has(sh.voice._item(p)));
  if (!has.length) return null;
  return h('div', { class: 'dc-listen' }, has.map((p) => h('button', { class: 'dc-say', onclick: () => sh.speak([{ t: p.t, lang: p.lang }]) }, `🔊 ${LANG_NAME[p.lang] || 'اسمع'}`)));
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
  const recordedAs = (t, lang) => (sh.voice && sh.voice.has(sh.voice._item({ t, lang })) ? t : '');
  const show = async (tr) => {
    wait('بترجم…');
    report = (p) => { if (p.phase === 'download') wait(`بيحمّل الترجمة… ${Math.round((p.loaded / Math.max(1, p.total)) * 100)}٪`); };
    const r = await tr.translate(text, from, to);
    if (!r.text || r.flagged || r.suspect) { wait('مقدرتش أترجم الجملة دي، جرّب تكتبها بشكل تاني'); return; }
    // listen to the translation, and to what was typed, when there is a recording of that very sentence
    const listen = listenRow(sh, [{ t: r.text, lang: to }, { t: recordedAs(typed, from) || text, lang: from }]);
    say(h('strong', { dir: 'auto' }, r.text), h('small', { dir: 'auto' }, text), ...(listen ? [listen] : []));
  };
  const failed = () => say(h('span', { class: 'dc-note' }, 'الترجمة محتاجة إنترنت أول مرة. جرّب تاني بعدين.'));
  const start = async () => {
    if (!live()) return;
    try {
      const tr = await translator(dir);
      // one question per language: both directions come together with Arabic; between two other languages only the way asked (four models
      // would be about 100 MB)
      const pairs = from === 'ar' || to === 'ar' ? [[from, to], [to, from]] : [[from, to]];
      if (!(await tr.pendingBytes(from, to))) { if (live()) await show(tr); return; }
      const mb = Math.ceil((await total(tr, pairs)) / 1e6);
      if (!live()) return;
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
  wait('…');
  setTimeout(start, 700); // the child is still typing: wait for a pause
  return box;
}
