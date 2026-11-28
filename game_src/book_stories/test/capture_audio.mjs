/* capture_audio.mjs — AUDIO-mode harness for batch stories whose narration
   clips have arrived (real, audio-analyzed timings). Sibling of
   capture_batch.mjs (which covers the silent/estimated mode used while a
   story is pending). For every story: real click on «ابدأ الحكاية», then
   EVERY page is verified against the shipped story.json —
     · the page's mp3 is actually requested and served (HTTP 200),
     · deterministic seeks: the highlighted word matches the real timings,
     · a real-time pass: the live audio clock advances and the words track
       it (the narrator element is genuinely playing, not paused),
     · page turns (flip forward/back with the curl leaf mid-turn),
     · the end screen shows THIS story's endText and a rendered endArt.
   Sizes: 1366x1024 + 844x390 for all stories, 390x844 portrait spot-check
   for the stories named in PORTRAIT. 0 page errors allowed; an mp3 404 is
   an error here (unlike silent mode). Run from ~/tools/recorder:
     node capture_audio.mjs [storyId ...]   (default: all batch-1 stories) */
import puppeteer from 'puppeteer';
import http from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const ROOT = process.env.HOME + '/workspace/projects/rehlaty-moss/assets';
const OUT = process.env.HOME + '/workspace/book_batch1_audio_frames';
const ALL = ['r1_01_ant', 'r1_02_hoopoe', 'r1_03_yunus', 'r1_29_elephant',
  'r4_30_ashab_alkahf', 'r4_31_luqman', 'r5_37_three_in_cave', 'r5_38_thorn',
  'r5_39_blind_bald_leper', 'r6_42_anas'];
