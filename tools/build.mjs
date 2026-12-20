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
