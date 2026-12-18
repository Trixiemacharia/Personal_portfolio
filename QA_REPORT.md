# QA_REPORT

Run on 2026-12-18 (UTC) on branch `redesign/v2`, on a local Kali Linux machine. Tools: Node v22.23.2, Chromium 150.0.7871.181, Lighthouse 12.8.2 (installed in a scratch directory, not added to the project), and axe-core 4.14.1.

The site was served with `python3 -m http.server 8765 --bind 127.0.0.1` from the repo root. That server has no compression or HTTP/2, so Vercel should do at least as well.

## 1. Install, build, lint, tests

There's nothing to install: the site has **no dependencies** (see CHANGES.md, "Deviations"). `npm install` of `html-validate` and `@mermaid-js/mermaid-cli` failed three times with `ECONNRESET` against registry.npmjs.org, so the zero-dependency path was used instead.

```
$ node tools/build.mjs
wrote index.html 26963 bytes
wrote 404.html 3509 bytes
wrote projects/finguard/index.html 13037 bytes
wrote projects/sentinel/index.html 5785 bytes
wrote projects/tracerag/index.html 10975 bytes
wrote projects/paykit/index.html 10412 bytes
wrote projects/faceguard/index.html 7655 bytes
wrote sitemap.xml 835 bytes
wrote robots.txt 97 bytes
exit 0
```

Running the build again leaves `git status` clean, so the build is deterministic.

```
$ node tools/check.mjs          # the "lint" step
Checked 7 pages and 11 deployable text files.
All checks passed.
exit 0
```

**Is the checker trustworthy?** I injected four faults into `404.html`: `href="#"`, a link to `/projects/nope/`, and an `h3` directly after the `h1`. The checker caught all of them:

```
ERROR 404.html: heading level jumps from h1 to h3
ERROR 404.html: empty or # href: <a href="#">
ERROR 404.html: broken internal link: /projects/nope/
ERROR 404.html: placeholder "href="#"" on line 52
4 error(s)
exit=1
```

The file was then regenerated.

**Unit tests:** the site has no application code, so there's no test suite.

## 2. Production preview

- **Local:** the static server above serves the exact files Vercel will serve. Every route returned HTTP 200 (section 5).
- **Vercel build: not verified locally.** The Vercel CLI isn't installed (`command -v vercel` → not found), and nothing was deployed (brief §0.5). See DEPLOY.md for the preview steps.

## 3. Links

All results are in LINKS.md:

- Every GitHub link returns 200.
- LinkedIn returns 999 (it blocks bots), so it's **not verified**.
- The production canonical URLs for `/projects/*` return 404 until the redesign is deployed.

Internal routes and anchors are all resolved by `tools/check.mjs`.

**Deep link on refresh** (`tools/qa-browser.mjs`, real Chromium):

```
deep link: {"url":"/projects/tracerag/","firstLoad":200,"afterRefresh":200}
```

The routes are directory indexes (`projects/<slug>/index.html`), which Vercel serves natively with no rewrites.

## 4. Responsiveness

`node tools/qa-browser.mjs` drives Chromium over the DevTools protocol and saves full-page screenshots to `qa/screenshots/`:

| File | Width × height |
|---|---|
| home-360.jpg | 360 × 11350 |
| home-768.jpg | 768 × 7264 |
| home-1280.jpg | 1280 × 5980 |
| home-1440.jpg | 1440 × 5980 |
| finguard-360.jpg | 360 × 7002 |
| finguard-768.jpg | 768 × 4729 |
| finguard-1280.jpg | 1280 × 4454 |
| finguard-1440.jpg | 1440 × 4454 |

**Horizontal overflow at 360px** (`document.documentElement.scrollWidth - innerWidth`) is `0` on all seven routes. Wide diagrams and code blocks scroll inside their own keyboard-focusable regions.

During development I reviewed screenshots by eye at 360, 768 and 1280, and fixed three problems:
- The mobile header wrapped to three lines.
- The FinGuard diagram was unreadable at 768px.
- The skills cards had uneven gaps.

## 5. Accessibility

**axe-core 4.14.1** with the WCAG 2.0/2.1/2.2 A and AA rules plus best-practice rules, final run:

```
/ status 200 console 0 failed 0 axe violations 0 overflow@360 0
/projects/finguard/ status 200 console 0 failed 0 axe violations 0 overflow@360 0
/projects/sentinel/ status 200 console 0 failed 0 axe violations 0 overflow@360 0
/projects/tracerag/ status 200 console 0 failed 0 axe violations 0 overflow@360 0
/projects/paykit/ status 200 console 0 failed 0 axe violations 0 overflow@360 0
/projects/faceguard/ status 200 console 0 failed 0 axe violations 0 overflow@360 0
/404.html status 200 console 0 failed 0 axe violations 0 overflow@360 0
```

