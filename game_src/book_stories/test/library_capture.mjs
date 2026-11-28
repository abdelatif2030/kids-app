/* library_capture.mjs — review harness for the Story Book LIBRARY screen.
   Serves the repo's assets/, opens the player with NO ?story= (library mode)
   and asserts: 8 section cards; each section shows EXACTLY its ready
   stories (post-batch-4: section 1 = 9, section 2 = 4, section 3 = 6,
   section 4 = 5, section 5 = 5, section 6 = 2, section 7 = 6,
   section 8 = 4) while pending stories stay
   hidden — never "coming soon"; back navigation
   works; opening the pilot story navigates to story mode; the in-book
   library button returns to the shelf.
   Frames land in OUT/<size>/. Run from ~/tools/recorder. */
import puppeteer from 'puppeteer';
import http from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const ROOT = process.env.HOME + '/workspace/projects/rehlaty-moss/assets';
const OUT = process.env.HOME + '/workspace/book_library_frames';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.mp3': 'audio/mpeg', '.ttf': 'font/ttf', '.css': 'text/css' };
const server = http.createServer(async (req, res) => {
  try {
    const path = normalize(join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if (!path.startsWith(ROOT) || !existsSync(path)) { res.writeHead(404); return res.end('nope'); }
    const data = await readFile(path);
    res.writeHead(200, { 'content-type': MIME[extname(path)] || 'application/octet-stream' });
    res.end(data);
  } catch { res.writeHead(500); res.end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = { errors: [], checks: [] };
const check = (name, ok, detail = '') => { results.checks.push({ name, ok, detail }); if (!ok) console.log('FAIL', name, detail); };

const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--disable-setuid-sandbox', '--enable-unsafe-swiftshader'] });

async function newPage(w, h) {
  const page = await browser.newPage();
  page.on('pageerror', (e) => results.errors.push(`pageerror ${w}x${h}: ${String(e).slice(0, 160)}`));
  page.on('console', (m) => { if (m.type() === 'error' && !m.text().startsWith('Failed to load resource')) results.errors.push(`console ${w}x${h}: ${m.text().slice(0, 160)}`); });
  page.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('favicon')) results.errors.push(`http${r.status()} ${w}x${h}: ${r.url().split('/').slice(-2).join('/')}`); });
  await page.setViewport({ width: w, height: h });
  await page.goto(`http://127.0.0.1:${PORT}/book_stories/index.html`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction(() => window.__book && window.__book.lib().cards === 8, { timeout: 20000 });
  return page;
}
const shot = async (page, dir, name) => { await page.screenshot({ path: join(dir, name + '.png') }); };

async function runSize(w, h, full) {
  const label = `${w}x${h}`;
  const dir = join(OUT, label); await mkdir(dir, { recursive: true });
  const page = await newPage(w, h);
  const lib = () => page.evaluate(() => window.__book.lib());
  let L = await lib();
  check(`8 section cards ${label}`, L.cards === 8 && L.mode === true, JSON.stringify(L));
  await sleep(400);
  await shot(page, dir, '00_sections');
  // section audit: every section shows exactly its ready stories;
  // pending stays hidden
  const EXPECT = {
    1: ['r1_01_ant', 'r1_02_hoopoe', 'r1_03_yunus', 'r1_29_elephant', 's01_thirsty_dog', 'r1_04_noah', 'r1_24_dawud', 'r1_27_saleh', 'r1_41_hummara'],
    2: ['r2_13_yusuf1', 'r2_14_yusuf2', 'r2_15_yusuf3', 'r2_16_yusuf4'],
    3: ['r3_05_ibrahim_star', 'r3_06_ibrahim_fire', 'r3_07_ibrahim_kaaba', 'r3_08_hajar_zamzam', 'r3_22_adam_names', 'r3_23_adam_tawba'],
    4: ['r4_30_ashab_alkahf', 'r4_31_luqman', 'r4_11_musa_sea', 'r4_12_musa_shuayb', 'r4_32_two_gardens'],
    5: ['r5_37_three_in_cave', 'r5_38_thorn', 'r5_39_blind_bald_leper', 'r5_40_forgiver', 'r5_50_cloud'],
    6: ['r6_42_anas', 'r6_43_ibn_abbas'],
    7: ['r7_53_wudu', 'r7_54_prayer', 'r7_55_fasting', 'r7_62_adhkar', 'r7_63_quran', 'r7_64_sadaqa'],
    8: ['r8_56_basmala', 'r8_57_salam', 'r8_58_honesty', 'r8_59_parents'],
  };
  for (const [n, exp] of Object.entries(EXPECT)) {
    await page.click(`#libGrid .libCard[data-section="${n}"]`);
    await sleep(300);
    L = await lib();
    const ids = await page.evaluate(() => [...document.querySelectorAll('#libGrid .libCard[data-story]')].map((e) => e.dataset.story).sort());
    check(`section ${n} shows exactly its ready stories ${label}`, JSON.stringify(ids) === JSON.stringify([...exp].sort()) && L.stories === exp.length && L.section === +n, `ids=${JSON.stringify(ids)} L=${JSON.stringify(L)}`);
    if (exp.length === 0) {
      const empty = await page.evaluate(() => !!document.querySelector('#libGrid .libEmpty'));
      check(`section ${n} shows empty shelf, no stories ${label}`, empty, '');
    }
    if (n === '1') {
      const title = await page.evaluate(() => document.querySelector('#libGrid .libCard[data-story="s01_thirsty_dog"] .nm')?.textContent || '');
      check(`pilot story card title ${label}`, title.includes('الكلب العطشان'), title);
      await shot(page, dir, '01_section1');
    }
    if (n === '7') await shot(page, dir, '02_section7');
    await page.click('#libBack');
    await sleep(300);
    L = await lib();
    check(`back returns to sections after s${n} ${label}`, L.cards === 8 && L.section === null, JSON.stringify(L));
  }
  if (full) {
    // open the pilot story -> story mode cover
    await page.click('#libGrid .libCard[data-section="1"]');
    await sleep(300);
    await page.click('#libGrid .libCard[data-story="s01_thirsty_dog"]');
    await page.waitForFunction(() => new URLSearchParams(location.search).get('story') === 's01_thirsty_dog' && document.getElementById('coverTitle').textContent.length > 3, { timeout: 20000 }).catch(() => {});
    const url = page.url();
    check(`story card navigates to story mode ${label}`, url.includes('story=s01_thirsty_dog'), url);
    await sleep(500);
    await shot(page, dir, '03_story_cover');
    // in-book library button returns to the shelf
    await page.click('#libBtn');
    await page.waitForFunction(() => window.__book && window.__book.lib().cards === 8, { timeout: 20000 }).catch(() => {});
    L = await lib().catch(() => null);
    check(`lib button returns to library ${label}`, !!L && L.mode === true && L.cards === 8, JSON.stringify(L));
    await shot(page, dir, '04_back_to_library');
  }
  await page.close();
}

await runSize(1366, 1024, true);
await runSize(844, 390, false);
await runSize(1024, 768, false);
await runSize(390, 844, false);

await browser.close();
server.close();
const failed = results.checks.filter((c) => !c.ok);
console.log(`\n==== ${results.checks.length - failed.length}/${results.checks.length} checks passed; ${results.errors.length} page errors ====`);
for (const e of results.errors.slice(0, 12)) console.log('ERR:', e);
await writeFile(join(OUT, 'results.json'), JSON.stringify(results, null, 1));
process.exit(failed.length || results.errors.length ? 1 : 0);
