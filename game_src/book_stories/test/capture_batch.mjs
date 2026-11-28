/* capture_batch.mjs — frame capture + behaviour checks for PENDING batch
   stories (no narration clips yet: the player must run in silent/estimated
   mode). For every story × size: real click on «ابدأ الحكاية», then every
   page is captured fully-written (all words shown — the proofreading frame)
   and, at the largest size, mid-writing too. Asserts: page/word sync at the
   estimated timings, no page errors (mp3 404s are EXPECTED and ignored),
   cover shows the story title, end screen shows the story's own endText.
   Run from ~/tools/recorder (puppeteer lives there):
     node capture_batch.mjs [storyId ...]   (default: all batch-1 stories) */
import puppeteer from 'puppeteer';
import http from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const ROOT = process.env.HOME + '/workspace/projects/rehlaty-moss/assets';
const OUT = process.env.BOOK_FRAMES_OUT || process.env.HOME + '/workspace/book_batch1_frames';
const ALL = ['r1_01_ant', 'r1_02_hoopoe', 'r1_03_yunus', 'r1_29_elephant',
  'r4_30_ashab_alkahf', 'r4_31_luqman', 'r5_37_three_in_cave', 'r5_38_thorn',
  'r5_39_blind_bald_leper', 'r6_42_anas'];
const STORIES = process.argv.slice(2).length ? process.argv.slice(2) : ALL;
const SIZES = [[844, 390], [1024, 768], [1366, 1024], [390, 844]];
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.mp3': 'audio/mpeg', '.ttf': 'font/ttf', '.css': 'text/css' };
const server = http.createServer(async (req, res) => {
  try {
    const path = normalize(join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if (!path.startsWith(ROOT) || !existsSync(path)) { res.writeHead(404); return res.end('nope'); }
    const data = await readFile(path);
    res.writeHead(200, { 'content-type': MIME[extname(path)] || 'application/octet-stream', 'accept-ranges': 'bytes' });
    res.end(data);
  } catch { res.writeHead(500); res.end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = { errors: [], checks: [], stories: {} };
const check = (name, ok, detail = '') => { results.checks.push({ name, ok, detail }); if (!ok) console.log('FAIL', name, detail); };

const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--disable-setuid-sandbox', '--autoplay-policy=no-user-gesture-required', '--enable-unsafe-swiftshader'] });

for (const sid of STORIES) {
  const story = JSON.parse(await readFile(join(ROOT, 'book_stories', sid, 'story.json'), 'utf8'));
  results.stories[sid] = { pages: story.pages.length };
  for (const [w, h] of SIZES) {
    const label = `${w}x${h}`;
    const dir = join(OUT, sid, label); await mkdir(dir, { recursive: true });
    const page = await browser.newPage();
    page.on('pageerror', (e) => results.errors.push(`pageerror ${sid} ${label}: ${String(e).slice(0, 160)}`));
    page.on('console', (m) => { if (m.type() === 'error' && !m.text().startsWith('Failed to load resource')) results.errors.push(`console ${sid} ${label}: ${m.text().slice(0, 160)}`); });
    page.on('response', (r) => { if (r.status() >= 400 && !r.url().endsWith('.mp3') && !r.url().includes('favicon')) results.errors.push(`http${r.status()} ${sid} ${label}: ${r.url().split('/').slice(-2).join('/')}`); });
    await page.setViewport({ width: w, height: h });
    await page.goto(`http://127.0.0.1:${PORT}/book_stories/index.html?story=${sid}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForFunction(() => window.__book && document.getElementById('coverTitle').textContent.length > 2, { timeout: 20000 });
    await sleep(500);
    const coverTitle = await page.evaluate(() => document.getElementById('coverTitle').textContent);
    check(`cover title ${sid} ${label}`, coverTitle === story.title, coverTitle);
    await page.screenshot({ path: join(dir, '00_cover.png') });
    await page.click('#startBtn');
    await sleep(500);
    let st = await page.evaluate(() => window.__book.state());
    check(`silent mode ${sid} ${label}`, st.screen === 'book' && st.audioOk === false, JSON.stringify(st));
    await page.evaluate(() => window.__book.setPlaying(false));
    for (let i = 0; i < story.pages.length; i++) {
      const pg = story.pages[i];
      await page.evaluate(async (idx) => { await window.__book.enterPage(idx); }, i);
      await sleep(200);
      // mid-writing frame (largest size only)
      if (w === 1366) {
        await page.evaluate((ms) => window.__book.seekTo(ms), Math.floor(pg.durationMs * 0.55));
        await sleep(120);
        await page.screenshot({ path: join(dir, `p${i}_mid.png`) });
      }
      // fully-written frame: every word shown, last word current
      await page.evaluate((ms) => window.__book.seekTo(ms), pg.durationMs - 10);
      await sleep(120);
      st = await page.evaluate(() => window.__book.state());
      check(`full text ${sid} ${label} p${i}`, st.shown === st.total && st.curWord === st.total - 1,
        `shown=${st.shown}/${st.total} cur=${st.curWord}`);
      await page.screenshot({ path: join(dir, `p${i}_full.png`) });
    }
    // end screen carries THIS story's moral + art
    await page.evaluate(async () => { const n = window.__book.S.story.pages.length; await window.__book.enterPage(n - 1); window.__book.setPlaying(true); window.__book.seekTo(window.__book.S.story.pages[n - 1].durationMs - 500); });
    await page.waitForFunction(() => window.__book.state().screen === 'end', { timeout: 9000 }).catch(() => {});
    st = await page.evaluate(() => window.__book.state());
    check(`end screen ${sid} ${label}`, st.screen === 'end', JSON.stringify(st));
    const endTxt = await page.evaluate(() => document.getElementById('endText').textContent);
    check(`end text ${sid} ${label}`, endTxt === story.endText, endTxt);
    await page.screenshot({ path: join(dir, '99_end.png') });
    await page.close();
  }
  console.log('done', sid);
}

await browser.close();
server.close();
const failed = results.checks.filter((c) => !c.ok);
console.log(`\n==== ${results.checks.length - failed.length}/${results.checks.length} checks passed; ${results.errors.length} page errors ====`);
for (const e of results.errors.slice(0, 12)) console.log('ERR:', e);
await writeFile(join(OUT, 'results.json'), JSON.stringify(results, null, 1));
process.exit(failed.length || results.errors.length ? 1 : 0);
