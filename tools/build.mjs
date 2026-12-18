// Static site generator. Zero dependencies: node:fs + template literals.
// Reads content/*.mjs and writes the deployable site into the repo root:
//   index.html, projects/<slug>/index.html, 404.html, sitemap.xml, robots.txt
// The output is committed, so Vercel serves it as a zero-config static site (no build step there).
import { writeFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { site } from '../content/site.mjs';
import { experience } from '../content/experience.mjs';
import { education } from '../content/education.mjs';
import { skills, levels, levelHelp } from '../content/skills.mjs';
import { projects } from '../content/projects.mjs';

const root = resolve(import.meta.dirname, '..');
const CSS_VERSION = statSync(join(root, 'assets/css/site.css')).mtimeMs.toFixed(0);

// ---------------------------------------------------------------- helpers
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ext = (href, text, cls = '') =>
  `<a href="${esc(href)}"${cls ? ` class="${cls}"` : ''} target="_blank" rel="noopener noreferrer">${text}<span class="visually-hidden"> (opens in a new tab)</span></a>`;
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const cvExists = site.cv && existsSync(join(root, site.cv.path));

const icon = {
  github: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55l-.02-2.12c-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.4-5.28 5.69.42.36.78 1.08.78 2.17l-.01 3.22c0 .3.2.66.79.55A10.52 10.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z"/></svg>',
  linkedin: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.14 1.45-2.14 2.94v5.66H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
  email: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></g></svg>',
  file: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 2.5h8l4.5 4.5v14.5H6z"/><path d="M14 2.5V7h4.5M9 12.5h6M9 16h6"/></g></svg>',
};

const statusClass = (st) => 'status-' + slugify(st);
const badges = (p) =>
  `<ul class="badges" aria-label="Project status and type">` +
  (p.status ? `<li class="badge badge-status ${statusClass(p.status)}"><span class="status-icon" aria-hidden="true"></span>${esc(p.status)}</li>` : '') +
  `<li class="badge badge-kind">${esc(p.kind)}</li></ul>`;
const tags = (list, label = 'Stack') =>
  `<ul class="tags" aria-label="${esc(label)}">${list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;

const cvLink = (cls = '') =>
  cvExists
    ? `<a href="${esc(site.cv.path)}" download="${esc(site.cv.filename)}"${cls ? ` class="${cls}"` : ''} type="application/pdf">Download CV <span class="muted-inline">(PDF)</span></a>`
    : '';

// ---------------------------------------------------------------- layout
function layout({ path, title, description, body, jsonld = null, ogType = 'website' }) {
  const url = site.origin + path;
  const nav = [
    ['Experience', '/#experience'],
    ['Projects', '/#projects'],
    ['Skills', '/#skills'],
    ['Contact', '/#contact'],
  ];
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(url)}">
<meta name="author" content="${esc(site.name)}">
<meta name="theme-color" content="#12233F">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(site.origin)}/assets/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(site.name)}, ${esc(site.title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(site.origin)}/assets/og-image.png">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/IBMPlexSans-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css?v=${CSS_VERSION}">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>\n` : ''}</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/">${esc(site.name)}</a>
    <nav aria-label="Main">
      <ul class="nav-list">
        ${nav.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('\n        ')}
        ${cvExists ? `<li><a href="${esc(site.cv.path)}" download="${esc(site.cv.filename)}" type="application/pdf">CV</a></li>` : ''}
      </ul>
    </nav>
  </div>
</header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="site-footer">
  <div class="container footer-inner">
    <p>© ${new Date().getFullYear()} ${esc(site.name)} · ${esc(site.location)}</p>
    <p>Static HTML and CSS, generated from a content module. ${ext('https://github.com/Trixiemacharia/Personal_portfolio', 'Source on GitHub')}</p>
  </div>
