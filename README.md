# Stacy Gathigia Macharia: portfolio

Source for **https://portfolio-eight-gamma-xfr0320nn3.vercel.app**: a static site in plain HTML and CSS (the "Oxblood Interface" design in `design/portfolio-design-reference.html`), generated from typed content modules. One small deferred script adds the sticky-header scroll highlighting, the progress line and the mobile menu; the page works fully without it.

## How it's organised

```
content/            all copy and facts: site.mjs (identity + home-page copy, section order), experience.mjs, projects.mjs, education.mjs
design/             the approved visual reference (not deployed)
diagrams/*.mmd      Mermaid sources for the architecture diagrams
tools/components.mjs  render functions: Header, SectionLabel, Button, Chips, ExperienceCard, ProjectCard, DomainCard, ServiceRow, ChannelCard, Marquee, OrbitGraphic, Footer, CaseStudyPage
tools/build.mjs     zero-dependency generator → index.html, projects/<slug>/index.html, 404.html, sitemap.xml, robots.txt
tools/og/           sources for the OG image and touch icon (rendered once with headless Chromium)
tools/check.mjs     zero-dependency checks (headings, links, anchors, alt text, placeholders, JSON-LD)
tools/render-diagrams.mjs   pre-renders diagrams/*.mmd → assets/diagrams/*.svg with headless Chromium
tools/qa-browser.mjs        browser QA over DevTools: console, axe-core, keyboard, mobile menu, scroll-spy, reduced motion, screenshots of the build and the reference
assets/             CSS, site.js, self-hosted Michroma / Space Grotesk / JetBrains Mono (OFL), diagrams, images, OG image
```

The generated HTML is **committed**. Vercel serves the repo root as a zero-config static site, so there's no build step on Vercel.

## Editing content

1. Change the relevant file in `content/`. Every field is typed with JSDoc. Use `null` for anything unknown, and the page leaves it out.
2. Run `node tools/build.mjs`, then `node tools/check.mjs`.
3. Commit the content change together with the regenerated HTML.

To add a project, add an object (with a `card`) to `content/projects.mjs` and its slug to `cardOrder`. Its card and its `/projects/<slug>/` page are generated automatically. Section numbers (01–08), the nav and the blueprint-grid backgrounds all follow the `sections` array in `content/site.mjs`.

## Diagrams

```sh
mkdir -p tools/.vendor
curl -o tools/.vendor/mermaid.min.js https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js
node tools/render-diagrams.mjs        # needs chromium on PATH (or CHROME_BIN)
```

Mermaid is used only at build time. No diagram library ships to the browser.

## QA

```sh
python3 -m http.server 8765 --bind 127.0.0.1 &      # from the repo root
curl -o tools/.vendor/axe.min.js https://cdn.jsdelivr.net/npm/axe-core@4/axe.min.js
node tools/qa-browser.mjs                            # writes qa/browser-report.json and qa/screenshots/
```

See `QA_REPORT.md` for the latest results and `DEPLOY.md` for deployment.
