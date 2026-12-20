// Browser QA over the Chrome DevTools Protocol. Zero npm dependencies (Node 22 global WebSocket).
// Usage: start a static server on BASE (default http://127.0.0.1:8765), then `node qa-browser.mjs`.
// Produces qa/browser-report.json, qa/screenshots/*.jpg (build) and qa/screenshots/ref-*.jpg (design reference).
// The reference is screenshotted from qa/reference-local.html: the design file with its Google Fonts link
// swapped for the same self-hosted font files the build uses, so the comparison is like for like.
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';

const BASE = process.env.BASE || 'http://127.0.0.1:8765';
const root = resolve(import.meta.dirname, '..');
const outDir = join(root, 'qa');
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
const axeSrc = readFileSync(join(import.meta.dirname, '.vendor', 'axe.min.js'), 'utf8');
const routes = ['/', '/projects/finguard/', '/projects/sentinel/', '/projects/tracerag/', '/projects/paykit/', '/projects/faceguard/', '/projects/meridian/', '/404.html'];
const shotPlan = [
  { route: '/', widths: [360, 390, 768, 1024, 1280, 1440] },
  { route: '/projects/finguard/', widths: [390, 1440] },
  { route: '/projects/meridian/', widths: [1440] },
  { route: '/qa/reference-local.html', widths: [390, 1440], name: 'ref' },
];

// Local copy of the reference with self-hosted fonts (qa/ is not deployed).
const refSrc = readFileSync(join(root, 'design', 'portfolio-design-reference.html'), 'utf8')
  .replace(/<link rel="preconnect"[^>]*>\s*/, '')
  .replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, `<style>
@font-face{font-family:'Michroma';src:url(/assets/fonts/Michroma-400.woff2) format('woff2');font-weight:400}
@font-face{font-family:'Space Grotesk';src:url(/assets/fonts/SpaceGrotesk-var.woff2) format('woff2');font-weight:300 700}
@font-face{font-family:'JetBrains Mono';src:url(/assets/fonts/JetBrainsMono-var.woff2) format('woff2');font-weight:100 800}
</style>`);
writeFileSync(join(outDir, 'reference-local.html'), refSrc);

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

// ---- screenshots (animations paused at their start so builds and reference are comparable)
const PAUSE = `(() => { const st = document.createElement('style'); st.textContent = '*,*::before,*::after{animation-play-state:paused!important;animation-delay:0s!important} .section,.banner,.site-footer{content-visibility:visible!important}'; document.head.appendChild(st); document.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager'; }); return true; })()`;
for (const plan of shotPlan) {
  for (const w of plan.widths) {
    await setWidth(w, w < 768);
    await navigate(BASE + plan.route);
    await evaluate(PAUSE);
    await evaluate(`Promise.all([...document.images].map(i => (i.complete ? Promise.resolve() : new Promise(r => { i.onload = i.onerror = r; })).then(() => i.decode().catch(() => 0)))).then(() => true)`);
    await sleep(400);
    const { cssContentSize } = await send('Page.getLayoutMetrics');
    const h = Math.ceil(cssContentSize.height);
    const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 72, captureBeyondViewport: true, clip: { x: 0, y: 0, width: w, height: h, scale: 1 } });
    const base = plan.name || (plan.route === '/' ? 'home' : plan.route.split('/').filter(Boolean).pop());
    const name = `${base}-${w}.jpg`;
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
for (let i = 0; i < 30; i++) stops.push(await tab());
await navigate(BASE + '/');
await tab();
await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
await sleep(200);
const afterSkip = await evaluate('document.activeElement.id || document.activeElement.tagName');
report.keyboard = { firstStops: stops, allVisibleFocus: stops.every((s) => s.outline), skipLinkMovesFocusTo: afterSkip };

// ---- scroll-spy and progress line
await evaluate(`document.getElementById('projects').scrollIntoView({ behavior: 'instant', block: 'start' }); true`);
await sleep(500);
report.scrollSpy = await evaluate(`({ active: [...document.querySelectorAll('.navlink.is-active')].map(a => a.textContent),
  ariaCurrent: document.querySelector('.navlink[aria-current]')?.textContent || null,
  progress: getComputedStyle(document.getElementById('site-header')).getPropertyValue('--p').trim(),
  headerTop: Math.round(document.getElementById('site-header').getBoundingClientRect().top) })`);

