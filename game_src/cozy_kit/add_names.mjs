// After a build: append the English-name helper (bilingual.js) to each game the package writes, with every
// { ar, en } pair found in the game's own sources. Usage (from a game package): node ../cozy_kit/add_names.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const kit = path.dirname(fileURLToPath(import.meta.url));
const scripts = JSON.parse(fs.readFileSync('package.json', 'utf8')).scripts;
const outs = new Set();
for (const s of Object.values(scripts)) for (const m of s.matchAll(/(\.\.\/\.\.\/assets\/games\/[\w/.-]+?\.js)\b/g)) outs.add(m[1]);

const files = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(js|mjs|json)$/.test(e.name) && !/^(i18n|ui)\./.test(e.name)) files.push(p); } };
walk('src');

const pairs = {};
const Q = `(?:'((?:\\\\.|[^'\\\\\\n])*)'|"((?:\\\\.|[^"\\\\\\n])*)")`;
const re = new RegExp(`\\bar"?\\s*:\\s*${Q}\\s*,\\s*"?en"?\\s*:\\s*${Q}`, 'g');
const pair = new RegExp(`\\b(?:name|title)"?\\s*:\\s*\\[\\s*${Q}\\s*,\\s*${Q}\\s*\\]`, 'g');
const clean = (s) => s.replace(/\\(['"\\])/g, '$1').trim();
for (const f of files) {
  const text = fs.readFileSync(f, 'utf8');
  for (const m of [...text.matchAll(re), ...text.matchAll(pair)]) {
    const ar = clean(m[1] ?? m[2]), en = clean(m[3] ?? m[4]);
    // names only: sentences and facts stay as they are
    if (ar.length >= 3 && ar.length <= 40 && en.length >= 2 && en.length <= 44 && !/[.!?؟{]\s*$|\$\{/.test(ar)) pairs[ar] = en;
  }
}

const MARK = '\n/*names*/';
const helper = fs.readFileSync(path.join(kit, 'bilingual.js'), 'utf8').replace(/^\/\/.*\r?\n/gm, '').trim();
for (const out of outs) {
  if (!fs.existsSync(out)) continue;
  const code = fs.readFileSync(out, 'utf8').split(MARK)[0];
  const n = Object.keys(pairs).length;
  fs.writeFileSync(out, n ? `${code}${MARK};${helper}(${JSON.stringify(pairs)});\n` : code);
  console.log(`${out}: ${n} names`);
}
