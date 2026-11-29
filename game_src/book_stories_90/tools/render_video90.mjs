#!/usr/bin/env node
/* render_video90.mjs — render a 90-collection story as ONE viewable MP4 video.
 *
 * The video is the book experience rendered faithfully: the real player
 * (assets/book_stories/index.html?video=1) is driven deterministically —
 * every page is stepped through its REAL audio-analyzed word timings, so
 * words light up exactly with the narration, the illustration follows the
 * narration beats (story.json `beats`), and page turns are the book's own
 * curl flip. The soundtrack is the story's original narration mp3s,
 * concatenated with the same pauses the timeline shows.
 *
 * Usage:
 *   node render_video.mjs <story_id> <out.mp4> [--fps 10] [--width 1280] [--height 720]
 * Needs puppeteer (resolved from ~/tools/recorder, like the review
 * harnesses) and ffmpeg/ffprobe on PATH. Frames are rendered at 1280x720
 * by default; the audio/video timelines are built from ONE segment table
 * and asserted equal before muxing.
 */
import { createRequire } from 'node:module';
import http from 'node:http';
import { readFile, mkdir, writeFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize, dirname } from 'node:path';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';

let puppeteer;
try { puppeteer = (await import('puppeteer')).default; }
catch { puppeteer = createRequire(join(process.env.HOME, 'tools/recorder/package.json'))('puppeteer'); }

const args = process.argv.slice(2);
const STORY_ID = args[0];
const OUT = args[1];
if (!STORY_ID || !OUT) { console.error('usage: node render_video.mjs <story_id> <out.mp4>'); process.exit(2); }
const opt = (name, dflt) => { const i = args.indexOf(name); return i > -1 ? +args[i + 1] : dflt; };
const FPS = opt('--fps', 10), W = opt('--width', 1280), H = opt('--height', 720);
const STEP = 1000 / FPS;
/* timeline constants (seconds) — the pauses a viewer of the book feels */
const COVER_HOLD = 1.5;   // cover screen before the story starts
const PAGE_HOLD = 0.85;   // beat of stillness after a page's narration ends
const END_GAP = 1.0;      // the player's own pause before the end screen
const END_HOLD = 3.5;     // end screen hold

const ROOT = join(process.env.HOME, 'workspace/projects/rehlaty-moss/assets');
const STORY_DIR = join(ROOT, 'book_stories_90', STORY_ID);
const story = JSON.parse(await readFile(join(STORY_DIR, 'story.json'), 'utf8'));
const WORK = join(tmpdir(), `book90_video_${STORY_ID}_${Date.now()}`);
await mkdir(WORK, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- static server for the repo assets (Range = media seeks) ---------- */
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

/* ---------- frame capture ---------- */
const frames = []; // {file, dur} — the video timeline
let shotN = 0;
const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--disable-setuid-sandbox', '--autoplay-policy=no-user-gesture-required', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
const pageErrors = [];
page.on('pageerror', (e) => pageErrors.push(String(e).slice(0, 200)));
await page.setViewport({ width: W, height: H });
await page.goto(`http://127.0.0.1:${PORT}/book_stories_90/index.html?story=${STORY_ID}&video=1`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => window.__book && document.getElementById('coverTitle').textContent.length > 2, { timeout: 20000 });
await page.evaluate(() => document.fonts.ready);
await sleep(600);

async function shot(dur) {
  const f = join(WORK, `f${String(shotN++).padStart(5, '0')}.jpg`);
  await page.screenshot({ path: f, type: 'jpeg', quality: 86 });
  frames.push({ file: f, dur });
  return f;
}

await shot(COVER_HOLD); // cover screen
await page.evaluate(() => window.__book.start()); // the player's start button (hidden in video mode); unlocks audio like a tap
await sleep(500);
await page.evaluate(() => window.__book.setPlaying(false)); // freeze: we drive the clock by seeks
let st = await page.evaluate(() => window.__book.state());
if (st.screen !== 'book' || st.page !== 0) throw new Error('did not enter the book: ' + JSON.stringify(st));

const pages = story.pages;
for (let i = 0; i < pages.length; i++) {
  const pg = pages[i], dur = pg.durationMs;
  // step the page clock through the real word timings
  const times = [];
  for (let t = 0; t < dur; t += STEP) times.push(t);
  times.push(dur);
  for (let k = 0; k < times.length; k++) {
    await page.evaluate((ms) => window.__book.seekTo(ms), times[k]);
    await sleep(30);
    const last = k === times.length - 1;
    const segDur = last ? PAGE_HOLD + (i === pages.length - 1 ? END_GAP : 0)
                        : (times[k + 1] - times[k]) / 1000;
    await shot(segDur);
  }
  if (i < pages.length - 1) {
    // the book's own page-curl flip, captured live (~0.78s of animation)
    const t0 = Date.now();
    await page.evaluate((idx) => window.__book.flipTo(idx, 1), i + 1);
    let burst = 0;
    while (burst < 12) {
      await shot(0.1); burst++;
      const flipping = await page.evaluate(() => window.__book.S.flipping);
      if (!flipping && burst >= 4) break;
      await sleep(45);
    }
    // make the flip block total exactly 0.8s of timeline
    const used = burst * 0.1;
    frames[frames.length - 1].dur = Math.max(0.03, frames[frames.length - 1].dur + (0.8 - used));
    await page.waitForFunction((idx) => window.__book.state().page === idx && !window.__book.S.flipping, { timeout: 8000 }, i + 1).catch(() => {});
    await sleep(250);
    st = await page.evaluate(() => window.__book.state());
    if (st.page !== i + 1) throw new Error(`flip did not land on page ${i + 1}: ` + JSON.stringify(st));
    console.log(`page ${pg.id} done (flip ${(Date.now() - t0)}ms wall)`);
  } else {
    // end screen (the player's own end card: endArt + endText)
    await page.evaluate(() => {
      window.__book.S.screen = 'end';
      document.getElementById('endScreen').classList.remove('hidden');
    });
    await sleep(350);
    await shot(END_HOLD);
  }
  console.log(`page ${pg.id} captured`);
}
await browser.close();
server.close();
if (pageErrors.length) { console.error('PAGE ERRORS:', pageErrors); process.exit(1); }

/* ---------- assemble video ---------- */
const videoTotal = frames.reduce((s, f) => s + f.dur, 0);
const listPath = join(WORK, 'frames.txt');
await writeFile(listPath, frames.map((f) => `file '${f.file}'\nduration ${f.dur.toFixed(3)}`).join('\n') + `\nfile '${frames[frames.length - 1].file}'\n`);
const videoOnly = join(WORK, 'video_only.mp4');
execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', listPath,
  '-vf', 'fps=30,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20',
  '-t', videoTotal.toFixed(3), videoOnly], { stdio: 'inherit' }); // -t: the concat demuxer replays the final frame's duration once more; cap at the true timeline

