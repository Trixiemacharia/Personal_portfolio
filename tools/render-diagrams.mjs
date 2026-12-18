// Pre-renders diagrams/*.mmd to assets/diagrams/*.svg at build time using headless Chromium.
// No Mermaid ships to the browser. Needs tools/.vendor/mermaid.min.js (see README in tools/).
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, resolve, basename } from 'node:path';
import { tmpdir } from 'node:os';

const root = resolve(import.meta.dirname, '..');
const vendor = join(import.meta.dirname, '.vendor', 'mermaid.min.js');
if (!existsSync(vendor)) {
  console.error('Missing tools/.vendor/mermaid.min.js. Download it with:\n  curl -o tools/.vendor/mermaid.min.js https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js');
  process.exit(1);
}
const chrome = process.env.CHROME_BIN || 'chromium';
const outDir = join(root, 'assets', 'diagrams');
mkdirSync(outDir, { recursive: true });

const config = {
  startOnLoad: false,
  theme: 'base',
  securityLevel: 'strict',
  htmlLabels: false,
  flowchart: { htmlLabels: false, curve: 'basis', padding: 12, nodeSpacing: 36, rankSpacing: 44, wrappingWidth: 300 },
  themeVariables: {
    fontFamily: '"IBM Plex Sans", Arial, Helvetica, sans-serif',
    fontSize: '15px',
    primaryColor: '#FFFFFF',
    primaryBorderColor: '#12233F',
    primaryTextColor: '#12233F',
    lineColor: '#3A3F47',
    secondaryColor: '#F2F3F0',
    tertiaryColor: '#F7F7F4',
    clusterBkg: '#F7F7F4',
    clusterBorder: '#9CA3AF',
    edgeLabelBackground: '#FAFAF7',
  },
};

for (const file of readdirSync(join(root, 'diagrams')).filter((f) => f.endsWith('.mmd'))) {
  const src = readFileSync(join(root, 'diagrams', file), 'utf8');
  const page = join(tmpdir(), `render-${basename(file, '.mmd')}.html`);
  writeFileSync(page, `<!doctype html><meta charset="utf-8"><body>
<textarea id="out"></textarea>
<script src="file://${vendor}"></script>
<script>
mermaid.initialize(${JSON.stringify(config)});
mermaid.render('d', ${JSON.stringify(src)})
  .then(r => { document.getElementById('out').textContent = r.svg; })
  .catch(e => { document.getElementById('out').textContent = 'ERROR ' + e.message; });
</script>`);
  const dom = execFileSync(chrome, ['--headless', '--disable-gpu', '--no-sandbox', '--allow-file-access-from-files',
    '--virtual-time-budget=10000', '--dump-dom', `file://${page}`], { encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] });
  rmSync(page);
  const m = dom.match(/<textarea id="out">([\s\S]*?)<\/textarea>/);
  const svg = (m ? m[1] : '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  if (!svg.startsWith('<svg')) { console.error(file, 'failed:', svg.slice(0, 300)); process.exit(1); }
  const out = join(outDir, basename(file, '.mmd') + '.svg');
  writeFileSync(out, svg);
  console.log('rendered', out, svg.length, 'bytes');
}