</footer>
</body>
</html>
`;
}

// ---------------------------------------------------------------- home sections
function hero() {
  const a = site.heroArtifact;
  return `<section class="hero" aria-labelledby="hero-title">
  <div class="container hero-grid">
    <div class="hero-text">
      <h1 id="hero-title">${esc(site.name)}</h1>
      <p class="hero-role">${esc(site.title)} <span class="hero-loc">· ${esc(site.location)}</span></p>
      <p class="hero-focus">${esc(site.focus)}</p>
      ${site.intro.map((p) => `<p class="hero-intro">${esc(p)}</p>`).join('\n      ')}
      <p class="hero-availability"><span class="avail-dot" aria-hidden="true"></span>${esc(site.availability)}</p>
      <div class="cta-row">
        <a class="btn btn-primary" href="#projects">View projects</a>
        ${cvLink('btn btn-secondary')}
      </div>
      <ul class="contact-icons" aria-label="Profiles and email">
        <li>${ext(site.github, `${icon.github}<span>GitHub</span>`)}</li>
        <li>${ext(site.linkedin, `${icon.linkedin}<span>LinkedIn</span>`)}</li>
        <li><a href="mailto:${esc(site.email)}">${icon.email}<span>Email</span></a></li>
      </ul>
    </div>
    <figure class="artifact">
      <div class="artifact-bar"><span>FinGuard</span><span class="mono">HTTP</span></div>
      <pre class="code" tabindex="0"><code>${esc(a.code)}</code></pre>
      <figcaption>${esc(a.caption)} <a href="/projects/finguard/">Read the case study</a></figcaption>
    </figure>
  </div>
</section>`;
}

function sectionHead(id, title, lead = '') {
  return `<div class="section-head"><h2 id="${id}-title">${esc(title)}</h2>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}</div>`;
}

function experienceSection() {
  const items = experience
    .map((r) => {
      const dates = r.start ? `${esc(r.start)} – ${esc(r.end ?? '')}` : '';
      const orgLine = [r.org, r.type].filter(Boolean).map(esc).join(' · ');
      const cs = r.caseStudy ? projects.find((p) => p.slug === r.caseStudy) : null;
      return `<article class="record">
      <header class="record-head">
        <div>
          <h3>${esc(r.title)}</h3>
          <p class="record-sub">${orgLine}</p>
        </div>
        <p class="record-meta">${dates ? `<span>${dates}</span>` : ''}<span>${esc(r.location)}</span></p>
      </header>
      <ul class="bullets">
        ${r.bullets.map((b) => `<li>${esc(b)}</li>`).join('\n        ')}
      </ul>
      ${cs ? `<p class="record-link"><a href="/projects/${cs.slug}/">How I worked on ${esc(cs.name)}<span class="arrow" aria-hidden="true">&nbsp;→</span></a></p>` : ''}
    </article>`;
    })
    .join('\n    ');
  return `<section class="section" id="experience" aria-labelledby="experience-title">
  <div class="container">
    ${sectionHead('experience', 'Experience')}
    <div class="stack">
    ${items}
    </div>
  </div>