/* ---------- assemble audio from the SAME timeline ----------
   silence(COVER) + mp3_0 + silence(HOLD+FLIP) + mp3_1 + ... + mp3_last + silence(HOLD+GAP+END) */
const FLIP_T = 0.8;
const segs = []; // {mp3|null, dur}
segs.push({ mp3: null, dur: COVER_HOLD });
pages.forEach((pg, i) => {
  segs.push({ mp3: join(STORY_DIR, story.audioDir, pg.audio), dur: pg.durationMs / 1000 });
  const tail = i < pages.length - 1 ? PAGE_HOLD + FLIP_T : PAGE_HOLD + END_GAP + END_HOLD;
  segs.push({ mp3: null, dur: tail });
});
const audioTotal = segs.reduce((s, x) => s + x.dur, 0);
console.log(`timeline: video=${videoTotal.toFixed(2)}s audio=${audioTotal.toFixed(2)}s frames=${frames.length}`);
if (Math.abs(videoTotal - audioTotal) > 0.25) throw new Error('A/V timeline mismatch');

const ffArgs = ['-y', '-v', 'error'];
const filters = [];
const probeCh = (f) => +execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=channels', '-of', 'csv=p=0', f]).toString().trim();
segs.forEach((s, i) => {
  if (s.mp3) {
    // concat needs one layout everywhere: upmix mono narration to stereo
    const upmix = probeCh(s.mp3) === 1 ? ',pan=stereo|c0=c0|c1=c0' : '';
    ffArgs.push('-i', s.mp3); filters.push(`[${i}:a]aresample=44100,atrim=0:${s.dur.toFixed(3)},asetpts=PTS-STARTPTS${upmix}[s${i}]`);
  }
  else { ffArgs.push('-f', 'lavfi', '-t', s.dur.toFixed(3), '-i', 'anullsrc=r=44100:cl=stereo'); filters.push(`[${i}:a]asetpts=PTS-STARTPTS[s${i}]`); }
});
filters.push(segs.map((_, i) => `[s${i}]`).join('') + `concat=n=${segs.length}:v=0:a=1[aout]`);
const audioPath = join(WORK, 'audio.m4a');
execFileSync('ffmpeg', [...ffArgs, '-filter_complex', filters.join(';'), '-map', '[aout]', '-c:a', 'aac', '-b:a', '128k', audioPath], { stdio: 'inherit' });

await mkdir(dirname(OUT), { recursive: true });
execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', videoOnly, '-i', audioPath, '-c', 'copy', '-movflags', '+faststart', OUT], { stdio: 'inherit' });
const probe = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'json', OUT]).toString());
console.log(`DONE ${OUT} duration=${(+probe.format.duration).toFixed(2)}s (frames in ${WORK})`);
