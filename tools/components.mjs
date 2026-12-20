// Render functions ("components") for the oxblood design. They take content objects and return HTML strings.
// No dependencies. Escaping happens here, so content files hold raw text.
import { existsSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { site, sections } from '../content/site.mjs';

export const root = resolve(import.meta.dirname, '..');
const v = (rel) => statSync(join(root, rel)).mtimeMs.toFixed(0);

// ---------------------------------------------------------------- helpers
export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const NEW_TAB = '<span class="visually-hidden"> (opens in a new tab)</span>';
export const extAttrs = 'target="_blank" rel="noopener noreferrer"';
export const cvExists = !!site.cv && existsSync(join(root, site.cv.path));
export const cvAttrs = () => (cvExists ? `href="${esc(site.cv.path)}" download="${esc(site.cv.filename)}" type="application/pdf"` : '');

/** Heading made of runs; accent runs are rose. */
export const runs = (list) => list.map((r) => (r.accent ? `<span class="rose">${esc(r.text)}</span>` : esc(r.text))).join('');

/** Section number derived from position in the sections array: "01", "02", … */
export const sectionNo = (id) => String(sections.findIndex((s) => s.id === id) + 1).padStart(2, '0');

// ---------------------------------------------------------------- icons (24px stroke icons from the reference)
const svg = (inner, { size = 20, stroke = 1.8, cls = '' } = {}) =>
  `<svg${cls ? ` class="${cls}"` : ''} aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

export const icon = {
  mark: (size = 22) => svg('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>', { size, stroke: 1.6 }),
  doc: () => svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>', { size: 14, stroke: 2 }),
  arrowUpRight: (size = 14) => svg('<path d="M7 17 17 7M8 7h9v9"/>', { size, stroke: 2.2 }),
  arrowRight: () => svg('<path d="M5 12h14M13 6l6 6-6 6"/>', { size: 14, stroke: 2.2 }),
  eye: () => svg('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', { size: 16, stroke: 2 }),
  target: () => svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>', { size: 16, stroke: 1.8 }),
  pulseLine: () => svg('<path d="M3 12h4l3-8 4 16 3-8h4"/>', { size: 16, stroke: 2 }),
  github: (size = 20) =>
    svg(
      '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.3-3.8 1.4a13 13 0 0 0-7 0C6.4 1.3 5.2 1.6 5.2 1.6a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 3.7 8.8c0 5.2 3.2 6.4 6.2 6.7a3.4 3.4 0 0 0-.9 2.6V22"/>',
      { size },
    ),
  linkedin: (size = 20) =>
    svg('<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>', { size }),
  email: (size = 20) => svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>', { size }),
  pin: () => svg('<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>', { size: 15, stroke: 2, cls: 'rose' }),
  menu: () => svg('<path d="M4 7h16M4 12h16M4 17h16"/>', { size: 20, stroke: 2 }),
  close: () => svg('<path d="M6 6l12 12M18 6 6 18"/>', { size: 20, stroke: 2 }),
  // domain icons
  database: () => svg('<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>', { size: 22 }),
  code: () => svg('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>', { size: 22 }),
  shield: () => svg('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>', { size: 22 }),
  spark: () => svg('<path d="M12 3v3M12 18v3M4.2 7.5l2.6 1.5M17.2 15l2.6 1.5M4.2 16.5l2.6-1.5M17.2 9l2.6-1.5"/><circle cx="12" cy="12" r="4"/>', { size: 22 }),
  card: () => svg('<rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 10h20M6 15h4"/>', { size: 22 }),
  search: () => svg('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M8 11h6M11 8v6"/>', { size: 22 }),
};

// ---------------------------------------------------------------- small components
/**
 * Button. variant: primary | ghost | ghost-bl | pill.
 * @param {{href: string, label: string, variant?: string, iconBefore?: string, iconAfter?: string, external?: boolean, attrs?: string, srSuffix?: string, cls?: string}} o
 */
export function Button({ href, label, variant = 'primary', iconBefore = '', iconAfter = '', external = false, attrs = '', srSuffix = '', cls = '' }) {
  const href_ = attrs.includes('href=') ? '' : `href="${esc(href)}" `;
  return `<a class="btn btn-${variant}${cls ? ' ' + cls : ''}" ${href_}${attrs}${external ? ' ' + extAttrs : ''}>${iconBefore}${esc(label)}${srSuffix ? `<span class="visually-hidden">${esc(srSuffix)}</span>` : ''}${iconAfter}${external ? NEW_TAB : ''}</a>`;
}

/** Chip list. fill: bg | panel2 */
export const Chips = (items, label, fill = 'bg') =>
  `<ul class="chips chips-${fill}" aria-label="${esc(label)}">${items.map((t) => `<li class="chip">${esc(t)}</li>`).join('')}</ul>`;

/** "＋ 0X / TITLE" label */
export const SectionLabel = (id) => {
  const s = sections.find((x) => x.id === id);
  return `<p class="section-label"><span class="section-plus" aria-hidden="true">+</span>${sectionNo(id)} / ${esc(s.label)}</p>`;
};

/** Michroma h2 */
export const SectionHeading = (id, headingRuns) => `<h2 class="h2" id="${id}-title">${runs(headingRuns)}</h2>`;

/** Section wrapper. Sections at odd positions (02, 04, …) get the blueprint grid. */
export function Section(id, inner, { cls = '', bleed = false } = {}) {
  const grid = (sections.findIndex((s) => s.id === id) + 1) % 2 === 0 ? ' grid-bg' : '';
  return `<section id="${id}" class="section${grid}${cls ? ' ' + cls : ''}" aria-labelledby="${id}-title">
  ${bleed ? inner : `<div class="wrap section-inner">\n${inner}\n  </div>`}
</section>`;
}

// ---------------------------------------------------------------- header
export function Header({ home }) {
  const base = home ? '' : '/';
  const navItems = sections.map((s) => `<li><a class="navlink" href="${base}#${s.id}" data-spy="${s.id}">${esc(s.nav.toUpperCase())}</a></li>`).join('');
  const cvPill = cvExists
    ? `<a class="pill pill-ghost" ${cvAttrs()}><span class="pill-icon">${icon.doc()}</span>CV / RESUME</a>`
    : '';
  const talk = `<a class="pill pill-rose" href="${base}#contact">LET’S TALK<span class="pill-circle">${icon.arrowUpRight()}</span></a>`;
  return `<header class="site-header" id="site-header">
  <div class="wrap header-inner">
    <div class="header-row">
      <a class="brand" href="${home ? '#top' : '/'}">
        <span class="brand-mark">${icon.mark()}</span>
        <span class="brand-text"><span class="brand-name">${esc(site.shortName.toUpperCase())}</span><span class="brand-tag">${esc(site.tagline)}</span></span>
        ${home ? '' : '<span class="visually-hidden">, home</span>'}
      </a>
      <div class="header-actions">
        <span class="status"><span class="dot pulse" aria-hidden="true"></span>AVAILABLE FOR WORK</span>
        ${cvPill}
        ${talk}
      </div>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="primary-nav">
        <span class="menu-open">${icon.menu()}</span><span class="menu-close">${icon.close()}</span><span class="menu-label">MENU</span>
      </button>
    </div>
    <nav class="nav" id="primary-nav" aria-label="Primary">
      <ul class="nav-list">${navItems}</ul>
      <div class="nav-extra">${cvPill}${talk}</div>
    </nav>
  </div>
  <div class="progress" aria-hidden="true"><span class="progress-bar"></span></div>
</header>`;
}

// ---------------------------------------------------------------- page shell
export function layout({ path, title, description, body, footer, jsonld = null, ogType = 'website', home = false, noindex = false }) {
  const url = site.origin + path;
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(url)}">`}
<meta name="author" content="${esc(site.name)}">
<meta name="theme-color" content="#0A0204">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(site.origin)}/assets/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(site.shortName)}: backend systems, built to be right.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(site.origin)}/assets/og-image.png">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/Michroma-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/SpaceGrotesk-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/JetBrainsMono-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css?v=${v('assets/css/site.css')}">
<script src="/assets/js/site.js?v=${v('assets/js/site.js')}" defer></script>
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>\n` : ''}</head>
<body${home ? ' class="home"' : ''}>
<a class="skip-link" href="#main">Skip to content</a>
${Header({ home })}
<main id="main" tabindex="-1">
${body}
</main>
${footer}
</body>
</html>
`;
}

