// node _perf_play.mjs out.json g1,g2 -> opens each game, taps the first big button(s) to start, then measures 5 s of play:
// frames (rAF), JS task time per second (CPU cost, independent of the software GPU), JS heap growth, console errors.
import { spawn } from 'node:child_process'; import fs from 'node:fs';
const [out, list] = process.argv.slice(2);
const port = 9900 + Math.floor(Math.random() * 90);
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=C:/dev/rehlaty/build/chrome_pp_${port}`, '--no-first-run', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader', '--autoplay-policy=no-user-gesture-required', '--window-size=844,390', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws; for (let i = 0; i < 40; i++) { try { const r = await fetch(`http://127.0.0.1:${port}/json/version`); ws = new WebSocket((await r.json()).webSocketDebuggerUrl); break; } catch { await sleep(500); } }
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); const errs = {};
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } else if (d.method === 'Runtime.exceptionThrown') { const k = d.sessionId; errs[k] = (errs[k] || 0) + 1; } };
const send = (method, params = {}, sessionId) => new Promise((res) => { const i = ++id; pend.set(i, res); setTimeout(() => { pend.delete(i); res({}); }, 20000); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
const res = [];
for (const g of list.split(',')) {
  const { result: { targetId } } = await send('Target.createTarget', { url: 'about:blank' });
  const { result: { sessionId } } = await send('Target.attachToTarget', { targetId, flatten: true });
  const S = (m, p) => send(m, p, sessionId);
  await S('Page.enable'); await S('Runtime.enable'); await S('Performance.enable');
  await S('Page.addScriptToEvaluateOnNewDocument', { source: `window.__dc=0;window.__tri=0;for(const C of [WebGLRenderingContext,WebGL2RenderingContext]){for(const n of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const o=C.prototype[n];C.prototype[n]=function(m,a,b,c){window.__dc++;return o.apply(this,arguments)}}}` });
  await S('Emulation.setDeviceMetricsOverride', { width: 844, height: 390, deviceScaleFactor: 1, mobile: false });
  await S('Page.navigate', { url: `http://127.0.0.1:8140/${g}/index.html` });
  for (let k = 0; k < 80; k++) { await sleep(100); const r = await S('Runtime.evaluate', { expression: `document.querySelectorAll('button').length`, returnByValue: true }); if (r.result?.result?.value > 0) break; }
  // press up to 3 visible buttons in order (menu -> start), then tap the middle of the screen a few times
  if (process.env.START_SEL) { await S('Runtime.evaluate', { expression: `(()=>{const b=document.querySelector(${JSON.stringify(process.env.START_SEL)});if(b)b.click();})()` }); await sleep(1500); }
  for (let step = 0; step < (process.env.START_SEL ? 0 : 3); step++) {
    await S('Runtime.evaluate', { expression: `(()=>{const b=[...document.querySelectorAll('button')].filter(x=>x.offsetParent&&x.getBoundingClientRect().width>20);const t=b.find(x=>/play|start|العب|يلا|ابدأ|▶/i.test(x.textContent))||b[0];if(t)t.click();})()` });
    await sleep(900);
  }
  await S('Input.dispatchMouseEvent', { type: 'mousePressed', x: 422, y: 200, button: 'left', clickCount: 1 }); await S('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 422, y: 200, button: 'left', clickCount: 1 });
  await S('Runtime.evaluate', { expression: `window.__f=0;window.__dc=0;(function t(){window.__f++;requestAnimationFrame(t)})()` });
  const m0 = Object.fromEntries(((await S('Performance.getMetrics')).result?.metrics || []).map((x) => [x.name, x.value]));
  await sleep(5000);
  const m1 = Object.fromEntries(((await S('Performance.getMetrics')).result?.metrics || []).map((x) => [x.name, x.value]));
  const f = (await S('Runtime.evaluate', { expression: 'window.__f', returnByValue: true })).result?.result?.value; const dc = (await S('Runtime.evaluate', { expression: 'window.__dc', returnByValue: true })).result?.result?.value;
  const r = { g, fps: +(f / 5).toFixed(1), jsMsPerSec: Math.round(((m1.ScriptDuration || 0) - (m0.ScriptDuration || 0)) * 200), taskMsPerSec: Math.round(((m1.TaskDuration || 0) - (m0.TaskDuration || 0)) * 200), heapMB: +((m1.JSHeapUsedSize || 0) / 1e6).toFixed(1), errors: errs[sessionId] || 0, calls: Math.round(dc / Math.max(1, f)) };
  res.push(r); console.log(JSON.stringify(r));
  await send('Target.closeTarget', { targetId });
}
fs.writeFileSync(out, JSON.stringify(res, null, 1));
chrome.kill(); process.exit(0);
