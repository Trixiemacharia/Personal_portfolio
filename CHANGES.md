# CHANGES: the "Oxblood Interface" rebuild

Branch `redesign/oxblood`, built on the v2 tooling (static generator, content files, checker, browser QA). This file lists what changed, and every place the build differs from the approved reference (`design/portfolio-design-reference.html`) and why.

## What was rebuilt

- **Home page**, matching the reference section by section: sticky header with scroll progress and scroll-spy, hero with the orbit graphic, then 01 About, 02 Experience, 03 Projects, 04 Engineering domains, 05 Stack marquees, 06 Education, 07 Services, 08 Contact, the marquee banner and the footer.
- **Case-study pages** (FinGuard, Sentinel, RAG, PayKit, FaceGuard, Meridian) and the **404 page**, in the same design system.
- **Social card and icons:** a new 1200×630 OG image, a crosshair favicon (SVG and ICO) and an Apple touch icon.
- **SEO:** JSON-LD `Person` with `sameAs`, canonical URLs, `sitemap.xml` and `robots.txt`. The 404 page is `noindex`.

## Design system

- **Palette:** near-black oxblood background `#0A0204`, panels `#13050A` and `#1E0810`, lines `#3A1019`, rose `#FF8A9B` accent, text `#F8E6E9`, muted `#C29AA2`.
- **Fonts:** Michroma (display), Space Grotesk (body) and JetBrains Mono (labels), all self-hosted WOFF2 under the OFL (`assets/fonts/OFL.txt`). No Google Fonts request.
- **No framework and no npm dependency** on the site. One small deferred script (`assets/js/site.js`) adds the progress line, scroll-spy, mobile menu and anchor fix. The page is complete without it.

## Deviations from the reference

| Reference | Build | Why |
|---|---|---|
| Ruby `#C81E3A` used for small text | `#E23C58` for text; ruby kept for borders and icons | Ruby text was 3.4–3.6:1, below WCAG AA (4.5:1). The lighter tint is 4.91:1 on the background and 4.58:1 on panels. |
| A header setting that breaks `position: sticky` | Replaced | The header has to stay at the top while scrolling |
| Mobile layout switches at 768px | The compact header and menu switch below **960px** | Between 768 and 960px the full nav wrapped onto three lines |
| No mobile menu | A real `<button aria-expanded>`; Escape closes it and returns focus; a link click closes it | Accessible navigation on phones |
| 20px side margins on phones | 16px below 420px | More line length on small phones |
| Copy that the repos don't support | Corrections A–G (AUDIT.md §6) | Never claim what isn't built |
| FinGuard "VIEW PROJECT" | GITHUB and CASE STUDY | There's no live demo |
| No buttons on the RAG card | GITHUB and CASE STUDY | The repo is public |
| FinGuard picture slot (placeholder) | FinGuard's overview screenshot | Real screenshots arrived (2026-12-20) |
| Five project cards | Six: **Meridian** added as a wide card with a screenshot | New project, added 2026-12-20 |
| Experience: DeepTrack first | Newest first: AI Salon, DeepTrack, Ampitech | Reverse date order (approved) |
| The reference's own email and placeholder links | Real email, GitHub, LinkedIn and the redacted CV | Real contact details |

## Performance

The first Lighthouse runs scored 72–91 on mobile performance. Profiling showed the browser laying out the whole page, off-screen parts included, about three times on load: around 800ms of layout under 4× CPU throttling. Fixes:

- `content-visibility: auto` on the sections, banner and footer, so off-screen parts are laid out only when they come near the viewport.
- The status-dot pulse animates a separate ring with `transform` and `opacity`, so it never re-lays out the page. The orbit rings spin on their own layer.
- `@media (scripting: enabled)` replaces a JavaScript-added class, avoiding a full restyle when the script loads.
- JetBrains Mono is preloaded with the other two fonts.

Layout work on load fell to about 75ms. Current scores are in QA_REPORT.md §5.

**Side effect, fixed:** `content-visibility` makes the browser estimate the height of sections it hasn't rendered, so `#anchor` links landed in the wrong place. `site.js` now renders the sections for real before any anchor scroll. It does this when the page is opened with a `#fragment` and when a same-page link is clicked, so a normal first load keeps the speed benefit. A doubled scroll offset was also removed; sections now land 10px below the header.

## Screenshots

- Ten screenshots (FinGuard and Meridian, five each) were cropped to the app area. Your browser tab bar, tab sidebar and taskbar were removed; one sidebar showed two inbox titles with your email names.
- They were converted to 800px and 1200px wide AVIF and WebP, from about 6 to 52 KB each, and served with `<picture>`, explicit width and height (no layout shift) and lazy loading.
- The original PNGs are excluded from git and from the deployment.

## Content changes this round

- Ampitech dates May 2025 – Aug 2025; BSc 2026; SOC programme in progress; DeepTrack shown as "Deeptrack Inc".
- Meridian card and case study, sourced from its public repo (CLAIMS.md).

## Tooling

- `tools/qa-browser.mjs`:
  - covers all 8 routes
  - captures full-page screenshots with off-screen sections and lazy images forced to render
  - checks anchor landings and nav-link clicks
- A hang in the anchor test was fixed (a same-page navigation never fires a load event).
- `tools/check.mjs` passes with 8 pages.
