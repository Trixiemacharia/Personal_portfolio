// Browser QA over the Chrome DevTools Protocol. Zero npm dependencies (Node 22 global WebSocket).
// Usage: start a static server on BASE (default http://127.0.0.1:8765), then `node qa-browser.mjs`.
// Produces qa/browser-report.json and qa/screenshots/*.jpg.
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';

const BASE = process.env.BASE || 'http://127.0.0.1:8765';
const root = resolve(import.meta.dirname, '..');
const outDir = join(root, 'qa');
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
const axeSrc = readFileSync(join(import.meta.dirname, '.vendor', 'axe.min.js'), 'utf8');
const routes = ['/', '/projects/finguard/', '/projects/sentinel/', '/projects/tracerag/', '/projects/paykit/', '/projects/faceguard/', '/404.html'];
const shotRoutes = ['/', '/projects/finguard/'];
const widths = [360, 768, 1280, 1440];

const profile = join(tmpdir(), 'qa-chrome-' + process.pid);
const chrome = spawn(process.env.CHROME_BIN || 'chromium', [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--remote-debugging-port=9333',
  `--user-data-dir=${profile}`, '--no-first-run', 'about:blank',
], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function connect() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch('http://127.0.0.1:9333/json/list')).json();
      const page = list.find((t) => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error('Chrome did not start');
}

const ws = new WebSocket(await connect());
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let seq = 0;
const pending = new Map();
const listeners = [];
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { res, rej } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
  } else if (msg.method) listeners.forEach((l) => l(msg));
});
const send = (method, params = {}) =>
  new Promise((res, rej) => { const id = ++seq; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });
const evaluate = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'eval failed');
  return r.result.value;
};

let events = [];
listeners.push((m) => events.push(m));
await send('Page.enable');
await send('Runtime.enable');
await send('Log.enable');
await send('Network.enable');
await send('Network.setCacheDisabled', { cacheDisabled: true });

async function navigate(url) {
  events = [];
  const loaded = new Promise((r) => { const l = (m) => { if (m.method === 'Page.loadEventFired') { listeners.splice(listeners.indexOf(l), 1); r(); } }; listeners.push(l); });
  await send('Page.navigate', { url });
  await loaded;
  await evaluate('document.fonts.ready.then(() => true)');
  await sleep(300);
  const doc = events.find((m) => m.method === 'Network.responseReceived' && m.params.type === 'Document');
  return {
    status: doc?.params.response.status,
    console: events
      .filter((m) => m.method === 'Runtime.consoleAPICalled' || m.method === 'Runtime.exceptionThrown' || m.method === 'Log.entryAdded')
      .map((m) => m.params.entry ? `${m.params.entry.level}: ${m.params.entry.text}` : m.params.type ? `${m.params.type}: ${m.params.args?.map((a) => a.value).join(' ')}` : `exception: ${m.params.exceptionDetails?.text}`),
    failedRequests: [
      ...events.filter((m) => m.method === 'Network.loadingFailed').map((m) => `failed: ${m.params.errorText}`),
      ...events.filter((m) => m.method === 'Network.responseReceived' && m.params.response.status >= 400).map((m) => `${m.params.response.status} ${m.params.response.url}`),
    ],
  };
}

async function setWidth(width, mobile = false) {
  await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile });
}

const report = { base: BASE, date: new Date().toISOString(), routes: {}, screenshots: [], keyboard: null, reducedMotion: null, deepLink: null };

// ---- per-route: status, console, failed requests, axe, overflow at 360
for (const r of routes) {
  await setWidth(1280);
  const nav = await navigate(BASE + r);
  await evaluate(axeSrc + ';true');
  const axe = await evaluate(`axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice'] } })
    .then(res => ({ violations: res.violations.map(v => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.map(n => n.target.join(' ')).slice(0, 5) })), passes: res.passes.length, incomplete: res.incomplete.map(i => i.id) }))`);
  await setWidth(360, true);
  await navigate(BASE + r);
  const overflow360 = await evaluate('document.documentElement.scrollWidth - window.innerWidth');
  report.routes[r] = { ...nav, axe, overflow360px: overflow360 };
  console.log(r, 'status', nav.status, 'console', nav.console.length, 'failed', nav.failedRequests.length, 'axe violations', axe.violations.length, 'overflow@360', overflow360);
}

// ---- screenshots
for (const r of shotRoutes) {
  for (const w of widths) {
    await setWidth(w, w < 768);
    await navigate(BASE + r);
    const { cssContentSize } = await send('Page.getLayoutMetrics');
    const h = Math.ceil(cssContentSize.height);
    const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 70, captureBeyondViewport: true, clip: { x: 0, y: 0, width: w, height: h, scale: 1 } });
    const name = `${r === '/' ? 'home' : r.split('/').filter(Boolean).pop()}-${w}.jpg`;
    writeFileSync(join(outDir, 'screenshots', name), Buffer.from(shot.data, 'base64'));
    report.screenshots.push({ name, width: w, height: h });
  }
}

// ---- keyboard walk-through on home at 1280
await setWidth(1280);
await navigate(BASE + '/');
const describe = `(() => { const e = document.activeElement; const cs = getComputedStyle(e);
  return { tag: e.tagName.toLowerCase(), text: (e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\\s+/g,' ').slice(0, 60),
           href: e.getAttribute('href'), outline: cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0 }; })()`;
const tab = async () => {
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await sleep(40);
  return evaluate(describe);
};
const stops = [];
for (let i = 0; i < 24; i++) stops.push(await tab());
await navigate(BASE + '/');
await tab();
await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
await sleep(200);
const afterSkip = await evaluate('document.activeElement.id || document.activeElement.tagName');
report.keyboard = { firstStops: stops, allVisibleFocus: stops.every((s) => s.outline), skipLinkMovesFocusTo: afterSkip };

// ---- reduced motion
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await navigate(BASE + '/');
report.reducedMotion = await evaluate(`({ matches: matchMedia('(prefers-reduced-motion: reduce)').matches,
  scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
  arrowTransition: getComputedStyle(document.querySelector('.arrow')).transitionDuration })`);
await send('Emulation.setEmulatedMedia', { features: [] });

// ---- deep link + refresh
const first = await navigate(BASE + '/projects/tracerag/');
await send('Page.reload', { ignoreCache: true });
await sleep(800);
const reload = events.find((m) => m.method === 'Network.responseReceived' && m.params.type === 'Document');
report.deepLink = { url: '/projects/tracerag/', firstLoad: first.status, afterRefresh: reload?.params.response.status };

writeFileSync(join(outDir, 'browser-report.json'), JSON.stringify(report, null, 2));
console.log('keyboard visible focus on all stops:', report.keyboard.allVisibleFocus, '| skip link ->', afterSkip);
console.log('reduced motion:', JSON.stringify(report.reducedMotion));
console.log('deep link:', JSON.stringify(report.deepLink));
ws.close();
chrome.kill();
await sleep(300);
rmSync(profile, { recursive: true, force: true });
