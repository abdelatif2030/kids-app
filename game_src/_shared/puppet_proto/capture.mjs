import { spawn } from 'node:child_process';
import fs from 'node:fs';
const [,, url, outDir, frames, fps] = process.argv; const port = 9700 + Math.floor(Math.random() * 100);
const chrome = spawn('google-chrome', ['--headless=new', '--no-sandbox', `--remote-debugging-port=${port}`, '--user-data-dir=/tmp/chr_' + port, '--window-size=1280,720', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws; for (let i = 0; i < 60; i++) { try { const r = await fetch(`http://127.0.0.1:${port}/json/version`); ws = new WebSocket((await r.json()).webSocketDebuggerUrl); break; } catch { await sleep(300); } }
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } };
const send = (method, params = {}, sessionId) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
const { result: { targetId } } = await send('Target.createTarget', { url: 'about:blank' });
const { result: { sessionId } } = await send('Target.attachToTarget', { targetId, flatten: true });
const S = (m, p) => send(m, p, sessionId);
await S('Page.enable'); await S('Runtime.enable'); await S('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
await S('Page.navigate', { url }); 
for (let i = 0; i < 60; i++) { const r = await S('Runtime.evaluate', { expression: 'document.title', returnByValue: true }); if (r.result.result.value === 'ready') break; await sleep(300); }
fs.mkdirSync(outDir, { recursive: true });
const t0 = Date.now(); let msTotal = 0;
for (let i = 0; i < +frames; i++) {
  const a = performance.now(); await S('Runtime.evaluate', { expression: `renderFrame(${i / +fps})` });
  msTotal += performance.now() - a; await S('Runtime.evaluate', { expression: `(window.__log ||= []).push({t:${i / +fps},f:JSON.parse(JSON.stringify(window.__feet||{}))})` });
  const r = await S('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(`${outDir}/f${String(i).padStart(4, '0')}.png`, Buffer.from(r.result.data, 'base64'));
}
{ const r = await S('Runtime.evaluate', { expression: 'JSON.stringify(window.__log||[])', returnByValue: true }); fs.writeFileSync(`${outDir}/feet.json`, r.result.result.value); }
console.log('draw ms/frame (incl. eval roundtrip):', (msTotal / +frames).toFixed(2));
chrome.kill(); process.exit(0);
