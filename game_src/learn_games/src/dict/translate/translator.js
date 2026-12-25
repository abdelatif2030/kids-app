// «القاموس» sentence translator: on the device, with Mozilla's Bergamot engine (WASM) and Mozilla's translation models (MPL-2.0).
// Nothing typed ever leaves the device. The only network traffic is GET requests for the engine and model files from `baseUrl`
// (the owner's own storage); they are kept in IndexedDB, so a language is downloaded once.
//
//   const tr = createTranslator({ baseUrl: 'https://…/translator/v1/', onProgress });
//   await tr.pendingBytes('ar', 'en')        // bytes still to download (0 = works offline now)
//   await tr.prepare('ar', 'en')             // download (ask a parent first: ~25 MB a direction)
//   const r = await tr.translate('أنا عاوز أطير', 'auto', 'en')
//   // r = { text, from, to, input, flagged, suspect, ms }   — show nothing to a child when r.flagged or r.suspect
//
// Languages: ar en de fr it zh. A pair without its own model goes through English (two models).

import { rewriteEgyptian } from './egyptian.js';

export const LANGS = ['ar', 'en', 'de', 'fr', 'it', 'zh'];

/** The models used for a direction: ['ar-en'] or, through English, ['ar-en', 'en-de']. */
export function route(from, to) {
  if (!LANGS.includes(from) || !LANGS.includes(to)) throw fail('UNSUPPORTED', `${from}-${to}`);
  if (from === to) return [];
  return from === 'en' || to === 'en' ? [`${from}-${to}`] : [`${from}-en`, `en-${to}`];
}

const HINTS = {
  en: /\b(the|is|are|am|i|you|my|we|they|want|where|what|this|can|to|and|it|have|do|how|good|morning|night|hello|thank|thanks|please|like|cat|dog)\b/g,
  de: /\b(der|die|das|ich|du|wir|ist|bin|und|nicht|wo|was|wie|ein|eine|einen|mein|meine|dein|möchte|will|es|habe|hast|guten|morgen|hallo|danke|bitte|nein|gut|mag|hund|katze)\b|[äöüß]/g,
  fr: /\b(le|la|les|je|j|tu|nous|est|suis|et|où|que|un|une|mon|ma|veux|voudrais|c'est|j'ai|ai|des|ne|pas|il|elle|bonjour|merci|salut|avec|chat|chien|eau|bien)\b|[éèêâçùœ]/g,
  it: /\b(il|lo|la|gli|io|sono|sei|sto|è|dove|che|un|una|mio|mia|voglio|vorrei|non|ho|mi|questo|questa|posso|ciao|grazie|buongiorno|buonanotte|tutti|gatto|cane|mamma|mangio|bevo|dorme|gelato|acqua|bene)\b|[òìà]/g,
};

/** The language typed: Arabic and Chinese by their script; Latin text by common words, `hint` (the chosen language) winning ties. */
export function detect(text, hint) {
  const s = String(text || '');
  if (/[\u0600-\u06FF\u0750-\u077F]/.test(s)) return 'ar';
  if (/[\u3400-\u9FFF]/.test(s)) return 'zh';
  const low = s.toLowerCase();
  let best = hint && HINTS[hint] ? hint : 'en';
  let score = (low.match(HINTS[best]) || []).length;
  for (const [lang, re] of Object.entries(HINTS)) {
    const n = (low.match(re) || []).length;
    if (n > score) { best = lang; score = n; }
  }
  return best;
}

// Pet words the models turn into vulgar Arabic (seen in testing: «pussy cat», German «Muschi», French «la chatte»).
const SOFTEN = {
  en: [[/\bpussy[\s-]?cats?\b/gi, 'kitten'], [/\bpussy\b/gi, 'cat']],
  de: [[/\bMuschi\b/gi, 'Katze']],
  fr: [[/\bla chatte\b/gi, 'le chat'], [/\bune chatte\b/gi, 'un chat'], [/\bma chatte\b/gi, 'mon chat'], [/\bchattes?\b/gi, 'chat']],
};
const soften = (text, lang) => (SOFTEN[lang] || []).reduce((t, [re, to]) => t.replace(re, to), text);
/** Arabic has no \b: whole words, with the article or «و» in front. */
const AR_VULGAR = /(?<![\u0621-\u064A])(?:و|ب|ل)?(?:ال|لل)?(?:كس|كسي|كسك|كسها|زب|زبي|طيز|طيزي|نيك|ينيك|شرموط|شرموطة|عرص|خصية|خصيتي|خصيتك|خصيتين|خصيتيه)(?![\u0621-\u064A])/;