// ---------------------------------------------------------------- hero
/** The orbit graphic: inline SVG, decorative, rings rotate once a minute (CSS). */
export function OrbitGraphic(h) {
  return `<div class="orbit">
          <svg class="orbit-svg" viewBox="0 0 560 560" aria-hidden="true" focusable="false">
            <defs>
              <radialGradient id="sphere" cx="42%" cy="38%" r="65%"><stop offset="0%" stop-color="#C81E3A" stop-opacity="0.75"/><stop offset="70%" stop-color="#C81E3A" stop-opacity="0.22"/><stop offset="100%" stop-color="#C81E3A" stop-opacity="0.05"/></radialGradient>
            </defs>
            <circle cx="280" cy="280" r="240" fill="none" stroke="#C81E3A" stroke-opacity="0.18"/>
            <circle cx="280" cy="280" r="200" fill="none" stroke="#C81E3A" stroke-opacity="0.25" stroke-dasharray="2 6"/>
            <circle cx="280" cy="280" r="150" fill="url(#sphere)" stroke="#C81E3A" stroke-opacity="0.8" stroke-width="1.5"/>
            <g fill="none" stroke="#C81E3A" stroke-opacity="0.55">
              <ellipse cx="280" cy="280" rx="150" ry="55"/>
              <ellipse cx="280" cy="280" rx="150" ry="105"/>
              <ellipse cx="280" cy="280" rx="55" ry="150"/>
              <ellipse cx="280" cy="280" rx="105" ry="150"/>
            </g>
            <path d="M262 262 l36 36 M298 262 l-36 36" stroke="#FF8A9B" stroke-width="2" stroke-linecap="round"/>
            <circle cx="280" cy="280" r="5" fill="#FF8A9B"/>
          </svg>
          <svg class="orbit-rings spin" viewBox="0 0 560 560" aria-hidden="true" focusable="false">
              <ellipse cx="280" cy="280" rx="255" ry="95" fill="none" stroke="#C81E3A" stroke-opacity="0.5" transform="rotate(-28 280 280)"/>
              <ellipse cx="280" cy="280" rx="235" ry="120" fill="none" stroke="#C81E3A" stroke-opacity="0.35" transform="rotate(35 280 280)"/>
              <circle cx="490" cy="150" r="6" fill="#FF8A9B"/>
              <circle cx="95" cy="360" r="5" fill="#FF8A9B"/>
              <circle cx="400" cy="470" r="4" fill="#FF8A9B"/>
              <path d="M150 130 l14 18 M430 175 l18 -12 M140 420 l18 -12" stroke="#FF8A9B" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <p class="orbit-badge">${h.badge.map(esc).join('<br>')}</p>
          <dl class="orbit-status">
            ${h.status.map((s) => `<div><dt>${esc(s.k)}</dt><dd${s.rose ? ' class="rose"' : ''}>${esc(s.v)}</dd></div>`).join('\n            ')}
          </dl>
        </div>`;
}

