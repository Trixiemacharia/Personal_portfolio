// Static site generator. Zero dependencies: node:fs + template literals.
// Reads content/*.mjs, renders with tools/components.mjs, and writes the deployable site into the repo root.
// The output is committed, so Vercel serves it as a zero-config static site (no build step there).
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { site, hero, about, experienceIntro, projectsIntro, expertise, stack, educationIntro, services, contact, banner, footer } from '../content/site.mjs';
import { education } from '../content/education.mjs';
import { experience } from '../content/experience.mjs';
import { projects, cardOrder } from '../content/projects.mjs';
import { root, layout, Hero, About, Experience, Projects, Expertise, Stack, Education, Services, Contact, Banner, Footer, CaseStudyPage, NotFoundBody } from './components.mjs';

const write = (rel, content) => {
  const full = join(root, rel);
  mkdirSync(join(full, '..'), { recursive: true });
  writeFileSync(full, content);
  console.log('wrote', rel, content.length, 'bytes');
};

// JSON-LD Person (schema.org). Facts from content/site.mjs and content/education.mjs.
const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  alternateName: site.shortName,
  jobTitle: site.title,
  url: site.origin + '/',
  email: 'mailto:' + site.email,
  image: site.origin + '/assets/og-image.png',
  address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Egerton University' },
  knowsAbout: ['Backend engineering', 'Django', 'REST APIs', 'M-Pesa Daraja', 'Identity verification', 'Retrieval-augmented generation'],
  sameAs: [site.github, site.linkedin],
};

const cards = cardOrder.map((slug) => projects.find((p) => p.slug === slug));

const homeSections = [
  Hero(hero),
  About(about),
  Experience(experienceIntro, experience),
  Projects(projectsIntro, cards),
  Expertise(expertise),
  Stack(stack),
  Education(educationIntro, education),
  Services(services),
  Contact(contact),
];

write(
  'index.html',
  layout({
    path: '/',
    title: site.seo.title,
    description: site.seo.description,
    home: true,
    jsonld: personLd,
    body: homeSections.join('\n'),
    footer: Banner(banner) + '\n' + Footer(footer, { home: true }),
  }),
);

const pageFooter = Footer(footer, { home: false });
for (const p of projects) {
  write(
    `projects/${p.slug}/index.html`,
    layout({
      path: `/projects/${p.slug}/`,
      title: `${p.name}: case study · ${site.shortName}`,
      description: p.metaDescription,
      body: CaseStudyPage(p, cards),
      footer: pageFooter,
      ogType: 'article',
    }),
  );
}

write(
  '404.html',
  layout({
    path: '/404.html',
    title: `Page not found · ${site.shortName}`,
    description: 'This page does not exist. Go back to the portfolio of Stacy Gathigia Macharia.',
    body: NotFoundBody(cards),
    footer: pageFooter,
    noindex: true,
  }),
);

const today = new Date().toISOString().slice(0, 10);
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', ...cards.map((p) => `/projects/${p.slug}/`)].map((u) => `  <url><loc>${site.origin}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`,
);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.origin}/sitemap.xml\n`);