</section>`;
}

function projectRecord(p, compact) {
  const links = [
    `<a href="/projects/${p.slug}/">${compact ? 'Read the write-up' : 'Read the case study'}<span class="visually-hidden">: ${esc(p.name)}</span><span class="arrow" aria-hidden="true">&nbsp;→</span></a>`,
    p.repo ? ext(p.repo, `Source on GitHub<span class="visually-hidden">: ${esc(p.name)}</span>`) : `<span class="muted">Private repository</span>`,
    p.demo ? ext(p.demo, 'Live demo') : '',
  ].filter(Boolean);
  return `<article class="record${compact ? ' record-compact' : ' record-featured'}">
      <header class="record-head">
        <div>
          <h3><a href="/projects/${p.slug}/">${esc(p.name)}</a></h3>
        </div>
        ${badges(p)}
      </header>
      <p class="record-summary">${esc(p.summary)}</p>
      ${tags(p.stack, `${p.name} stack`)}
      <p class="record-links">${links.join('<span class="sep" aria-hidden="true">·</span>')}</p>
    </article>`;
}

function projectsSection() {
  const featured = projects.filter((p) => p.featured);
  const compact = projects.filter((p) => !p.featured);
  return `<section class="section" id="projects" aria-labelledby="projects-title">
  <div class="container">
    ${sectionHead('projects', 'Projects', 'Three case studies with architecture, decisions and what is still planned, then two shorter write-ups.')}
    <div class="stack">
    ${featured.map((p) => projectRecord(p, false)).join('\n    ')}
    </div>
    <h3 class="subhead">More projects</h3>
    <div class="grid-2">
    ${compact.map((p) => projectRecord(p, true)).join('\n    ')}
    </div>
    <p class="more-link">${ext(site.github + '?tab=repositories', 'All repositories on GitHub')}</p>
  </div>
</section>`;
}

function skillsSection() {
  const legend = levels.map((l) => `<li><span class="lvl lvl-${slugify(l)}">${l}</span> ${esc(levelHelp[l])}</li>`).join('');
  const groups = skills
    .map(
      (g) => `<div class="skill-group">
        <h3>${esc(g.group)}</h3>
        <ul>
          ${g.items.map((i) => `<li><span class="skill-name">${esc(i.name)}</span> <span class="lvl lvl-${slugify(i.level)}">${i.level}</span></li>`).join('\n          ')}
        </ul>
      </div>`,
    )
    .join('\n      ');
  return `<section class="section" id="skills" aria-labelledby="skills-title">
  <div class="container">
    ${sectionHead('skills', 'Skills', 'Each skill is tagged with where I used it.')}
    <ul class="legend" aria-label="What the tags mean">${legend}</ul>
    <div class="skills-grid">
      ${groups}
    </div>
  </div>
</section>`;
}

function educationSection() {
  const items = education
    .map((e) => {
      const sub = [e.provider, e.status].filter(Boolean).map(esc).join(' · ');
      return `<article class="record">
      <header class="record-head">
        <div>
          <h3>${esc(e.name)}</h3>
          ${sub ? `<p class="record-sub">${sub}</p>` : ''}
        </div>
        ${e.dates ? `<p class="record-meta"><span>${esc(e.dates)}</span></p>` : ''}
      </header>
      <p class="record-summary">${esc(e.detail)}</p>
      ${
        e.links.length
          ? `<ul class="link-list">${e.links.map((l) => `<li>${ext(l.href, `<span class="mono">${esc(l.label)}</span>`)}<span class="link-note">${esc(l.note)}</span></li>`).join('')}</ul>`
          : ''
      }
    </article>`;
    })
    .join('\n    ');
  return `<section class="section" id="education" aria-labelledby="education-title">
  <div class="container">
    ${sectionHead('education', 'Education and training')}
    <div class="stack">
    ${items}
    </div>
  </div>
</section>`;
}

function contactSection() {
  return `<section class="section section-contact" id="contact" aria-labelledby="contact-title">
  <div class="container contact-grid">
    <div>
      <h2 id="contact-title">Contact</h2>
      <p class="contact-positioning">${esc(site.positioning)}</p>
      <p>${esc(site.availability)}</p>
    </div>
    <ul class="contact-list">
      <li><span class="contact-label">Email</span><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></li>
      <li><span class="contact-label">LinkedIn</span>${ext(site.linkedin, 'stacy-macharia')}</li>
      <li><span class="contact-label">GitHub</span>${ext(site.github, 'Trixiemacharia')}</li>
      ${cvExists ? `<li><span class="contact-label">CV</span>${cvLink()}</li>` : ''}
    </ul>
  </div>