export function Hero(h) {
  const h1 = h.lines
    .map((l) => (l.style === 'solid' ? esc(l.text) : `<span class="${l.style === 'rose' ? 'rose' : 'outline'}">${esc(l.text)}</span>`))
    .join('<br>');
  const intro = h.intro.map((r) => (r.strong ? `<strong>${esc(r.text)}</strong>` : esc(r.text))).join('');
  return `<section id="top" class="hero grid-bg" aria-labelledby="hero-title">
  <div class="hero-glow" aria-hidden="true"></div>
  <div class="wrap hero-inner">
    <p class="rule-label">${icon.target()}${esc(h.rule)}<span class="rule-line" aria-hidden="true"></span></p>
    <div class="hero-grid">
      <div class="hero-text">
        <p class="kicker">${icon.pulseLine()}${esc(h.kicker)}</p>
        <h1 class="h1" id="hero-title">${h1}</h1>
        <p class="hero-intro">${intro}</p>
        <div class="btn-row">
          ${Button({ href: '#projects', label: 'EXPLORE MY WORK ', variant: 'primary', iconAfter: icon.arrowUpRight() })}
          ${cvExists ? Button({ href: '', label: 'VIEW MY RESUME', variant: 'ghost', iconBefore: icon.eye(), attrs: cvAttrs(), srSuffix: ' (PDF)' }) : ''}
          ${Button({ href: '#contact', label: 'GET IN TOUCH ', variant: 'ghost-bl', iconAfter: icon.arrowRight() })}
        </div>
        <ul class="icon-row" aria-label="Profiles and email">
          <li><a class="icon-btn" href="${esc(site.github)}" aria-label="GitHub (opens in a new tab)" ${extAttrs}>${icon.github()}</a></li>
          <li><a class="icon-btn ruby" href="${esc(site.linkedin)}" aria-label="LinkedIn (opens in a new tab)" ${extAttrs}>${icon.linkedin()}</a></li>
          <li><a class="icon-btn" href="mailto:${esc(site.email)}" aria-label="Email ${esc(site.email)}">${icon.email()}</a></li>
        </ul>
      </div>
      ${OrbitGraphic(h)}
    </div>
  </div>
</section>`;
}

