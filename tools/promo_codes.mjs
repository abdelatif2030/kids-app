#!/usr/bin/env node
// Promo code generator for Rehlaty (docs/PROMO_CODES.md). No dependencies beyond node:crypto / node:fs.
//
//   node tools/promo_codes.mjs generate --count 50 --kind free_days --days 30 --uses 1 --expires 2027-03-01 --label early-users [--out promo_batch_early-users.csv]
//   node tools/promo_codes.mjs revoke --label early-users [--undo]
//   node tools/promo_codes.mjs list
//
// Plain codes go ONLY to the CSV (default tools/promo_out/promo_batch_<label>.csv, git-ignored). assets/promo/promo_hashes.json
// receives only salted SHA-256 hashes + the batch rules. Hash = sha256(salt + ":" + CODE without dashes, upper case).
import { randomBytes, randomInt, createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const HASHES = resolve(ROOT, 'assets/promo/promo_hashes.json');
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no I, L, O, 0, 1
const hashOf = (salt, code) => createHash('sha256').update(`${salt}:${code}`).digest('hex');
const group = (c) => `${c.slice(0, 4)}-${c.slice(4, 8)}-${c.slice(8, 12)}`;

function args(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith('--')) continue;
    const k = argv[i].slice(2);
    const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
    o[k] = v;
  }
  return o;
}
const die = (m) => { console.error('Error: ' + m); process.exit(1); };
const load = () => (existsSync(HASHES) ? JSON.parse(readFileSync(HASHES, 'utf8')) : { version: 1, batches: [] });
const save = (d) => { mkdirSync(dirname(HASHES), { recursive: true }); writeFileSync(HASHES, JSON.stringify(d, null, 1) + '\n'); };
const intArg = (v, name, min) => { const n = Number(v); if (!Number.isInteger(n) || n < min) die(`--${name} must be an integer >= ${min}`); return n; };

export function makeCode() {
  let c = '';
  for (let i = 0; i < 12; i++) c += ALPHABET[randomInt(ALPHABET.length)];
  return c;
}

const [cmd, ...rest] = process.argv.slice(2);
const a = args(rest);

if (cmd === 'generate') {
  const count = intArg(a.count, 'count', 1);
  if (count > 5000) die('--count is at most 5000 per batch');
  const kind = a.kind ?? 'free_days';
  if (kind !== 'free_days') die('only --kind free_days exists');
  const days = intArg(a.days, 'days', 1);
  const uses = intArg(a.uses ?? 1, 'uses', 1);
  const label = typeof a.label === 'string' ? a.label : die('--label is required');
  if (!/^[a-z0-9][a-z0-9_-]{0,40}$/i.test(label)) die('--label: letters, digits, - and _ only');
  let expires = null;
  if (a.expires) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(a.expires) || Number.isNaN(Date.parse(a.expires))) die('--expires must be YYYY-MM-DD');
    expires = a.expires;
  }
  const data = load();
  if (data.batches.some((b) => b.label === label)) die(`a batch labelled "${label}" already exists (use another label or revoke it)`);
  const salt = randomBytes(12).toString('hex');
  const codes = new Set();
  while (codes.size < count) codes.add(makeCode());
  const list = [...codes];
  data.batches.push({
    label, salt, kind, days, maxUses: uses, expires, revoked: false, createdAt: new Date().toISOString().slice(0, 10),
    hashes: list.map((c) => hashOf(salt, c)),
  });
  save(data);
  const out = typeof a.out === 'string' ? resolve(a.out) : resolve(ROOT, 'tools/promo_out', `promo_batch_${label}.csv`);
  mkdirSync(dirname(out), { recursive: true });
  const rows = ['code,label,kind,days,uses_per_device,expires', ...list.map((c) => `${group(c)},${label},${kind},${days},${uses},${expires ?? ''}`)];
  writeFileSync(out, rows.join('\n') + '\n');
  console.log(`Batch "${label}": ${count} codes, ${days} free days, ${uses} use(s) per device, expires ${expires ?? 'never'}.`);
  console.log(`Plain codes: ${out}  (keep private; never commit)`);
  console.log(`Hashes only: ${HASHES}  (ship this with the next app build)`);
} else if (cmd === 'revoke') {
  const label = typeof a.label === 'string' ? a.label : die('--label is required');
  const data = load();
  const b = data.batches.find((x) => x.label === label);
  if (!b) die(`no batch labelled "${label}"`);
  b.revoked = a.undo ? false : true;
  save(data);
  console.log(`Batch "${label}" is now ${b.revoked ? 'REVOKED' : 'active again'}. Ship a new app build for it to take effect.`);
} else if (cmd === 'list') {
  const data = load();
  if (!data.batches.length) console.log('No batches.');
  for (const b of data.batches) console.log(`${b.label}: ${b.hashes.length} codes, ${b.days} days, ${b.maxUses} use(s)/device, expires ${b.expires ?? 'never'}, ${b.revoked ? 'REVOKED' : 'active'}`);
} else {
  console.log('Usage: node tools/promo_codes.mjs generate|revoke|list  (see docs/PROMO_CODES.md)');
  process.exit(cmd ? 1 : 0);
}
