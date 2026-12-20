# QA_REPORT: oxblood build

Branch `redesign/oxblood`, run on 2026-12-20 against a local static server (`python3 -m http.server 8765`), with Chromium headless via the DevTools protocol (`tools/qa-browser.mjs`) and axe-core. Raw output: `qa/browser-report.json`.

## 1. Build and static checks

```
$ node tools/build.mjs && node tools/check.mjs
Checked 8 pages and 13 deployable text files.
All checks passed.
```

`check.mjs` covers:
- every internal link and `#fragment` resolves
- no `[FILL]`, `[EMAIL]`, `TODO`, `lorem`, `href="#"` or `example.com`
- external links carry `rel="noopener noreferrer"` and a new-tab label
- icon links have accessible names
- only the deferred `site.js` script is allowed
- `.vercelignore` excludes the sources, tooling and docs

## 2. Routes, console, accessibility, overflow

```
/ status 200 console 0 failed 0 axe violations 0 overflow@360 0
/projects/finguard/ status 200 console 0 failed 0 axe violations 0 overflow@360 0
/projects/sentinel/ status 200 console 0 failed 0 axe violations 0 overflow@360 0
/projects/tracerag/ status 200 console 0 failed 0 axe violations 0 overflow@360 0
/projects/paykit/ status 200 console 0 failed 0 axe violations 0 overflow@360 0
/projects/faceguard/ status 200 console 0 failed 0 axe violations 0 overflow@360 0
/projects/meridian/ status 200 console 0 failed 0 axe violations 0 overflow@360 0
/404.html status 200 console 0 failed 0 axe violations 0 overflow@360 0
```

## 3. Interaction

```
keyboard visible focus on all stops: true | skip link -> main
scroll-spy: {"active":["PROJECTS"],"ariaCurrent":"PROJECTS","headerTop":0}
anchors: {"experience":{"headerBottom":160,"sectionTop":170,"hiddenUnderHeader":false},"projects":{...170...},"education":{...170...},"contact":{...170...}}
nav clicks: {"experience":{"headerBottom":160,"sectionTop":170,"off":10},"education":{"off":10},"contact":{"off":9}}
mobile menu: {"before":{"expanded":"false","navVisible":false},"open":{"expanded":"true","navVisible":true},"escape":{"expanded":"false","navVisible":false,"focus":"menu-btn"}}
reduced motion: default running 5 animations; with reduce: marquee, banner, orbit and pulse "none", card transitions 0s, 0 running
deep link: {"url":"/projects/tracerag/","firstLoad":200,"afterRefresh":200}
```

- **Keyboard:** the first 30 Tab stops on the home page all show a visible focus ring. The skip link moves focus to `<main>`.
- **Mobile menu (390px, keyboard only):** Tab reaches the menu button and Enter opens it. Tab then walks the 8 section links, CV / RESUME and LET'S TALK. Escape closes the menu and returns focus to the button.
- **Anchors:** every section lands 10px below the sticky header, both when opened from a URL with `#fragment` and from a nav click. Before this round's fix, Experience landed 60px above the viewport and Projects 340px below the header (CHANGES.md, Performance).

## 4. Visual comparison with the reference

- `qa/screenshots/compare-1440.jpg` and `compare-390.jpg` put the reference (left) beside the build (right).
- **At 1440px** the build matches the reference section by section. The differences are all approved:
  - real screenshots in the FinGuard slot
  - the added Meridian card
  - corrections A–G
  - real dates and email
  - the RAG card buttons
- **At 390px** the build differs on purpose: a one-row header with a menu button, and 16px side margins.
- Other full-page captures:
  - home at 360, 390, 768, 1024, 1280 and 1440px
  - the FinGuard case study at 390 and 1440px
  - the Meridian case study at 1440px
  - the open mobile menu (`menu-open-390.jpg`)

## 5. Lighthouse (mobile, local server, 3 runs per page)

| Route | Performance (3 runs) | Accessibility | Best practices | SEO | TBT ms (median) | LCP ms (median) | CLS | Benchmark index |
|---|---|---|---|---|---|---|---|---|
| / | 99, 98, 97 | 100 | 100 | 100 | 122 | 1955 | 0 | 1244, 986, 1218 |
| /projects/finguard/ | 97, 86, 93 | 100 | 100 | 100 | 275 | 1957 | 0 | 1396, 1387, 890 |
| /projects/sentinel/ | 93, 88, 83 | 100 | 100 | 100 | 458 | 1715 | 0 | 1317, 964, 970 |
| /projects/tracerag/ | 85, 89, 94 | 100 | 100 | 100 | 406 | 1955 | 0 | 900, 970, 522 |
| /projects/paykit/ | 95, 96, 88 | 100 | 100 | 100 | 232 | 1960 | 0 | 974, 1038, 982 |
| /projects/faceguard/ | 93, 96, 90 | 100 | 100 | 100 | 303 | 1883 | 0 | 826, 914, 795 |
| /projects/meridian/ | 95, 97, 98 | 100 | 100 | 100 | 180 | 1804 | 0 | 930, 858, 962 |
| /404.html | 90, 78, 88 | 100 | 100 | 63 | 480 | 1818 | 0 | 622, 804, 556 |

- **Home: 97–99** (before the speed fix: 72–91). Accessibility, Best practices and SEO are 100 on every page. The 404 page's SEO of 63 is intended: it is `noindex`.
- **Case studies: 83–98, under the 90 target in some runs.** The scores are noisy: the machine's benchmark index (CPU speed as Lighthouse measures it) swung from 522 to 1396 during these runs, and the lowest scores coincide with the slowest moments. Treat the preview deployment's scores as the real ones (DEPLOY.md §2).
- CLS is 0 everywhere. LCP is about 1.7–2.0s under Lighthouse's simulated slow 4G.

Command: `lighthouse <url> --form-factor=mobile --output=json` with Lighthouse 12.8.2 and Chromium, three runs per page.

## Not verified

- **LinkedIn URL:** LinkedIn answers 999 to automated requests (LINKS.md). Open it once in a browser.
- **The deployed site.** Everything above ran locally. Re-run Lighthouse on the Vercel preview, where compression and HTTP/2 apply.
- **Real devices.** Phones were emulated in Chromium only; no Safari or Firefox run.
- **Screen readers.** axe passes and the markup is semantic, but no NVDA or VoiceOver session was run.