</section>`;
}

// ---------------------------------------------------------------- case study page
function picture(s) {
  const set = (fmt) => `${s.base}-800.${fmt} 800w, ${s.base}-1200.${fmt} 1200w`;
  return `<figure class="shot">
        <picture>
          <source type="image/avif" srcset="${set('avif')}" sizes="(min-width: 960px) 880px, 100vw">
          <source type="image/webp" srcset="${set('webp')}" sizes="(min-width: 960px) 880px, 100vw">
          <img src="${s.base}-1200.webp" width="${s.width}" height="${s.height}" alt="${esc(s.alt)}" loading="lazy" decoding="async">
        </picture>
        <figcaption>${esc(s.caption)}</figcaption>
      </figure>`;
}

function caseSection(id, title, inner) {
  if (!inner) return '';
  return `<section class="case-section" aria-labelledby="${id}">
      <h2 id="${id}">${esc(title)}</h2>
      ${inner}
    </section>`;
}

const paras = (list) => list.map((p) => `<p>${esc(p)}</p>`).join('\n      ');
const list = (items, cls = 'bullets') => (items.length ? `<ul class="${cls}">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : '');

function projectPage(p) {
  const others = projects.filter((o) => o.slug !== p.slug);
  const linkItems = [
    p.repo ? `<li>${ext(p.repo, 'Source code on GitHub')}</li>` : '',
    p.demo ? `<li>${ext(p.demo, 'Live demo')}</li>` : '',
  ].join('');

  const scope = p.scope
    ? `<div class="scope">
        <div class="scope-col scope-done">
          <h3><span class="scope-mark" aria-hidden="true">✓</span> Implemented</h3>
          ${list(p.scope.implemented, 'scope-list')}
        </div>
        ${
          p.scope.inProgress.length
            ? `<div class="scope-col scope-wip">
          <h3><span class="scope-mark scope-mark-wip" aria-hidden="true"></span> In progress</h3>
          ${list(p.scope.inProgress, 'scope-list')}
        </div>`
            : ''
        }
        <div class="scope-col scope-planned">
          <h3><span class="scope-mark" aria-hidden="true">○</span> Planned, not built yet</h3>
          ${list(p.scope.planned, 'scope-list')}
        </div>
      </div>`
    : '';

  const decisions = p.decisions.length
    ? p.decisions
        .map(
          (d) => `<div class="decision">
        <h3>${esc(d.title)}</h3>
        <p>${esc(d.body)}</p>
        ${d.tradeoff ? `<p class="tradeoff"><strong>Trade-off:</strong> ${esc(d.tradeoff)}</p>` : ''}
      </div>`,
        )
        .join('\n      ')
    : '';

  const excerpt = p.excerpt
    ? `<figure class="artifact artifact-wide">
        <div class="artifact-bar"><span>${esc(p.excerpt.title)}</span><span class="mono">${esc(p.excerpt.lang)}</span></div>
        <pre class="code" tabindex="0"><code>${esc(p.excerpt.code)}</code></pre>
        <figcaption>${esc(p.excerpt.caption)}</figcaption>
      </figure>`
    : '';

  const diagram = p.diagram
    ? `<figure class="diagram">
        <div class="diagram-scroll" tabindex="0" role="region" aria-label="${esc(p.name)} diagram, scrollable"><img src="${p.diagram.src}" style="--w: ${p.diagram.width}px" width="${p.diagram.width}" height="${p.diagram.height}" alt="${esc(p.diagram.alt)}" loading="lazy" decoding="async"></div>
        <figcaption>${esc(p.diagram.caption)}</figcaption>
      </figure>
      <p class="diagram-text">${esc(p.diagramText)}</p>`
    : '';

  const body = `<article class="case container">
  <p class="crumb"><a href="/#projects"><span aria-hidden="true">←</span> All projects</a></p>
  <header class="case-head">
    <h1>${esc(p.name)}</h1>
    <p class="case-summary">${esc(p.summary)}</p>
    ${badges(p)}
    ${tags(p.stack, `${p.name} stack`)}
    ${linkItems ? `<ul class="case-links">${linkItems}</ul>` : ''}
  </header>
  ${p.notice ? `<aside class="notice" aria-label="About this case study"><p>${esc(p.notice)}</p></aside>` : ''}
  <div class="case-body">
    ${caseSection('context', 'Context and problem', paras(p.context))}
    ${caseSection('role', 'My role', p.role.length > 1 ? `<p>${esc(p.role[0])}</p>${list(p.role.slice(1))}` : paras(p.role))}
    ${caseSection('architecture', 'Architecture', diagram)}
    ${caseSection('decisions', 'Key engineering decisions', decisions + (excerpt ? '\n      ' + excerpt : ''))}
    ${caseSection('screens', 'Screenshots', p.shots.map(picture).join('\n      '))}
    ${caseSection('challenges', 'Challenges', list(p.challenges))}
    ${caseSection('testing', 'Testing and quality', list(p.testing))}
    ${caseSection('scope', 'Implemented vs planned', scope)}
    ${caseSection('next', 'What I’d do next', list(p.next))}
    ${caseSection('links', 'Links', linkItems ? `<ul class="bullets">${linkItems}</ul>` : '')}
  </div>
  <nav class="case-nav" aria-label="Other projects">
    <h2 class="case-nav-title">Other projects</h2>
    <ul>${others.map((o) => `<li><a href="/projects/${o.slug}/">${esc(o.name)}</a></li>`).join('')}</ul>
  </nav>
</article>`;

  return layout({
    path: `/projects/${p.slug}/`,
    title: `${p.name}: ${p.featured ? 'case study' : 'project write-up'} · ${site.name}`,
    description: p.metaDescription,
    body,
    ogType: 'article',
  });
}

