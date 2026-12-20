// Zero-dependency checks over the built site. Exit code 1 on any error.
// Covers: one h1 per page, heading order, img alt/width/height, external link attributes,
// internal routes + #anchors resolve, duplicate ids, unique titles/descriptions, canonical/OG tags,
// valid JSON-LD, and a placeholder scan over every deployable text file.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, relative } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const errors = [];
const warn = [];
const err = (file, msg) => errors.push(`${file}: ${msg}`);

const pages = ['index.html', '404.html', ...readdirSync(join(root, 'projects')).map((d) => `projects/${d}/index.html`)];
const html = Object.fromEntries(pages.map((p) => [p, readFileSync(join(root, p), 'utf8')]));
const idsOf = (src) => [...src.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];

const titles = new Map();
const descs = new Map();

for (const [file, src] of Object.entries(html)) {
  // headings
  const heads = [...src.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  const h1s = heads.filter((h) => h === 1).length;
  if (h1s !== 1) err(file, `expected exactly one <h1>, found ${h1s}`);
  heads.reduce((prev, h) => {
    if (h > prev + 1) err(file, `heading level jumps from h${prev} to h${h}`);
    return h;
  }, 0);

  // title + description
  const title = (src.match(/<title>([^<]*)<\/title>/) || [])[1];
  const desc = (src.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!title) err(file, 'missing <title>');
  if (!desc) err(file, 'missing meta description');
  if (titles.has(title)) err(file, `duplicate <title> with ${titles.get(title)}`);
  if (descs.has(desc)) err(file, `duplicate meta description with ${descs.get(desc)}`);
  titles.set(title, file);
  descs.set(desc, file);
  for (const need of ['og:title', 'og:description', 'og:image', 'twitter:card']) {
    if (!src.includes(`"${need}"`)) err(file, `missing ${need}`);
  }
  if (file !== '404.html' && !src.includes('rel="canonical"')) err(file, 'missing canonical');
  if (!/<html lang="[^"]+"/.test(src)) err(file, 'missing <html lang>');
  if (!src.includes('href="#main"') || !src.includes('id="main"')) err(file, 'missing skip link target');

  // ids
  const ids = idsOf(src);
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dup.length) err(file, `duplicate ids: ${[...new Set(dup)].join(', ')}`);

  // images
  for (const [tag] of src.matchAll(/<img\b[^>]*>/g)) {
    if (attr(tag, 'alt') === undefined) err(file, `img without alt: ${tag.slice(0, 80)}`);
    if (!attr(tag, 'width') || !attr(tag, 'height')) err(file, `img without width/height: ${tag.slice(0, 80)}`);
    const src2 = attr(tag, 'src');
    if (src2 && src2.startsWith('/') && !existsSync(join(root, src2))) err(file, `missing image ${src2}`);
  }
  for (const [, set] of src.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of set.split(',')) {
      const u = part.trim().split(/\s+/)[0];
      if (u.startsWith('/') && !existsSync(join(root, u))) err(file, `missing srcset image ${u}`);
    }
  }

  // links
  for (const [tag] of src.matchAll(/<a\b[^>]*>/g)) {
    const href = attr(tag, 'href');
    if (href === undefined) { err(file, `<a> without href: ${tag}`); continue; }
    if (href === '#' || href === '') err(file, `empty or # href: ${tag}`);
    if (/^https?:/.test(href)) {
      if (attr(tag, 'target') !== '_blank') err(file, `external link without target=_blank: ${href}`);
      const rel = attr(tag, 'rel') || '';
      if (!rel.includes('noopener') || !rel.includes('noreferrer')) err(file, `external link without rel=noopener noreferrer: ${href}`);
      continue;
    }
    if (/^mailto:/.test(href)) {
      if (!/^mailto:[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(href)) err(file, `bad mailto: ${href}`);
      continue;
    }
    // internal
    const [path, frag] = href.split('#');
    let target = file;
    if (path) {
      const clean = path.split('?')[0];
      const candidate = clean.endsWith('/') ? join(clean, 'index.html') : clean;
      const full = join(root, candidate);
      if (!existsSync(full) || statSync(full).isDirectory()) { err(file, `broken internal link: ${href}`); continue; }
      target = relative(root, full);
    }
    if (frag) {
      const tsrc = html[target] ?? readFileSync(join(root, target), 'utf8');
      if (!idsOf(tsrc).includes(frag)) err(file, `anchor #${frag} not found in ${target}`);
    }
  }

  // stylesheet + preload targets
  for (const [, href] of src.matchAll(/<link [^>]*href="(\/[^"?]+)[^"]*"/g)) {
    if (!existsSync(join(root, href))) err(file, `missing linked asset ${href}`);
  }

  // JSON-LD
  for (const [, json] of src.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const ld = JSON.parse(json);
      if (ld['@type'] === 'Person' && !(ld.sameAs || []).length) err(file, 'Person JSON-LD without sameAs');
    } catch (e) { err(file, `invalid JSON-LD: ${e.message}`); }
  }

  // scripts: only the one deferred enhancement script is allowed (no inline JS, no third-party JS)
  for (const [tag] of src.matchAll(/<script(?![^>]*application\/ld\+json)[^>]*>/g)) {
    const s2 = attr(tag, 'src') || '';
    if (!/^\/assets\/js\/site\.js(\?|$)/.test(s2)) err(file, `unexpected script: ${tag}`);
    else if (!/\sdefer[\s>]/.test(tag)) err(file, `site.js should be deferred: ${tag}`);
    else if (!existsSync(join(root, s2.split('?')[0]))) err(file, `missing script ${s2}`);
  }

  // icon-only links need an accessible name
  for (const [, inner, tag] of [...src.matchAll(/(<a\b[^>]*>)([\s\S]*?)<\/a>/g)].map((m) => [m[0], m[2], m[1]])) {
    const text = inner.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').trim();
    if (!text && !attr(tag, 'aria-label')) err(file, `link without an accessible name: ${tag}`);
  }
}