// A last net only, NOT a safety guarantee: whole words that must not reach a child's screen.
const BLOCK = {
  en: /\b(fuck\w*|shit\w*|bitch\w*|sex\w*|porn\w*|naked|nude|kill\w*|murder\w*|suicide|rape\w*|drugs?|whore|penis|vagina|breasts?|beer|wine|alcohol|damn|bastard|asshole)\b/i,
  ar: /(جنس|إباحي|اباحي|عاري|عارية|اقتل|أقتل|يقتل|قتل|انتحار|اغتصاب|مخدرات|خمر|عاهرة|قضيب|مهبل|ثدي|اللعنة|لعين)/,
  de: /\b(fick\w*|schei(ß|ss)\w*|sex\w*|nackt\w*|töten|tötet|mord\w*|selbstmord|drogen|bier|wein)\b/i,
  fr: /\b(merde|putain|sexe?\w*|nue?s?|tuer|tue|meurtre|suicide|drogues?|bière|vin)\b/i,
  it: /\b(cazzo|merda|sesso|nud[oaie]|uccid\w*|omicidio|suicidio|droga|birra|vino)\b/i,
  zh: /(性交|色情|裸|杀|自杀|强奸|毒品|啤酒|他妈)/,
};
export const isUnsuitable = (text, lang) => (!!BLOCK[lang] && BLOCK[lang].test(String(text || ''))) || (lang === 'ar' && AR_VULGAR.test(String(text || '')));
/** The model looping («no no no no») or answering far longer than it was asked: not worth showing. */
export function looksBroken(input, output) {
  if (!output.trim() || output.includes('\uFFFD')) return true;
  if (/(\S{2,})(?:[\s,،.]+\1){3,}/i.test(output) || /(.{3,12}?)\1{3,}/.test(output)) return true;
  return output.length > 60 && output.length > input.length * 5;
}

function fail(code, message, extra) {
  return Object.assign(new Error(message || code), { code }, extra);
}