// ---------------------------------------------------------------- 01 about
export function About(a) {
  return Section(
    'about',
    `    ${SectionLabel('about')}
    <div class="about-grid">
      ${SectionHeading('about', a.heading)}
      <div class="about-body">
        ${a.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('\n        ')}
        <p class="motto">${esc(a.motto)}</p>
      </div>
    </div>`,
  );
}

// ---------------------------------------------------------------- 02 experience
const bulletRuns = (b) => b.map((r) => (r.strong ? `<strong>${esc(r.text)}</strong>` : esc(r.text))).join('');

export function ExperienceCard(r) {
  const dates = r.start ? `<p class="date-chip"><span class="visually-hidden">Dates: </span>${esc(r.start)} — ${esc(r.end ?? '')}</p>` : '';
  return `<article class="card cut exp-card">
        <div class="exp-head">
          ${dates}
          <h3 class="h3">${esc(r.title)}</h3>
          <p class="org">${esc(r.org)}</p>
        </div>
        <div class="exp-body">
          <ul class="bullets">
            ${r.bullets.map((b) => `<li>${bulletRuns(b)}</li>`).join('\n            ')}
          </ul>
          ${Chips(r.chips, `${r.org} technologies`, 'panel2')}
        </div>
      </article>`;
}

export function Experience(intro, roles) {
  return Section(
    'experience',
    `    ${SectionLabel('experience')}
    ${SectionHeading('experience', intro.heading)}
    <div class="exp-list">
      ${roles.map(ExperienceCard).join('\n      ')}
    </div>`,
    { cls: 'section-tight' },
  );
}

// ---------------------------------------------------------------- 03 projects
const flowFigure = (steps, label) =>
  `<figure class="flow" aria-label="${esc(label)}">
            ${steps
              .map((s) =>
                s.kind === 'pair'
                  ? `<div class="flow-pair">${s.items.map((t) => `<div class="flow-box">${esc(t)}</div>`).join('')}</div>`
                  : `<div class="flow-${s.kind}">${esc(s.text)}</div>`,
              )
              .join('\n            ')}
          </figure>`;

export function ProjectCard(p) {
  const c = p.card;
  const name = esc(c.title);
  const meta = `<p class="proj-meta"><span class="ruby-text">${esc(c.category.toUpperCase())}</span><span class="muted" aria-hidden="true">·</span><span class="proj-status rose">${
    c.pulse ? '<span class="dot dot-sm pulse" aria-hidden="true"></span>' : c.layout === 'wide' ? '<span aria-hidden="true">● </span>' : ''
  }${esc(c.status.toUpperCase())}</span></p>`;
  const buttons = [
    p.repo
      ? Button({ href: p.repo, label: 'GITHUB ↗', variant: 'primary', cls: 'btn-sm', external: true, srSuffix: `: ${c.title} source code` })
      : '',
    Button({ href: `/projects/${p.slug}/`, label: 'CASE STUDY', variant: 'plain', cls: 'btn-sm', srSuffix: `: ${p.name}` }),
  ]
    .filter(Boolean)
    .join('\n            ');
  const extra = [
    c.flow ? flowFigure(c.flow, `${c.title} payment flow`) : '',
    c.stats
      ? `<dl class="stats">${c.stats.map((s) => `<div><dt class="visually-hidden">${esc(s.label)}</dt><dd><span class="stat-n">${esc(s.n)}</span><span class="stat-l" aria-hidden="true">${esc(s.label.toUpperCase())}</span></dd></div>`).join('')}</dl>`
      : '',
    c.done
      ? `<div class="scope-mini">
            <p><span class="scope-tag rose">✓ DONE&#160;&#160;</span>${esc(c.done)}</p>
            <p class="muted"><span class="scope-tag ruby-text">○ NEXT&#160;&#160;</span>${esc(c.next)}</p>
          </div>`
      : '',
  ].join('');
  const titleCls = c.title.length > 12 ? 'proj-title proj-title-sm' : 'proj-title';

  if (c.layout === 'wide') {
    return `<article class="card cut proj-card proj-wide">
        <div class="proj-wide-text">
          ${meta}
          <h3 class="${titleCls}">${name.toUpperCase()}</h3>
          <p class="proj-desc proj-desc-lg">${esc(c.desc)}</p>
          ${Chips(c.chips, `${c.title} stack`, 'bg')}
          <p class="proj-actions">
            ${buttons}
          </p>
        </div>
        <div class="proj-slot${c.shot ? ' proj-slot-shot' : ''}">
          ${c.shot ? cardShot(c.shot) : flowFigure(c.arch, `${c.title} architecture`)}
        </div>
      </article>`;
  }
  return `<article class="card cut proj-card">
        ${meta}
        <h3 class="${titleCls}">${name.toUpperCase()}</h3>
        <p class="proj-desc">${esc(c.desc)}</p>
        ${c.chips.length ? Chips(c.chips, `${c.title} stack`, 'bg') : ''}
        ${extra}
        <p class="proj-actions proj-actions-end">
            ${buttons}
        </p>
      </article>`;
}