const PORTRAIT = ['r1_01_ant', 'r5_39_blind_bald_leper'];
const STORIES = process.argv.slice(2).length ? process.argv.slice(2) : ALL;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.mp3': 'audio/mpeg', '.ttf': 'font/ttf', '.css': 'text/css' };
const server = http.createServer(async (req, res) => {
  try {
    const path = normalize(join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if (!path.startsWith(ROOT) || !existsSync(path)) { res.writeHead(404); return res.end('nope'); }
    const data = await readFile(path);
    const range = req.headers.range; // media seeking needs Range support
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
const results = { errors: [], checks: [], stories: {} };
const check = (name, ok, detail = '') => { results.checks.push({ name, ok, detail }); if (!ok) console.log('FAIL', name, detail); };

const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--disable-setuid-sandbox', '--autoplay-policy=no-user-gesture-required', '--enable-unsafe-swiftshader'] });

async function runStory(sid, w, h, full) {
  const label = `${w}x${h}`;
  const story = JSON.parse(await readFile(join(ROOT, 'book_stories', sid, 'story.json'), 'utf8'));
  const dir = join(OUT, sid, label); await mkdir(dir, { recursive: true });
  const mp3Status = {};
  const page = await browser.newPage();
  page.on('pageerror', (e) => results.errors.push(`pageerror ${sid} ${label}: ${String(e).slice(0, 160)}`));
  page.on('console', (m) => { if (m.type() === 'error' && !m.text().startsWith('Failed to load resource')) results.errors.push(`console ${sid} ${label}: ${m.text().slice(0, 160)}`); });
  page.on('requestfailed', (r) => { const t = r.failure()?.errorText || ''; if (!t.includes('ERR_ABORTED')) results.errors.push(`reqfail ${sid} ${label}: ${r.url().split('/').pop()} ${t}`); });
  page.on('response', (r) => { const u = r.url(); if (u.endsWith('.mp3')) mp3Status[u.split('/').pop()] = r.status(); if (r.status() >= 400 && !u.includes('favicon')) results.errors.push(`http${r.status()} ${sid} ${label}: ${u.split('/').slice(-2).join('/')}`); });
  await page.setViewport({ width: w, height: h });
  await page.goto(`http://127.0.0.1:${PORT}/book_stories/index.html?story=${sid}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction(() => window.__book && document.getElementById('coverTitle').textContent.length > 2, { timeout: 20000 });
  await sleep(500);
  const coverTitle = await page.evaluate(() => document.getElementById('coverTitle').textContent);
  check(`cover title ${sid} ${label}`, coverTitle === story.title, coverTitle);
  await page.screenshot({ path: join(dir, '00_cover.png') });
  await page.click('#startBtn');
  await sleep(900);
  let st = await page.evaluate(() => window.__book.state());
  check(`start enters book ${sid} ${label}`, st.screen === 'book' && st.page === 0, JSON.stringify(st));
  check(`audio active ${sid} ${label}`, st.audioOk === true, JSON.stringify(st));
  const expectedCur = (pi, t) => { const ws = story.pages[pi].words; let c = -1; for (let i = 0; i < ws.length; i++) { if (t >= ws[i].start) c = i; else break; } return c; };
  // deterministic sync pass over EVERY page (paused; seek applies timings)
  await page.evaluate(() => window.__book.setPlaying(false));
  const fracs = full ? [0.12, 0.5, 0.88] : [0.5];
  for (let i = 0; i < story.pages.length; i++) {
    const pg = story.pages[i];
    await page.evaluate(async (idx) => { await window.__book.enterPage(idx); }, i);
    await sleep(250);
    check(`mp3 served ${sid} ${label} p${i}`, mp3Status[pg.audio] === 200 || mp3Status[pg.audio] === 206, `${pg.audio} -> ${mp3Status[pg.audio]}`);
    for (const f of fracs) {
      const t = Math.floor(pg.durationMs * f);
      await page.evaluate((ms) => window.__book.seekTo(ms), t);
      await sleep(120);
      st = await page.evaluate(() => window.__book.state());
      const exp = expectedCur(i, t);
      check(`sync ${sid} ${label} p${i} @${f}`, Math.abs(st.curWord - exp) <= 1, `cur=${st.curWord} expected=${exp} shown=${st.shown}/${st.total}`);
    }
    await page.evaluate((ms) => window.__book.seekTo(ms), pg.durationMs - 10);
    await sleep(120);
    st = await page.evaluate(() => window.__book.state());
    check(`full text ${sid} ${label} p${i}`, st.shown === st.total && st.curWord === st.total - 1, `shown=${st.shown}/${st.total} cur=${st.curWord}`);
    if (full) await page.screenshot({ path: join(dir, `p${i}_full.png`) });
  }
  if (full) {
    // real-time pass: the live audio clock advances and words track it
    await page.evaluate(async () => { await window.__book.enterPage(1); window.__book.setPlaying(true); });
    await sleep(1200);
    const rt1 = await page.evaluate(() => { const n = document.getElementById('narrator'); return { ct: n.currentTime * 1000, cur: window.__book.state().curWord, paused: n.paused, rs: n.readyState }; });
    await sleep(2000);
    const rt2 = await page.evaluate(() => { const n = document.getElementById('narrator'); return { ct: n.currentTime * 1000, cur: window.__book.state().curWord, paused: n.paused, rs: n.readyState }; });
    // "Playing" = element unpaused, buffered, and its media clock advancing.
    // The advance is NOT compared 1:1 to wall time: in headless Chrome on a
    // CPU-throttled box a BARE Audio element (no player code) also advances
    // at ~0.5x wall speed (verified by probe) — an environment artifact.
    // Sync correctness is asserted ct-relative by the two checks below,
    // the same standard as the pilot harness. 0.25x is the stuck-floor.
    check(`realtime playing ${sid} ${label}`, rt1.paused === false && rt1.rs >= 2 && rt2.ct - rt1.ct > 500, `rt1=${JSON.stringify(rt1)} rt2=${JSON.stringify(rt2)}`);
    check(`realtime sync ${sid} ${label} a`, Math.abs(rt1.cur - expectedCur(1, rt1.ct)) <= 1, `ct=${Math.round(rt1.ct)} cur=${rt1.cur} exp=${expectedCur(1, rt1.ct)}`);
    check(`realtime sync ${sid} ${label} b`, Math.abs(rt2.cur - expectedCur(1, rt2.ct)) <= 1 && rt2.cur > rt1.cur, `ct=${Math.round(rt2.ct)} cur=${rt2.cur} exp=${expectedCur(1, rt2.ct)}`);
    await page.evaluate(() => window.__book.setPlaying(false));
    // page turns: flip forward (curl leaf mid-turn) and back
    await page.evaluate(async () => { await window.__book.enterPage(2); });
    await sleep(400);
    await page.evaluate(() => { window.__book.holdFlip(true); window.__book.flipTo(3, 1); });
    await sleep(650);
    const leaf = await page.evaluate(() => !!document.querySelector('.leaf'));
    check(`flip leaf present mid-turn ${sid} ${label}`, leaf);
    await page.evaluate(() => window.__book.holdFlip(false));
    await page.waitForFunction(() => window.__book.state().page === 3, { timeout: 5000 }).catch(() => {});
    st = await page.evaluate(() => window.__book.state());
    check(`flip lands on next page ${sid} ${label}`, st.page === 3, `page=${st.page}`);
    await page.evaluate(() => window.__book.flipTo(2, -1));
    await page.waitForFunction(() => window.__book.state().page === 2, { timeout: 5000 }).catch(() => {});
    st = await page.evaluate(() => window.__book.state());
    check(`prev flip returns ${sid} ${label}`, st.page === 2, `page=${st.page}`);
  }
  // end screen: play the last page out from near the end
  await page.evaluate(async () => { const n = window.__book.S.story.pages.length; await window.__book.enterPage(n - 1); window.__book.setPlaying(true); window.__book.seekTo(window.__book.S.story.pages[n - 1].durationMs - 600); });
  await page.waitForFunction(() => window.__book.state().screen === 'end', { timeout: 9000 }).catch(() => {});
  st = await page.evaluate(() => window.__book.state());
  check(`end screen ${sid} ${label}`, st.screen === 'end', JSON.stringify(st));
  const endTxt = await page.evaluate(() => document.getElementById('endText').textContent);
  check(`end text ${sid} ${label}`, endTxt === story.endText, endTxt);
  const endArtLen = await page.evaluate(() => document.getElementById('endArt').innerHTML.length);
  check(`end art rendered ${sid} ${label} (${story.endArt})`, endArtLen > 200, `innerHTML len=${endArtLen}`);
  await page.screenshot({ path: join(dir, '99_end.png') });
  await page.close();
  results.stories[sid] = results.stories[sid] || { pages: story.pages.length };
  console.log('done', sid, label);
}

for (const sid of STORIES) {
  await runStory(sid, 1366, 1024, true);
  await runStory(sid, 844, 390, false);
  if (PORTRAIT.includes(sid)) await runStory(sid, 390, 844, false);
}

await browser.close();
server.close();
const failed = results.checks.filter((c) => !c.ok);
console.log(`\n==== ${results.checks.length - failed.length}/${results.checks.length} checks passed; ${results.errors.length} page errors ====`);
for (const e of results.errors.slice(0, 12)) console.log('ERR:', e);
await writeFile(join(OUT, 'results.json'), JSON.stringify(results, null, 1));
process.exit(failed.length || results.errors.length ? 1 : 0);
