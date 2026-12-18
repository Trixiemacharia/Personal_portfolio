# CHANGES: portfolio redesign v2

Branch `redesign/v2`. This file covers what changed and why, grouped by the brief's goals.

## Positioning and content

| Before | After | Why |
|---|---|---|
| Headline "…builds backend systems and is learning to break them, safely"; title "Software Engineer & SOC Analyst in Training" | "Full-Stack Software Developer" with "Backend engineering · AI integration · Secure systems" and a two-sentence concrete intro | Brief §1: read as an engineer who is available, not as a student. The title comes from the CV. |
| "Open to any roles" / "Junior / internship / remote / On-site" | One availability sentence (Brief §2.1) in the hero and in contact | Clear, and no longer the headline |
| Third-person "About" with a nickname | No About section; first-person intro in the hero | Brief §4 and §5 |
| Projects: PayKit, FaceGuard, Moonlight Café, FitTrack | **Case studies:** FinGuard, Sentinel, TraceRAG. **Write-ups:** PayKit, FaceGuard | Brief §4.3. Moonlight and FitTrack aren't in the CV or brief, and are still reachable through "All repositories". |
| Experience showed only DeepTrack ("July–Sep", no year) and an undated attachment | AI Salon (freelance), DeepTrack (Jul–Sep 2026), Ampitech, each with 4–5 verb-first bullets from the CV | CV |
| Security labs section (7 labs) | The SOC programme under Education, linking the three public lab repos | Brief §4 IA. The repos carry the detail. |
| Skills: six untagged columns, some without evidence | Eight groups, each skill tagged Professional / Project / Familiar | Brief §2.5. Unsupported items removed (see CLAIMS.md). |
| Animated counters "4 / 7 / 15" | Removed | Unsourced numbers (one was wrong: the GitHub API returns 23 public repos) |
| Placeholder email, `href="#"` LinkedIn with `alert()`, visible "placeholders" note, no CV | Real email, LinkedIn and GitHub from the CV, and a downloadable CV | Brief §0.2 and §1 success criteria |

## Confidentiality and privacy

- **Sentinel** now opens with a notice that it is professional, collaborative work at DeepTrack, and describes only my contributions at responsibility level. The old site named the previous vendor stack, an internal document and individual schema tables. All of that is removed (Brief §0.3). The audit was also edited so it doesn't repeat those details.
- **Screenshots** are cropped to the app UI. The old ones showed browser tabs (inbox names, other people's names) and, in the PayKit dashboard, your phone number. The phone-number table is cropped out entirely.
- **CV:** the public copy has the phone number and the references section (third parties' personal emails) removed with a true text redaction (PyMuPDF), verified with `pdftotext`. The brief says the phone number stays off the public site.
- **`.vercelignore`** keeps `AUDIT.md` and the other internal docs, sources and tooling off the public domain.

## Engineering evidence instead of decoration

- Each case study follows the brief's template and leaves out any heading without real content:
  1. Context and problem
  2. Role
  3. Architecture
  4. Decisions with trade-offs
  5. Code excerpt
  6. Testing
  7. **Implemented vs planned**, with icons *and* text labels and a separate "In progress" column for TraceRAG
  8. Links
- **Architecture diagrams** (FinGuard, TraceRAG, PayKit) are written in Mermaid and **pre-rendered to SVG at build time** with headless Chromium. No Mermaid code ships to the browser. Sentinel has no diagram, because drawing one would mean inventing architecture I can't verify.
- The hero shows a real FinGuard API request (idempotent transfer) instead of a particle animation.
- Test counts come from commands quoted in CLAIMS.md.

## Design system

- **Palette:** off-white `#FAFAF7` page, navy `#12233F` headings and surfaces, charcoal `#25282D` text, and one blue accent `#1F5FBF` for links, focus and the primary CTA. Every pairing meets WCAG AA (the ratios are commented in `assets/css/site.css`, and axe and Lighthouse confirm them).
- **Type:** IBM Plex Sans (one variable WOFF2) for everything, and IBM Plex Mono only for tags and code. Both are self-hosted with `font-display: swap`, on a defined type scale, with prose capped at 68ch.
- **Layout:** an 8px spacing grid, a single container width, and one repeated primitive (the bordered "record" panel) for experience, projects and education.
- **Motion:** a single 180 ms transform on link arrows, switched off under `prefers-reduced-motion`.
- **Removed:**
  - glassmorphism and backdrop blur
  - radial gradients and the dot grid
  - the canvas particle network
  - animated counters
  - the mouse-follow glow
  - the filter bar
  - Space Grotesk and the Google Fonts CDN
  - the lightbox
  - all JavaScript

## Technical

- **A static generator with no dependencies** (`tools/build.mjs`) renders everything from `content/*.mjs`. Before, content was built in the browser by `script.js`, so it was empty without JS and invisible to crawlers that don't run JS.
- **Routes:** `/projects/<slug>/` is a directory index, so deep links work on refresh with no rewrites. There's also a styled `404.html`.
- **SEO:** each route has a unique title and description, plus canonical, Open Graph and Twitter tags. There's a 1200×630 OG image, a favicon set (SVG, ICO, apple-touch), `sitemap.xml`, `robots.txt`, and JSON-LD `Person` with `sameAs` set to GitHub and LinkedIn.
- **Accessibility:** a skip link, one `h1` per page, ordered headings, a visible `:focus-visible` outline, alt text, labelled badge lists, "(opens in a new tab)" text on external links, and keyboard-focusable scroll regions for code and diagrams.
- **Images:** WebP and AVIF at 800 and 1200 widths with explicit dimensions and lazy loading.
- **Vercel settings are unchanged.** Tooling lives in `tools/`, so the root has no `package.json`, which would otherwise make Vercel start running a build.
- `.dockerignore` was updated so the nginx image serves only the site.

## Deviations from the brief

| Brief | What I did | Why |
|---|---|---|
| §7 "CV: a PDF in `public/`" | CV at the repo root: `/Stacy-Gathigia-Macharia-CV.pdf` | In a zero-config static Vercel project, a `public/` folder **becomes the output directory**, which would change production settings (§0.5). |
| §7 content in `src/content/*.ts` or JSON | `content/*.mjs` with JSDoc types and `// @ts-check` | There's no TypeScript toolchain in a dependency-free static site. Editors still type-check these files. |
| §8.1 `build` and `lint` commands | `node tools/build.mjs`, and `node tools/check.mjs` as the linter | `npm install` failed repeatedly here (ECONNRESET), so `html-validate` couldn't be installed. `check.mjs` covers the structural rules and is tested against injected faults (QA_REPORT.md). |
| §8.4 Playwright | Chromium over the DevTools Protocol (`tools/qa-browser.mjs`) | Same result (full-page screenshots at 360/768/1280/1440) with no dependencies |
| §4.2 "employment type" for every role | Shown only where the CV gives it | DeepTrack's type isn't in the CV (CONTENT_TODO) |
| Case study "alternative I considered" | The trade-off documented in your repos | Your repos don't record the rejected alternatives, so I didn't invent them (CONTENT_TODO §3) |