// Screenshot in a wide card's picture slot: same AVIF/WebP set as the case-study gallery.
function cardShot(s) {
  const set = (fmt) => `${s.base}-800.${fmt} 800w, ${s.base}-1200.${fmt} 1200w`;
  return `<picture>
            <source type="image/avif" srcset="${set('avif')}" sizes="(min-width: 1240px) 610px, (min-width: 920px) 50vw, 100vw">
            <source type="image/webp" srcset="${set('webp')}" sizes="(min-width: 1240px) 610px, (min-width: 920px) 50vw, 100vw">
            <img src="${s.base}-800.webp" width="${s.width}" height="${s.height}" alt="${esc(s.alt)}" loading="lazy" decoding="async">
          </picture>`;
}

export function Projects(intro, list) {
  return Section(
    'projects',
    `    ${SectionLabel('projects')}
    ${SectionHeading('projects', intro.heading)}
    <div class="proj-grid">
      ${list.map(ProjectCard).join('\n      ')}
    </div>`,
    { cls: 'section-tight' },
  );
}

// ---------------------------------------------------------------- 04 expertise
export function DomainCard(d, i) {
  return `<article class="card cut accent-card domain-card">
        <span class="icon-box">${icon[d.icon]()}</span>
        <h3 class="h3 h3-sm">${esc(d.title)}</h3>
        <p class="domain-desc">${esc(d.desc)}</p>
        <p class="domain-no">DOMAIN / ${String(i + 1).padStart(2, '0')}</p>
      </article>`;
}

export function Expertise(e) {
  return Section(
    'expertise',
    `    ${SectionLabel('expertise')}
    ${SectionHeading('expertise', e.heading)}
    <p class="lead">${esc(e.lead)}</p>
    <div class="card-grid">
      ${e.domains.map(DomainCard).join('\n      ')}
    </div>`,
  );
}

// ---------------------------------------------------------------- 05 stack
/** Marquee: two identical runs scroll by half their width. Decorative, so aria-hidden; the list is given in text. */
export const Marquee = (items, { cls = '', reverse = false } = {}) => {
  const run = `<span class="marquee-run">${items.map((t) => `<span class="marquee-chip">${esc(t.toUpperCase())}</span>`).join('')}</span>`;
  return `<div class="marquee-band${cls ? ' ' + cls : ''}" aria-hidden="true"><div class="marquee${reverse ? ' marquee-rev' : ''}">${run}${run}</div></div>`;
};

export function Stack(st) {
  return Section(
    'stack',
    `<div class="wrap section-inner stack-head">
    ${SectionLabel('stack')}
    ${SectionHeading('stack', st.heading)}
  </div>
  ${Marquee(st.rowA, { cls: 'band-first' })}
  ${Marquee(st.rowB, { cls: 'band-rose', reverse: true })}
  <p class="wrap stack-list"><span class="visually-hidden">Technologies: </span>${[...st.rowA, ...st.rowB].map(esc).join(' · ')}</p>`,
    { cls: 'section-bleed', bleed: true },
  );
}

// ---------------------------------------------------------------- 06 education
export const EducationCard = (e) =>
  `<article class="card cut accent-card edu-card">
        <p class="edu-type">${esc(e.type.toUpperCase())}${e.when ? ` · ${esc(e.when.toUpperCase())}` : ''}</p>
        <h3 class="h3 h3-sm">${esc(e.name)}</h3>
        <p class="muted">${esc(e.provider)}</p>
      </article>`;

