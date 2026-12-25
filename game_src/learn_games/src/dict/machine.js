// «القاموس» full-sentence translation (owner 2026-12-24: «يا ماما أنا عايز آكل تفاح» must come out as one translated sentence, not word by
// word). Mozilla's Bergamot engine runs on the device (translate/translator.js): the models are downloaded once from the owner's storage
// after a grown-up agrees, then it works offline. Nothing typed leaves the device. Machine translation can be wrong, and can turn a harmless
// word into a rude one, so the result is filtered and shown with a note.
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

/** The first download of a language asks a grown-up (it uses mobile data): a small multiplication, as the app does elsewhere. */
function grownUp(sh, mb) {
  return new Promise((resolve) => {
    const a = 6 + Math.floor(Math.random() * 4);
    const b = 6 + Math.floor(Math.random() * 4);
    const answers = [a * b, a * b + a, a * b - b, a * b + 2].sort(() => Math.random() - 0.5);
    const done = (ok) => { box.remove(); resolve(ok); };
    const box = h('div', { class: 'dc-detail', style: 'display:flex' }, h('div', { class: 'dc-one dc-ask' },
      h('strong', {}, 'للكبار بس'),
      h('p', {}, `الترجمة محتاجة تحميل حوالي ${mb} ميجا مرة واحدة (الأفضل على واي فاي)، وبعدها تشتغل من غير نت.`),
      h('p', { dir: 'ltr', class: 'dc-sum' }, `${a} × ${b} = ؟`),
      h('div', { class: 'dc-btns' }, answers.map((n) => h('button', { class: 'dc-say', dir: 'ltr', onclick: () => done(n === a * b) }, String(n)))),
      h('button', { class: 'dc-later', onclick: () => done(false) }, 'مش دلوقتي')));
    sh.layer.append(box);
  });
}

const total = async (tr, pairs) => { let n = 0; for (const [f, t] of pairs) n += await tr.pendingBytes(f, t); return n; };

/**
 * The «الترجمة» block for one typed sentence. [live]() says whether this block is still on the screen (the child typed on): a stale one does
 * no work. Returns the element at once and fills it in.
 */
export function machineBlock(sh, text, from, to, live) {
  const body = h('div', { class: 'dc-mtbody' });
  const box = h('div', { class: 'dc-group dc-mt' }, h('b', {}, 'الترجمة'), body);
  const say = (...children) => body.replaceChildren(...children);
  const wait = (msg) => say(h('span', { class: 'dc-note' }, msg));
  const dir = `${sh.base}`;
  const show = async (tr) => {
    wait('بترجم…');
    report = (p) => { if (p.phase === 'download') wait(`بيحمّل الترجمة… ${Math.round((p.loaded / Math.max(1, p.total)) * 100)}٪`); };
    const r = await tr.translate(text, from, to);
    if (!r.text || r.flagged || r.suspect) { wait('مقدرتش أترجم الجملة دي، جرّب تكتبها بشكل تاني'); return; }
    say(h('strong', { dir: 'auto' }, r.text), h('small', { dir: 'auto' }, text), h('em', {}, 'ترجمة آلية، ممكن يكون فيها غلط'));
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
        if (!(await grownUp(sh, mb))) return;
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