// ---------------------------------------------------------------- pages
const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.title,
  url: site.origin + '/',
  email: 'mailto:' + site.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Egerton University' },
  sameAs: [site.github, site.linkedin],
};

const home = layout({
  path: '/',
  title: `${site.name} · ${site.title}`,
  description:
    'Stacy Gathigia Macharia, full-stack software developer in Nairobi. Backend systems in Python and Django, M-Pesa payment integrations, identity verification and a RAG system for security documentation.',
  jsonld: personLd,
  body: [hero(), experienceSection(), projectsSection(), skillsSection(), educationSection(), contactSection()].join('\n'),
});

const notFound = layout({
  path: '/404.html',
  title: `Page not found · ${site.name}`,
  description: 'This page does not exist. Go back to the portfolio of Stacy Gathigia Macharia.',
  body: `<section class="section not-found">
  <div class="container">
    <h1>Page not found</h1>
    <p class="lead">There is nothing at this address. It may have moved when the site was rebuilt.</p>
    <ul class="bullets">
      <li><a href="/">Home</a></li>
      ${projects.map((p) => `<li><a href="/projects/${p.slug}/">${esc(p.name)}</a></li>`).join('\n      ')}
    </ul>
  </div>
</section>`,
});

const write = (rel, content) => {
  const full = join(root, rel);
  mkdirSync(join(full, '..'), { recursive: true });
  writeFileSync(full, content);
  console.log('wrote', rel, content.length, 'bytes');
};

write('index.html', home);
write('404.html', notFound.replace('<link rel="canonical" href="' + site.origin + '/404.html">\n', '<meta name="robots" content="noindex">\n'));
for (const p of projects) write(`projects/${p.slug}/index.html`, projectPage(p));

const today = new Date().toISOString().slice(0, 10);
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', ...projects.map((p) => `/projects/${p.slug}/`)].map((u) => `  <url><loc>${site.origin}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`,
);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.origin}/sitemap.xml\n`);
if (!cvExists) console.warn('WARNING: CV file not found at', site.cv?.path, '- CV links were omitted.');