export function Education(intro, list) {
  return Section(
    'education',
    `    ${SectionLabel('education')}
    ${SectionHeading('education', intro.heading)}
    <div class="card-grid">
      ${list.map(EducationCard).join('\n      ')}
    </div>`,
  );
}

// ---------------------------------------------------------------- 07 services
export const ServiceRow = (title, i, base = '') =>
  `<li><a class="service-row" href="${base}#contact"><span class="service-no">${String(i + 1).padStart(2, '0')}</span><span class="service-title">${esc(title)}</span><span class="service-arrow" aria-hidden="true">↗</span></a></li>`;

export function Services(sv) {
  return Section(
    'services',
    `    ${SectionLabel('services')}
    ${SectionHeading('services', sv.heading)}
    <p class="lead">${esc(sv.lead)}</p>
    <ul class="service-grid">
      ${sv.items.map((t, i) => ServiceRow(t, i)).join('\n      ')}
    </ul>`,
  );
}

// ---------------------------------------------------------------- 08 contact
export const ChannelCard = ({ href, name, sub, iconSvg, tone, external }) =>
  `<a class="card channel channel-${tone}" href="${esc(href)}"${external ? ' ' + extAttrs : ''}>
        <span class="channel-top"><span class="channel-icon">${iconSvg}</span><span class="muted" aria-hidden="true">↗</span></span>
        <span class="channel-name">${esc(name)}</span>
        <span class="channel-sub">${esc(sub)}</span>${external ? NEW_TAB : ''}
      </a>`;

export function Contact(c) {
  return Section(
    'contact',
    `    ${SectionLabel('contact')}
    <div class="contact-grid">
      ${SectionHeading('contact', c.heading)}
      <div class="contact-body">
        <p class="contact-text">${esc(c.availability)}</p>
        <p class="btn-row">
          ${Button({ href: `mailto:${site.email}`, label: 'SEND AN EMAIL ↗', variant: 'primary' })}
          ${cvExists ? Button({ href: '', label: 'DOWNLOAD CV', variant: 'ghost-bl', attrs: cvAttrs(), srSuffix: ' (PDF)' }) : ''}
        </p>
      </div>
    </div>
    <div class="channel-grid">
      ${ChannelCard({ href: site.github, name: 'GITHUB', sub: c.channels.github, iconSvg: icon.github(26), tone: 'text', external: true })}
      ${ChannelCard({ href: site.linkedin, name: 'LINKEDIN', sub: c.channels.linkedin, iconSvg: icon.linkedin(26), tone: 'ruby', external: true })}
      ${ChannelCard({ href: `mailto:${site.email}`, name: 'EMAIL', sub: site.email, iconSvg: icon.email(26), tone: 'rose', external: false })}
    </div>`,
    { cls: 'section-contact' },
  );
}

// ---------------------------------------------------------------- banner + footer
export const Banner = (phrases) => {
  const run = `<span class="banner-run">${phrases.map((t) => `<span>${esc(t)}</span><span class="rose">✳</span>`).join('')}</span>`;
  return `<div class="banner" aria-hidden="true"><div class="marquee banner-track">${run}${run}</div></div>`;
};