- The first run found **1 violation**: `color-contrast` on `.btn-secondary > .muted-inline` (the "(PDF)" label was at 85% opacity). Fixed in commit `cd272a1`.
- axe reports `color-contrast` as **incomplete** (it can't decide) on pages with navy panels, because it can't compute the background behind those elements. I checked every colour pair by hand (WCAG relative-luminance formula):

| Pair | Ratio |
|---|---|
| Code text `#e6ecf5` on navy `#12233f` | 13.22:1 |
| Muted `#a9b6cb` on navy | 7.65:1 |
| Links `#b9d3ff` on navy | 10.33:1 |
| White on navy | 15.70:1 |
| Body `#25282d` on `#fafaf7` | 14.14:1 |
| Muted `#4f5661` on `#fafaf7` / white | 7.08:1 / 7.40:1 |
| Accent `#1f5fbf` on `#fafaf7` / white | 5.83:1 / 6.09:1 |
| White on accent (primary button) | 6.09:1 |
| Tag text on `#eef0f3` | 12.95:1 |
| UI border `#8a8f98` on `#fafaf7` (non-text) | 3.11:1 |

All of these meet AA: 4.5:1 for text and 3:1 for UI.

**Keyboard walk-through on `/` at 1280px.** I sent 24 real `Tab` key events through `Input.dispatchKeyEvent`, and every stop had a visible outline:

```
Skip to content → Stacy Gathigia Macharia (home) → Experience → Projects → Skills → Contact → CV
→ View projects → Download CV (PDF) → GitHub → LinkedIn → Email → [FinGuard code sample, scrollable]
→ Read the case study → How I worked on Sentinel → FinGuard → Read the case study: FinGuard
→ Source on GitHub: FinGuard → Sentinel → Read the case study: Sentinel → TraceRAG → …
keyboard visible focus on all stops: true | skip link -> main
```

Tab then Enter on the skip link moves focus to `<main id="main">`.

**Reduced motion** (emulated `prefers-reduced-motion: reduce`):

```
reduced motion: {"matches":true,"scrollBehavior":"auto","arrowTransition":"0s"}
```

## 6. Lighthouse (mobile)

These are three runs per route with Lighthouse's default mobile settings: simulated throttling with 4× CPU slowdown. The raw table is in `qa/lighthouse-mobile.txt`.

| Route | Performance (median, runs) | Accessibility | Best Practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| `/` | **100** (100, 100, 98) | 100 | 100 | 100 | 1.5 s | 0 |
| `/projects/finguard/` | **100** (100, 92, 100) | 100 | 100 | 100 | 1.5–1.6 s | 0 |
| `/projects/sentinel/` | **98** (100, 98, 86) | 100 | 100 | 100 | 1.4–1.5 s | 0 |
| `/projects/tracerag/` | **100** (100, 100, 99) | 100 | 100 | 100 | 1.5–1.6 s | 0 |
| `/projects/paykit/` | **100** (100, 91, 100) | 100 | 100 | 100 | 1.4–1.5 s | 0 |
| `/projects/faceguard/` | **100** (100, 100, 100) | 100 | 100 | 100 | 1.4 s | 0 |
| `/404.html` | **100** (100, 96, 100) | 100 | 100 | **63** | 1.4 s | 0 |

Targets: Performance ≥ 90 and the other categories ≥ 95. **Every content route meets them on the median run.**

- **The 404 page scores 63 on SEO on purpose.** It carries `<meta name="robots" content="noindex">` so it never appears in search results, and Lighthouse penalises `noindex`.
- **Run-to-run variance comes from this machine.** The single runs below 90 (86 on Sentinel, plus a home-page run of 83 during development) coincide with a low Lighthouse `benchmarkIndex` (545–661, against about 1300 for the other runs), because the machine was busy (load average 4.9 on 4 cores). The site ships **no JavaScript**, so total blocking time here is style and layout work under simulated 4× throttling.

## 7. Console

Every route logged **0 console messages and 0 exceptions**, and had **0 failed or ≥400 network requests** (section 5 output: `console 0 failed 0`).

## 8. Placeholder scan

```
$ grep -rniE 'lorem|TODO|FIXME|example\.com|href="#"|\[FILL|undefined' \
    index.html 404.html projects sitemap.xml robots.txt assets/css favicon.svg
grep exit code: 1 (1 = no matches)
```

`tools/check.mjs` runs the same scan on every build, extended with `[CONFIRM` and `>null<`.

**CV:**

```
$ ls -la Stacy-Gathigia-Macharia-CV.pdf → 152756 bytes   (under 1 MB)
$ pdftotext -layout Stacy-Gathigia-Macharia-CV.pdf - | grep -nE '254|790|REFERENCES|Momanyi|Mutemi|Mwende|theaisalon'
grep exit: 1          (no matches)
```

No phone number and no references remain in the text layer. I also checked the rendered pages by eye.

## 9. Claim audit

Every factual claim is mapped to a source in **CLAIMS.md**: a CV section, a brief section, the old site, or a repo path with a commit hash and the command behind any number. Claims with no source were removed, and are listed at the end of CLAIMS.md.

## Not verified

- **Vercel build and preview.** The Vercel CLI isn't available, and deploying wasn't allowed. Steps are in DEPLOY.md.
- **LinkedIn URL.** It returns HTTP 999 to automated requests. Open it once in a browser.
- **Production canonical URLs for `/projects/*`.** These return 404 until deployed. Re-check after promotion.
- **`html-validate` (W3C-style markup validation).** It couldn't be installed (npm `ECONNRESET`). `tools/check.mjs` covers structural rules but isn't a full HTML validator. A quick manual alternative is https://validator.w3.org/nu/ on the preview URL.
- **Real-device testing** on iOS Safari and Android Chrome. Only Chromium was used.
- **Screen-reader testing** with NVDA, VoiceOver or TalkBack. Only automated checks and the keyboard walk-through were done.
- **Firefox and Safari rendering.** The CSS avoids experimental features, but this wasn't checked.
- **Test counts in the case studies** come from `grep` over `def test_`, not from `pytest --collect-only`. The repos' dependencies (TensorFlow, mysqlclient, etc.) weren't installed. Parametrised tests would make the collected counts higher.
- **The OG card on social platforms.** The image exists (1200×630), but it's served from the production domain, so it shows only after deployment.
