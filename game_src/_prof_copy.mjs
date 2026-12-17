import { spawn } from 'node:child_process';
const [g] = process.argv.slice(2); const port = 9800 + Math.floor(Math.random() * 90);
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=C:/dev/rehlaty/build/chrome_pf_${port}`, '--no-first-run', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader', '--window-size=844,390', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws; for (let i = 0; i < 40; i++) { try { const r = await fetch(`http://127.0.0.1:${port}/json/version`); ws = new WebSocket((await r.json()).webSocketDebuggerUrl); break; } catch { await sleep(500); } }
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } };
const send = (method, params = {}, sessionId) => new Promise((res) => { const i = ++id; pend.set(i, res); setTimeout(() => { pend.delete(i); res({}); }, 30000); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
const { result: { targetId } } = await send('Target.createTarget', { url: 'about:blank' });
const { result: { sessionId } } = await send('Target.attachToTarget', { targetId, flatten: true });
const S = (m, p) => send(m, p, sessionId);
await S('Page.enable'); await S('Runtime.enable'); await S('Profiler.enable'); await S('Emulation.setDeviceMetricsOverride', { width: 844, height: 390, deviceScaleFactor: 1, mobile: false });
await S('Page.navigate', { url: `http://127.0.0.1:8140/${g}/index.html` });
for (let k = 0; k < 80; k++) { await sleep(100); const r = await S('Runtime.evaluate', { expression: `document.querySelectorAll('button').length`, returnByValue: true }); if (r.result?.result?.value > 0) break; }
if (process.env.START_SEL) { await S('Runtime.evaluate', { expression: `(()=>{const b=document.querySelector(${JSON.stringify(process.env.START_SEL)});if(b)b.click();})()` }); await sleep(5000); } else for (let s = 0; s < 3; s++) { await S('Runtime.evaluate', { expression: `(()=>{const b=[...document.querySelectorAll('button')].filter(x=>x.offsetParent&&x.getBoundingClientRect().width>20);const t=b.find(x=>/play|start|العب|يلا|ابدأ|▶/i.test(x.textContent))||b[0];if(t)t.click();})()` }); await sleep(900); }
await S('Profiler.start'); await sleep(5000);
const { result: { profile } } = await S('Profiler.stop');
const self = new Map(); const dt = profile.timeDeltas; const idx = new Map(profile.nodes.map((n) => [n.id, n]));
profile.samples.forEach((s, i) => { const n = idx.get(s); const k = `${n.callFrame.functionName || '(anon)'}@${n.callFrame.url.split('/').pop()}:${n.callFrame.lineNumber + 1}`; self.set(k, (self.get(k) || 0) + (dt[i] || 0)); });
const tot = [...self.values()].reduce((a, b) => a + b, 0);
[...self.entries()].sort((a, b) => b[1] - a[1]).slice(0, 14).forEach(([k, v]) => console.log((v / 1000).toFixed(0).padStart(6), 'ms', (100 * v / tot).toFixed(1).padStart(5), '%', k));
chrome.kill(); process.exit(0);