export function Footer(f, { home }) {
  const base = home ? '' : '/';
  const explore = ['about', 'experience', 'projects', 'expertise', 'contact'].map((id) => sections.find((s) => s.id === id));
  return `<footer class="site-footer">
  <div class="wrap footer-inner">
    <div class="footer-grid">
      <div class="footer-brand">
        <p class="brand footer-logo"><span class="brand-mark brand-mark-sq">${icon.mark()}</span><span class="brand-text"><span class="brand-name brand-name-sm">${esc(site.shortName.toUpperCase())}</span><span class="brand-tag">${esc(f.role)}</span></span></p>
        <p class="muted">${esc(f.blurb)}</p>
        <p class="footer-loc">${icon.pin()}${esc(site.location)}</p>
      </div>
      <nav class="footer-col" aria-label="Explore">
        <p class="footer-head">EXPLORE</p>
        ${explore.map((s) => `<a class="u" href="${base}#${s.id}">${esc(s.nav)}</a>`).join('\n        ')}
      </nav>
      <div class="footer-col">
        <p class="footer-head">CONNECT</p>
        <a class="u" href="mailto:${esc(site.email)}">${esc(site.email)} <span aria-hidden="true">↗</span></a>
        <a class="u" href="${esc(site.github)}" ${extAttrs}>GitHub <span aria-hidden="true">↗</span>${NEW_TAB}</a>
        <a class="u" href="${esc(site.linkedin)}" ${extAttrs}>LinkedIn <span aria-hidden="true">↗</span>${NEW_TAB}</a>
        ${cvExists ? `<a class="u footer-cv" ${cvAttrs()}>DOWNLOAD CV <span aria-hidden="true">↗</span><span class="visually-hidden"> (PDF)</span></a>` : ''}
      </div>
      <div class="footer-cta">
        <p class="footer-status"><span class="dot dot-sm" aria-hidden="true"></span>${esc(f.cta.status)}</p>
        <p class="footer-cta-title">${esc(f.cta.title)}</p>
        <p class="muted footer-cta-body">${esc(f.cta.body)}</p>
        <a class="footer-cta-btn" href="mailto:${esc(site.email)}">${esc(f.cta.action)}<span aria-hidden="true">↗</span></a>
      </div>
    </div>
    <div class="footer-bar">
      <span>${esc(f.copyright)}</span>
      <span>${esc(f.built)}</span>
      <a class="u rose footer-top" href="${home ? '#top' : '#main'}">BACK TO TOP <span aria-hidden="true">↑</span></a>
    </div>
  </div>
</footer>`;
}