// ---- anchors land below the sticky header (sections use content-visibility, so check the real position)
report.anchors = {};
for (const id of ['experience', 'projects', 'education', 'contact']) {
  // A fresh document each time: '/' -> '/#id' is a same-document jump that never fires a load event.
  await navigate(BASE + '/?anchor=' + id + '#' + id);
  await sleep(600);
  report.anchors[id] = await evaluate(`(() => { const h = document.getElementById('site-header').getBoundingClientRect().bottom;
    const t = document.getElementById('${id}').getBoundingClientRect().top; return { headerBottom: Math.round(h), sectionTop: Math.round(t), hiddenUnderHeader: t < h - 1 }; })()`);
}

// ---- clicked nav links land below the header too (smooth scroll through unrendered sections)
await navigate(BASE + '/');
report.navClicks = {};
for (const id of ['experience', 'education', 'contact']) {
  await evaluate(`window.scrollTo(0, 0); document.querySelector('#primary-nav a[href$="#${id}"]').click(); true`);
  await sleep(1800);
  report.navClicks[id] = await evaluate(`(() => { const h = document.getElementById('site-header').getBoundingClientRect().bottom;
    const t = document.getElementById('${id}').getBoundingClientRect().top; return { headerBottom: Math.round(h), sectionTop: Math.round(t), off: Math.round(t - h) }; })()`);
}

// ---- mobile menu at 390 (keyboard only)
await setWidth(390, true);
await navigate(BASE + '/');
const menuState = () => evaluate(`({ expanded: document.querySelector('.menu-btn').getAttribute('aria-expanded'),
  navVisible: getComputedStyle(document.getElementById('primary-nav')).display !== 'none',
  focus: document.activeElement.className || document.activeElement.tagName })`);
const key = async (k, code, vk) => {
  // Enter needs text so Chrome generates the keypress that activates a <button>, like a real keyboard.
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, code, windowsVirtualKeyCode: vk, ...(k === 'Enter' ? { text: '\r' } : {}) });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code, windowsVirtualKeyCode: vk });
  await sleep(80);
};
const mobileStops = [];
for (let i = 0; i < 3; i++) mobileStops.push(await tab()); // skip link, brand, menu button
const beforeOpen = await menuState();
await key('Enter', 'Enter', 13);
const afterOpen = await menuState();
const inMenu = [];
for (let i = 0; i < 10; i++) inMenu.push(await tab());
const menuShot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 72 });
writeFileSync(join(outDir, 'screenshots', 'menu-open-390.jpg'), Buffer.from(menuShot.data, 'base64'));
await key('Escape', 'Escape', 27);
const afterEscape = await menuState();
report.mobileMenu = { firstStops: mobileStops, beforeOpen, afterOpen, stopsInsideMenu: inMenu, afterEscape };

// ---- reduced motion: every animation stops
const animState = () => evaluate(`({ matches: matchMedia('(prefers-reduced-motion: reduce)').matches,
  scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
  marquee: getComputedStyle(document.querySelector('.marquee')).animationName,
  marqueeRev: getComputedStyle(document.querySelector('.marquee-rev')).animationName,
  banner: getComputedStyle(document.querySelector('.banner-track')).animationName,
  orbit: getComputedStyle(document.querySelector('.spin')).animationName,
  pulse: getComputedStyle(document.querySelector('.pulse'), '::after').animationName,
  cardTransition: getComputedStyle(document.querySelector('.card')).transitionDuration,
  running: document.getAnimations().length })`);
await setWidth(1280);
await navigate(BASE + '/');
const motionDefault = await animState();
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await navigate(BASE + '/');
report.reducedMotion = { default: motionDefault, reduce: await animState() };
await send('Emulation.setEmulatedMedia', { features: [] });

// ---- deep link + refresh
const first = await navigate(BASE + '/projects/tracerag/');
await send('Page.reload', { ignoreCache: true });
await sleep(800);
const reload = events.find((m) => m.method === 'Network.responseReceived' && m.params.type === 'Document');
report.deepLink = { url: '/projects/tracerag/', firstLoad: first.status, afterRefresh: reload?.params.response.status };

writeFileSync(join(outDir, 'browser-report.json'), JSON.stringify(report, null, 2));
console.log('keyboard visible focus on all stops:', report.keyboard.allVisibleFocus, '| skip link ->', afterSkip);
console.log('scroll-spy:', JSON.stringify(report.scrollSpy));
console.log('anchors:', JSON.stringify(report.anchors));
console.log('nav clicks:', JSON.stringify(report.navClicks));
console.log('mobile menu:', JSON.stringify({ before: report.mobileMenu.beforeOpen, open: report.mobileMenu.afterOpen, escape: report.mobileMenu.afterEscape }));
console.log('reduced motion:', JSON.stringify(report.reducedMotion));
console.log('deep link:', JSON.stringify(report.deepLink));
ws.close();
chrome.kill();
await sleep(300);
rmSync(profile, { recursive: true, force: true });
