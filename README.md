# Stacy Gathigia Macharia: portfolio

Source for **https://portfolio-eight-gamma-xfr0320nn3.vercel.app**: a static site in plain HTML and CSS, with no JavaScript, generated from a typed content module.

## How it's organised

```
content/            all copy and facts: site.mjs, experience.mjs, projects.mjs, skills.mjs, education.mjs
diagrams/*.mmd      Mermaid sources for the architecture diagrams
tools/build.mjs     zero-dependency generator → index.html, projects/<slug>/index.html, 404.html, sitemap.xml, robots.txt
tools/check.mjs     zero-dependency checks (headings, links, anchors, alt text, placeholders, JSON-LD)
tools/render-diagrams.mjs   pre-renders diagrams/*.mmd → assets/diagrams/*.svg with headless Chromium
tools/qa-browser.mjs        browser QA over DevTools: console, axe-core, keyboard, reduced motion, screenshots
assets/             CSS, self-hosted IBM Plex fonts, diagrams, images, OG image
```

The generated HTML is **committed**. Vercel serves the repo root as a zero-config static site, so there's no build step on Vercel.

## Editing content

1. Change the relevant file in `content/`. Every field is typed with JSDoc. Use `null` for anything unknown, and the page leaves it out.
2. Run `node tools/build.mjs`, then `node tools/check.mjs`.
3. Commit the content change together with the regenerated HTML.

To add a project, add an object to `content/projects.mjs`. Its card and its `/projects/<slug>/` page are generated automatically.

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