// ---------------------------------------------------------------- case-study page
const paras = (list) => list.map((p) => `<p>${esc(p)}</p>`).join('\n        ');
const plainList = (items) => (items.length ? `<ul class="bullets">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : '');

function caseSection(id, title, inner) {
  if (!inner) return '';
  return `<section class="case-section" aria-labelledby="${id}">
      <h2 class="case-h2" id="${id}"><span class="section-plus" aria-hidden="true">+</span>${esc(title.toUpperCase())}</h2>
      <div class="case-content">
        ${inner}
      </div>
    </section>`;
}

function shot(s) {
  const set = (fmt) => `${s.base}-800.${fmt} 800w, ${s.base}-1200.${fmt} 1200w`;
  return `<figure class="shot">
          <picture>
            <source type="image/avif" srcset="${set('avif')}" sizes="(min-width: 1000px) 920px, 100vw">
            <source type="image/webp" srcset="${set('webp')}" sizes="(min-width: 1000px) 920px, 100vw">
            <img src="${s.base}-1200.webp" width="${s.width}" height="${s.height}" alt="${esc(s.alt)}" loading="lazy" decoding="async">
          </picture>
          <figcaption>${esc(s.caption)}</figcaption>
        </figure>`;
}

export function CaseStudyPage(p, all) {
  const c = p.card;
  const others = all.filter((o) => o.slug !== p.slug);
  const actions = [
    p.repo ? Button({ href: p.repo, label: 'SOURCE ON GITHUB ↗', variant: 'primary', external: true }) : '',
    p.demo ? Button({ href: p.demo, label: 'LIVE DEMO ↗', variant: 'ghost', external: true }) : '',
  ].filter(Boolean);

  const scope = p.scope
    ? `<div class="scope-grid">
          <div class="card cut accent-card scope-col"><h3 class="scope-h"><span class="rose">✓</span> IMPLEMENTED</h3>${plainList(p.scope.implemented)}</div>
          ${p.scope.inProgress.length ? `<div class="card cut scope-col scope-wip"><h3 class="scope-h"><span class="dot dot-sm" aria-hidden="true"></span> IN PROGRESS</h3>${plainList(p.scope.inProgress)}</div>` : ''}
          <div class="card cut scope-col scope-planned"><h3 class="scope-h"><span class="ruby-text" aria-hidden="true">○</span> PLANNED, NOT BUILT YET</h3>${plainList(p.scope.planned)}</div>
        </div>`
    : '';

  const decisions = p.decisions
    .map(
      (d) => `<div class="card cut accent-card decision">
          <h3 class="h3 h3-sm">${esc(d.title)}</h3>
          <p>${esc(d.body)}</p>
          ${d.tradeoff ? `<p class="tradeoff"><span class="scope-tag rose">TRADE-OFF&#160;&#160;</span>${esc(d.tradeoff)}</p>` : ''}
        </div>`,
    )
    .join('\n        ');

  const excerpt = p.excerpt
    ? `<figure class="code-figure">
          <figcaption class="code-bar"><span>${esc(p.excerpt.title)}</span><span class="ruby-text">${esc(p.excerpt.lang.toUpperCase())}</span></figcaption>
          <pre class="code" tabindex="0" aria-label="${esc(p.excerpt.title)}, scrollable"><code>${esc(p.excerpt.code)}</code></pre>
          <p class="code-note">${esc(p.excerpt.caption)}</p>
        </figure>`
    : '';

  const diagram = p.diagram
    ? `<figure class="diagram">
          <div class="diagram-scroll" tabindex="0" role="region" aria-label="${esc(p.name)} diagram, scrollable"><img src="${p.diagram.src}" style="--w: ${p.diagram.width}px" width="${p.diagram.width}" height="${p.diagram.height}" alt="${esc(p.diagram.alt)}" loading="lazy" decoding="async"></div>
          <figcaption>${esc(p.diagram.caption)}</figcaption>
        </figure>
        <p class="diagram-text">${esc(p.diagramText)}</p>`
    : '';

  const role = p.role.length > 1 ? `<p>${esc(p.role[0])}</p>${plainList(p.role.slice(1))}` : paras(p.role);

  return `<article class="case">
  <header class="case-hero grid-bg">
    <div class="wrap case-hero-inner">
      <p class="crumb"><a class="u" href="/#projects"><span aria-hidden="true">←</span> ALL PROJECTS</a></p>
      <p class="proj-meta"><span class="ruby-text">${esc(c.category.toUpperCase())}</span><span class="muted" aria-hidden="true">·</span><span class="rose">${esc(c.status.toUpperCase())}</span></p>
      <h1 class="h2 case-title" id="case-title">${esc(p.name.toUpperCase())}</h1>
      <p class="lead">${esc(p.summary)}</p>
      ${Chips(p.stack, `${p.name} stack`, 'panel2')}
      ${actions.length ? `<p class="btn-row">${actions.join('')}</p>` : ''}
    </div>
  </header>
  <div class="wrap case-body">
    ${p.notice ? `<aside class="notice" aria-label="About this case study"><p>${esc(p.notice)}</p></aside>` : ''}
    ${caseSection('context', 'Context and problem', paras(p.context))}
    ${caseSection('role', 'My role', role)}
    ${caseSection('architecture', 'Architecture', diagram)}
    ${caseSection('decisions', 'Key engineering decisions', decisions + (excerpt ? '\n        ' + excerpt : ''))}
    ${caseSection('screens', 'Screenshots', p.shots.map(shot).join('\n        '))}
    ${caseSection('challenges', 'Challenges', plainList(p.challenges))}
    ${caseSection('testing', 'Testing and quality', plainList(p.testing))}
    ${caseSection('scope', 'Implemented vs planned', scope)}
    ${caseSection('next', 'What I’d do next', plainList(p.next))}
    <nav class="case-nav" aria-labelledby="case-nav-title">
      <h2 class="case-h2" id="case-nav-title"><span class="section-plus" aria-hidden="true">+</span>OTHER PROJECTS</h2>
      <ul class="service-grid">
        ${others.map((o, i) => `<li><a class="service-row" href="/projects/${o.slug}/"><span class="service-no">${String(i + 1).padStart(2, '0')}</span><span class="service-title">${esc(o.name)}</span><span class="service-arrow" aria-hidden="true">↗</span></a></li>`).join('\n        ')}
      </ul>
    </nav>
  </div>
</article>`;
}

export function NotFoundBody(all) {
  return `<section class="case-hero grid-bg not-found" aria-labelledby="nf-title">
  <div class="wrap case-hero-inner">
    <p class="section-label"><span class="section-plus" aria-hidden="true">+</span>404 / PAGE NOT FOUND</p>
    <h1 class="h2" id="nf-title">NOTHING <span class="rose">HERE.</span></h1>
    <p class="lead">There is nothing at this address. It may have moved when the site was rebuilt.</p>
    <p class="btn-row">${Button({ href: '/', label: 'BACK TO HOME ', variant: 'primary', iconAfter: icon.arrowRight() })}</p>
    <ul class="service-grid">
      ${all.map((o, i) => `<li><a class="service-row" href="/projects/${o.slug}/"><span class="service-no">${String(i + 1).padStart(2, '0')}</span><span class="service-title">${esc(o.name)}</span><span class="service-arrow" aria-hidden="true">↗</span></a></li>`).join('\n      ')}
    </ul>
  </div>
</section>`;
}