// ---- storage -------------------------------------------------------------------------------------------------------------------------
function openStore(name) {
  const memory = new Map();
  let db = null;
  const open = () => db || (db = new Promise((resolve) => {
    try {
      const req = indexedDB.open(name, 1);
      req.onupgradeneeded = () => req.result.createObjectStore('files');
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch (e) { resolve(null); }
  }));
  const tx = async (mode, run) => {
    const d = await open();
    if (!d) return undefined;
    return new Promise((resolve, reject) => {
      const t = d.transaction('files', mode);
      const req = run(t.objectStore('files'));
      t.oncomplete = () => resolve(req.result);
      t.onerror = t.onabort = () => reject(t.error);
    });
  };
  return {
    async get(k) { return memory.get(k) || tx('readonly', (s) => s.get(k)).catch(() => undefined); },
    async has(k) { return memory.has(k) || !!(await tx('readonly', (s) => s.count(k)).catch(() => 0)); },
    /** false = could not be kept (no storage, or full): the file then lives only until the page closes. */
    async put(k, v) {
      try { if ((await tx('readwrite', (s) => s.put(v, k))) !== undefined) return true; } catch (e) { /* full */ }
      memory.set(k, v);
      return false;
    },
    async delete(k) { memory.delete(k); await tx('readwrite', (s) => s.delete(k)).catch(() => {}); },
  };
}

// ---- bytes ---------------------------------------------------------------------------------------------------------------------------
const hex = (buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
const isGzip = (b) => { const u = new Uint8Array(b, 0, Math.min(2, b.byteLength)); return u[0] === 0x1f && u[1] === 0x8b; };

async function gunzip(buf) {
  if (!isGzip(buf)) return buf;
  if (typeof DecompressionStream !== 'function') throw fail('UNSUPPORTED', 'this browser cannot unpack gzip (needs iOS 16.4+ / Chrome 80+)');
  return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}

async function download(url, onBytes) {
  let res;
  try { res = await fetch(url, { credentials: 'omit', referrerPolicy: 'no-referrer' }); } catch (e) { throw fail('NETWORK', `cannot reach ${url}`); }
  if (!res.ok) throw fail('NETWORK', `${res.status} for ${url}`);
  if (!res.body) { const all = await res.arrayBuffer(); onBytes(all.byteLength); return all; }
  const chunks = [];
  const reader = res.body.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    onBytes(value.byteLength);
  }
  return new Blob(chunks).arrayBuffer();
}

// ---- the worker: pure computation, it never touches the network --------------------------------------------------------------------
const WORKER_SOURCE = `
'use strict';
let engine = null, service = null;
const models = new Map();
const ALIGN = { model: 256, lex: 64, lexicalShortlist: 64, vocab: 64, srcVocab: 64, trgVocab: 64 };
const config = (o) => '\\n' + Object.entries(o).map(([k, v]) => '            ' + k + ': ' + v + '\\n').join('') + '            ';
function start(wasmBinary) {
  return new Promise((resolve, reject) => {
    const m = loadBergamot({ INITIAL_MEMORY: 41943040, print: () => {}, printErr: () => {}, wasmBinary,
      onAbort: () => reject(new Error('the engine aborted')),
      onRuntimeInitialized: async () => { await 0; resolve(m); } });
  });
}
function load(name, files, workspace) {
  const mem = (buf, kind) => { const a = new engine.AlignedMemory(buf.byteLength, ALIGN[kind]); a.getByteArrayView().set(new Uint8Array(buf)); return a; };
  const vocabs = new engine.AlignedMemoryList();
  if (files.vocab) vocabs.push_back(mem(files.vocab, 'vocab'));
  else { vocabs.push_back(mem(files.srcVocab, 'srcVocab')); vocabs.push_back(mem(files.trgVocab, 'trgVocab')); }
  const [from, to] = name.split('-');
  models.set(name, new engine.TranslationModel(from, to, config({ 'beam-size': '1', normalize: '1.0', 'word-penalty': '0',
    'max-length-break': '128', 'mini-batch-words': '1024', workspace: String(workspace), 'max-length-factor': '2.0', 'skip-cost': 'true',
    'cpu-threads': '0', quiet: 'true', 'quiet-translation': 'true', 'gemm-precision': 'int8shiftAlphaAll', alignment: 'soft' }),
    mem(files.model, 'model'), files.lexicalShortlist ? mem(files.lexicalShortlist, 'lexicalShortlist') : null, vocabs, null));
}
function run(route, text) {
  const messages = new engine.VectorString(), options = new engine.VectorResponseOptions();
  let responses;
  try {
    messages.push_back(text);
    options.push_back({ qualityScores: false, alignment: true, html: false });
    responses = route.length === 1
      ? service.translate(models.get(route[0]), messages, options)
      : service.translateViaPivoting(models.get(route[0]), models.get(route[1]), messages, options);
    return responses.get(0).getTranslatedText();
  } finally { messages.delete(); options.delete(); if (responses) responses.delete(); }
}
onmessage = async (e) => {
  const d = e.data;
  try {
    let out = null;
    if (d.type === 'start') { engine = await start(d.wasm); service = new engine.BlockingService({ cacheSize: 0 }); }
    else if (d.type === 'load') load(d.name, d.files, d.workspace);
    else out = run(d.route, d.text);
    postMessage({ id: d.id, out, heap: engine.HEAP8 ? engine.HEAP8.buffer.byteLength : 0 });
  } catch (err) { postMessage({ id: d.id, error: String((err && err.message) || err) }); }
};
`;

/**
 * options:
 *   baseUrl       folder holding manifest.json, engine/ and models/ (ends with /)
 *   manifest      the manifest object, when the app ships it (then nothing is fetched until a download is asked for)
 *   engineSource  the text of bergamot-translator.js; else the global loadBergamot of a <script> tag; else fetched from baseUrl
 *   autoDownload  false (default): translate() throws NOT_DOWNLOADED {bytes} until prepare() was called
 *   onProgress    ({ phase: 'download'|'unpack'|'load'|'translate'|'ready', loaded, total, file })
 *   maxModels     models kept in memory: 2 = both directions ready (default only when the device reports 6+ GB), else 1;
 *                 a pivot pair always loads both
 *   workspace     MB of scratch memory per model (the engine's setting)
 *   egyptian      rewrite Egyptian Arabic to Standard before translating from Arabic (default true)
 */
export function createTranslator(options = {}) {
  const { baseUrl = './', autoDownload = false, onProgress = () => {}, maxModels = (globalThis.navigator?.deviceMemory >= 6 ? 2 : 1), workspace = 32, egyptian = true, dbName = 'rehlaty-translator' } = options;
  const store = openStore(dbName);
  let manifest = options.manifest || null;
  let worker = null;
  let started = null;
  let loaded = []; // model names in the worker, least recently used first
  let seq = 0;
  let queue = Promise.resolve(); // one job at a time
  let heapBytes = 0;
  const waiting = new Map();
  const url = (file) => new URL(file, new URL(baseUrl, globalThis.location?.href)).href;
  const keyOf = (f) => `${f.file}@${f.sha256 || f.size}`;

  async function getManifest() {
    if (manifest) return manifest;
    const saved = await store.get('manifest.json');
    try {
      const res = await fetch(url('manifest.json'), { cache: 'no-cache', credentials: 'omit', referrerPolicy: 'no-referrer' });
      if (!res.ok) throw new Error(String(res.status));
      manifest = await res.json();
      await store.put('manifest.json', manifest);
    } catch (e) {
      if (!saved) throw fail('NETWORK', 'the list of files could not be downloaded');
      manifest = saved;
    }
    return manifest;
  }

  /** Every file a direction needs: the engine's wasm and each model's files. */
  async function filesFor(names) {
    const m = await getManifest();
    const list = [m.engine.wasm];
    for (const name of names) {
      if (!m.models[name]) throw fail('UNSUPPORTED', `no model for ${name}`);
      list.push(...Object.values(m.models[name]));
    }
    return list;
  }

  async function missing(names) {
    const out = [];
    for (const f of await filesFor(names)) if (!(await store.has(keyOf(f)))) out.push(f);
    return out;
  }

  async function fetchMissing(names) {
    const files = await missing(names);
    const total = files.reduce((n, f) => n + f.bytes, 0);
    let done = 0;
    for (const f of files) {
      const buf = await download(url(f.file), (n) => { done += n; onProgress({ phase: 'download', loaded: Math.min(done, total), total, file: f.file }); });
      if (globalThis.crypto?.subtle && f.sha256) {
        // a server may already have unpacked it (Content-Encoding: gzip): then compare the unpacked hash
        const want = isGzip(buf) ? f.sha256 : f.rawSha256 || f.sha256;
        if (hex(await crypto.subtle.digest('SHA-256', buf)) !== want) throw fail('CORRUPT', `wrong contents: ${f.file}`);
      }
      await store.put(keyOf(f), buf);
    }
  }

  const bytesOf = async (f) => {
    const buf = await store.get(keyOf(f));
    if (!buf) throw fail('NOT_DOWNLOADED', f.file);
    return gunzip(buf);
  };

  async function engineText() {
    if (options.engineSource) return options.engineSource;
    if (typeof globalThis.loadBergamot === 'function') return globalThis.loadBergamot.toString();
    const m = await getManifest();
    const res = await fetch(url(m.engine.js));
    if (!res.ok) throw fail('NETWORK', 'engine script');
    return res.text();
  }

  function send(message, transfer) {
    return new Promise((resolve, reject) => {
      const id = ++seq;
      waiting.set(id, { resolve, reject });
      worker.postMessage({ ...message, id }, transfer || []);
    });
  }

  function stopWorker(why) {
    if (worker) worker.terminate();
    worker = null; started = null; loaded = []; heapBytes = 0;
    for (const w of waiting.values()) w.reject(fail('ENGINE', why || 'stopped'));
    waiting.clear();
  }

  async function startWorker() {
    if (started) return started;
    started = (async () => {
      const source = `${await engineText()}\n${WORKER_SOURCE}`;
      const blob = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));
      worker = new Worker(blob);
      worker.onmessage = (e) => {
        const w = waiting.get(e.data.id);
        if (!w) return;
        waiting.delete(e.data.id);
        if (e.data.error) w.reject(fail('ENGINE', e.data.error));
        else { heapBytes = e.data.heap; w.resolve(e.data.out); }
      };
      worker.onerror = (e) => stopWorker(e.message);
      const m = await getManifest();
      const wasm = await bytesOf(m.engine.wasm);
      await send({ type: 'start', wasm }, [wasm]);
    })();
    started.catch(() => stopWorker('the engine did not start'));
    return started;
  }

  async function loadModels(names) {
    const extra = names.filter((n) => !loaded.includes(n));
    // wasm memory only grows: to free a model the whole worker is restarted
    if (loaded.length + extra.length > Math.max(maxModels, names.length)) stopWorker('making room');
    await startWorker();
    const m = await getManifest();
    for (const name of names) {
      if (loaded.includes(name)) { loaded = [...loaded.filter((n) => n !== name), name]; continue; }
      onProgress({ phase: 'load', loaded: 0, total: 1, file: name });
      const files = {};
      for (const [kind, f] of Object.entries(m.models[name])) files[kind] = await bytesOf(f);
      try { await send({ type: 'load', name, files, workspace }, Object.values(files)); } catch (e) { stopWorker('a model did not load'); throw e; }
      loaded.push(name);
    }
  }

  const serial = (job) => { const p = queue.then(job); queue = p.catch(() => {}); return p; };

  async function translateNow(text, from, to, opts) {
    const input = String(text || '').trim().slice(0, 500);
    const source = !from || from === 'auto' ? detect(input, opts.hint) : from;
    // same language both sides: a child typed the «other» side, so answer in Arabic (or English)
    const target = to === source ? (source === 'ar' ? 'en' : 'ar') : to;
    const names = route(source, target);
    const result = { text: '', from: source, to: target, input, flagged: false, suspect: false, ms: 0 };
    if (!input) return result;
    const need = await missing(names);
    if (need.length) {
      if (!autoDownload) throw fail('NOT_DOWNLOADED', 'download this language first', { bytes: need.reduce((n, f) => n + f.bytes, 0), from: source, to: target });
      await fetchMissing(names);
    }
    await loadModels(names);
    const rewrite = source === 'ar' && (opts.egyptian ?? egyptian);
    result.input = soften(rewrite ? rewriteEgyptian(input) : input, source);
    onProgress({ phase: 'translate', loaded: 0, total: 1 });
    const t0 = performance.now();
    result.text = await send({ type: 'translate', route: names, text: result.input });
    result.ms = performance.now() - t0;
    result.flagged = isUnsuitable(result.text, target) || isUnsuitable(input, source);
    result.suspect = looksBroken(result.input, result.text);
    onProgress({ phase: 'ready', loaded: 1, total: 1 });
    return result;
  }

  return {
    detect,
    /** opts: { hint: the language chosen on screen, egyptian: override the rewrite } */
    translate: (text, from, to, opts = {}) => serial(() => translateNow(text, from, to, opts)),
    pendingBytes: async (from, to) => (await missing(route(from, to))).reduce((n, f) => n + f.bytes, 0),
    prepare: (from, to) => serial(async () => { await fetchMissing(route(from, to)); }),
    /** Loads a direction that is ALREADY on the device, so that the first sentence does not wait; false (and no network) when it is not. */
    warm: (from, to) => serial(async () => {
      if (!(await store.get('manifest.json'))) return false;
      const names = route(from, to);
      if ((await missing(names)).length) return false;
      // both directions only where the device keeps both: a second model would otherwise push the first one out
      if (loaded.length && !names.every((n) => loaded.includes(n)) && loaded.length + names.length > maxModels) return false;
      await loadModels(names);
      return true;
    }),
    /** Frees the space of a direction (the engine stays). */
    remove: (from, to) => serial(async () => {
      stopWorker('removed');
      for (const f of (await filesFor(route(from, to))).slice(1)) await store.delete(keyOf(f));
    }),
    memoryBytes: () => heapBytes,
    dispose: () => stopWorker('disposed'),
  };
}

let shared = null;
/** Sets up the shared translator used by translate(). */
export function configure(options) { if (shared) shared.dispose(); shared = createTranslator(options); return shared; }
export function translate(text, from, to, opts) { return (shared || configure({})).translate(text, from, to, opts); }