// placeholder scan over every deployable text file
// (design/ holds the reference with its placeholders; it is excluded from deployment and from this scan)
const PLACEHOLDERS = /lorem|\bTODO\b|FIXME|example\.com|href="#"|\[FILL|\[CONFIRM|\[EMAIL\]|\[CV_URL\]|\[LINKEDIN_URL\]|\[STATUS\]|\[YEAR\]|\[START\]|\[END\]|\[PROVIDER\]|\bundefined\b|>null</i;
const deployable = [...pages, 'sitemap.xml', 'robots.txt', 'assets/css/site.css', 'assets/js/site.js', 'favicon.svg'];
const ignore = readFileSync(join(root, '.vercelignore'), 'utf8').split('\n').map((l) => l.trim());
for (const must of ['design/', 'tools/', 'content/', '*.md']) if (!ignore.includes(must)) err('.vercelignore', `should exclude ${must}`);
for (const f of deployable) {
  const text = readFileSync(join(root, f), 'utf8');
  const lines = text.split('\n');
  lines.forEach((line, i) => {
    const m = line.match(PLACEHOLDERS);
    if (m) err(f, `placeholder "${m[0]}" on line ${i + 1}`);
  });
}

// CV
const cv = join(root, 'Stacy-Gathigia-Macharia-CV.pdf');
if (existsSync(cv)) {
  const size = statSync(cv).size;
  if (size > 1024 * 1024) err('CV', `CV is ${size} bytes, over 1 MB`);
} else warn.push('CV file missing; CV links are omitted by the build');

console.log(`Checked ${pages.length} pages and ${deployable.length} deployable text files.`);
warn.forEach((w) => console.log('WARN ', w));
errors.forEach((e) => console.log('ERROR', e));
console.log(errors.length ? `${errors.length} error(s)` : 'All checks passed.');
process.exit(errors.length ? 1 : 0);
