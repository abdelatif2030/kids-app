/* capture90.mjs — review harness for the 90-collection pilot player.
   Serves the repo's assets/, drives book_stories_90 in headless Chrome,
   captures frames (cover / every page mid-writing / end) at 1366x1024,
   plus spot frames at 1024x768, 844x390 and portrait 390x844, and asserts:
   word-sync mouth animation (.talking on the right character), word SFX
   firing, song mode on chant pages, and the interactive choice flow
   (both paths + merge). Run from ~/tools/recorder (puppeteer lives there).
   Usage: node capture90.mjs [storyId ...]   (default: all 5 pilots) */
import { createRequire } from 'node:module';
import http from 'node:http';
let puppeteer;
try { puppeteer = (await import('puppeteer')).default; }
catch { puppeteer = createRequire(join(process.env.HOME, 'tools/recorder/package.json'))('puppeteer'); }
import { readFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const ROOT = process.env.HOME + '/workspace/projects/rehlaty-moss/assets';
const OUT = process.env.HOME + '/workspace/book90_review_frames';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.mp3': 'audio/mpeg', '.ttf': 'font/ttf', '.css': 'text/css' };
const server = http.createServer(async (req, res) => {
  try {
    const path = normalize(join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if (!path.startsWith(ROOT) || !existsSync(path)) { res.writeHead(404); return res.end('nope'); }
    const data = await readFile(path);
    const range = req.headers.range;
    if (range) {
      const m = /bytes=(\d+)-(\d*)/.exec(range);
      if (m) {
        const start = +m[1], end = m[2] ? Math.min(+m[2], data.length - 1) : data.length - 1;
        res.writeHead(206, { 'content-type': MIME[extname(path)] || 'application/octet-stream', 'content-range': `bytes ${start}-${end}/${data.length}`, 'accept-ranges': 'bytes', 'content-length': end - start + 1 });
        return res.end(data.subarray(start, end + 1));
      }
    }
    res.writeHead(200, { 'content-type': MIME[extname(path)] || 'application/octet-stream', 'accept-ranges': 'bytes' });
    res.end(data);
  } catch { res.writeHead(500); res.end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const STORIES = process.argv.slice(2).length ? process.argv.slice(2)
  : ['a1_lion_mouse', 'a1_chicks_chant', 'a1_rapunzel', 'a8_drop_water', 'a8_choose_forest'];
const results = { errors: [], checks: [] };
const check = (name, ok, detail = '') => { results.checks.push({ name, ok, detail }); if (!ok) console.log('FAIL', name, detail); };

const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--disable-setuid-sandbox', '--autoplay-policy=no-user-gesture-required', '--enable-unsafe-swiftshader'] });

async function openStory(page, id) {
  await page.goto(`http://127.0.0.1:${PORT}/book_stories_90/index.html?story=${id}`, { waitUntil: 'networkidle0', timeout: 30000 });
  await page.waitForFunction(() => window.__book && window.__book.S.story, { timeout: 10000 });
  await page.evaluate(() => {
    window.__sfxLog = [];
    const _sfx = AU.sfx.bind(AU);
    AU.sfx = (k) => { window.__sfxLog.push(k); return _sfx(k); };
  });
  await page.evaluate(() => window.__book.start());
  await sleep(500);
}

for (const id of STORIES) {
  const story = JSON.parse(await readFile(join(ROOT, 'book_stories_90', id, 'story.json'), 'utf8'));
  const dir = join(OUT, id, '1366x1024');
  await mkdir(dir, { recursive: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 1366, height: 1024 });
  page.on('pageerror', (e) => results.errors.push(`${id}: ${e.message}`));
  await openStory(page, id);
  await page.screenshot({ path: join(dir, 'cover.png') });
  // every page at mid-writing
  for (let i = 0; i < story.pages.length; i++) {
    const pg = story.pages[i];
    await page.evaluate((idx) => window.__book.enterPage(idx), i);
    await sleep(250);
    await page.evaluate((ms) => window.__book.seekTo(ms), Math.floor(pg.durationMs / 2));
    await sleep(420);
    await page.screenshot({ path: join(dir, `${pg.id}.png`) });
    const hasSvg = await page.evaluate(() => !!document.querySelector('#artHalf svg'));
    check(`${id}/${pg.id} art renders`, hasSvg);
  }
  // end screen
  await page.evaluate((n) => window.__book.enterPage(n - 1), story.pages.length);
  await page.evaluate((ms) => window.__book.seekTo(ms), story.pages.at(-1).durationMs + 500);
  await sleep(1500);
  const endShown = await page.evaluate(() => !document.getElementById('endScreen').classList.contains('hidden'));
  check(`${id} end screen shows`, endShown);
  await page.screenshot({ path: join(dir, 'end.png') });
  await page.evaluate(() => {
    document.getElementById('endScreen').classList.add('hidden');
    window.__book.S.screen = 'book';
  });

  /* ---- talk assertions: seek into each talk range, the right mouth moves */
  for (let i = 0; i < story.pages.length; i++) {
    const pg = story.pages[i];
    if (!pg.talk) continue;
    for (const r of pg.talk) {
      await page.evaluate((idx) => window.__book.enterPage(idx), i);
      await sleep(200);
      const midWord = pg.words[Math.floor((r.from + r.to) / 2)];
      await page.evaluate((ms) => window.__book.seekTo(ms), midWord.start + 60);
      await sleep(380);
      const talking = await page.evaluate(() => window.__book90.state().talking);
      check(`${id}/${pg.id} mouth:${r.who} talks`, talking.includes(r.who), `talking=${JSON.stringify(talking)}`);
    }
  }
  /* ---- sfx assertions: play a page with sfx from 0, collect fired kinds */
  for (let i = 0; i < story.pages.length; i++) {
    const pg = story.pages[i];
    if (!pg.sfx) continue;
    await page.evaluate(() => {
      window.__book.setPlaying(false);
      document.getElementById('endScreen').classList.add('hidden');
      window.__book.S.screen = 'book';
    });
    // wait out any in-flight page flip before entering
    await page.waitForFunction(() => !window.__book.S.flipping, { timeout: 6000 }).catch(() => {});
    await page.evaluate((idx) => window.__book.enterPage(idx), i);
    await page.evaluate(() => { window.__sfxLog = []; window.__book.setPlaying(true); });
    const want = [...new Set(pg.sfx.map((s) => s.kind))];
    const t0 = Date.now();
    let got = [];
    while (Date.now() - t0 < Math.min(pg.durationMs + 10000, 55000)) {
      got = await page.evaluate(() => window.__sfxLog);
      if (want.every((k) => got.includes(k))) break;
      await sleep(400);
    }
    check(`${id}/${pg.id} sfx ${want.join(',')}`, want.every((k) => got.includes(k)), `got=${JSON.stringify(got)}`);
    await page.evaluate(() => window.__book.setPlaying(false));
  }
  /* ---- song mode */
  if (story.song) {
    await page.evaluate((idx) => window.__book.enterPage(idx), 1);
    await sleep(400);
    const song = await page.evaluate(() => window.__book90.state().song);
    check(`${id} song mode on`, song === true);
  }
  /* ---- other sizes: cover + one character page */
  for (const [w, h] of [[1024, 768], [844, 390], [390, 844]]) {
    const d2 = join(OUT, id, `${w}x${h}`);
    await mkdir(d2, { recursive: true });
    await page.setViewport({ width: w, height: h });
    await page.evaluate((idx) => window.__book.enterPage(idx), 1);
    await sleep(250);
    await page.evaluate((ms) => window.__book.seekTo(ms), Math.floor(story.pages[1].durationMs / 2));
    await sleep(400);
    await page.screenshot({ path: join(d2, 'p01.png') });
  }
  await page.close();
}

/* ---- interactive flow: both paths + merge (a8_choose_forest) ---- */
{
  const id = 'a8_choose_forest';
  const page = await browser.newPage();
  await page.setViewport({ width: 1366, height: 1024 });
  page.on('pageerror', (e) => results.errors.push(`${id}-flow: ${e.message}`));
  await openStory(page, id);
  const story = JSON.parse(await readFile(join(ROOT, 'book_stories_90', id, 'story.json'), 'utf8'));
  const idx = (pid) => story.pages.findIndex((p) => p.id === pid);
  const waitFor = async (fn, timeout = 6000) => {
    const t0 = Date.now();
    while (Date.now() - t0 < timeout) { if (await page.evaluate(fn)) return true; await sleep(300); }
    return false;
  };
  for (const [btn, expectPage, mergeFrom] of [[1, 'p07', 'p08'], [0, 'p05', 'p06']]) {
    await page.evaluate((i) => window.__book.enterPage(i).then(() => window.__book.setPlaying(true)), idx('p04'));
    await page.evaluate((ms) => window.__book.seekTo(ms), story.pages[idx('p04')].durationMs + 500);
    const open = await waitFor(() => window.__book90.state().choiceOpen, 6000);
    check(`forest choice opens (btn ${btn})`, open === true);
    if (!open) continue;
    await page.click('#choiceBtn' + btn);
    const landed = await page.waitForFunction((e) => window.__book.state().page === e, { timeout: 5000 }, idx(expectPage)).then(() => true).catch(() => false);
    const cur = await page.evaluate(() => window.__book.state().page);
    check(`forest path -> ${expectPage}`, cur === idx(expectPage), `page=${cur} waited=${landed}`);
    // play the path's last page to its end: must merge to p09 via page.next
    await page.evaluate((i) => window.__book.enterPage(i).then(() => window.__book.setPlaying(true)), idx(mergeFrom));
    await page.evaluate((ms) => window.__book.seekTo(ms), story.pages[idx(mergeFrom)].durationMs + 500);
    await page.waitForFunction((e) => window.__book.state().page === e, { timeout: 8000 }, idx('p09')).then(() => true).catch(() => false);
    const merged = await page.evaluate(() => window.__book.state().page);
    check(`forest ${mergeFrom} merges -> p09`, merged === idx('p09'), `page=${merged}`);
  }
  await page.close();
}

console.log(JSON.stringify({ errors: results.errors, passed: results.checks.filter((c) => c.ok).length, failed: results.checks.filter((c) => !c.ok) }, null, 1));
await browser.close();
server.close();
