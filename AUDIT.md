# AUDIT: "Oxblood Interface" rebuild

Phase 1 of the oxblood build prompt. Branch `redesign/oxblood`, created from `redesign/v2` at `8c9d4be`. Nothing has been built yet.

The approved design is saved as [`design/portfolio-design-reference.html`](design/portfolio-design-reference.html). It's kept off the public site and out of the placeholder checks, because it still contains `[EMAIL]`, `href="#"` and similar placeholders.

**Your answers so far (2026-12-19):**
1. Redesign everything: home, case studies, 404, OG image and favicon. Keep the v2 content model, tooling and redacted CV underneath.
2. AI Salon title: "Freelance Full-Stack Developer & Technical Support".
3. Real numbers are allowed where they're sourced, not only 91, 18 and 3.
4. The CV stays at the site root.

---

## 1. Framework, styling, routing, dependencies

| Item | Current state (`redesign/v2`) |
|---|---|
| Framework | None. A static generator with no dependencies, `tools/build.mjs` (Node 22, about 21 KB), renders `content/*.mjs` into committed HTML. |
| Content | `content/site.mjs`, `experience.mjs`, `projects.mjs`, `education.mjs` and `skills.mjs`, typed with JSDoc and `// @ts-check`. |
| Styling | One hand-written stylesheet, `assets/css/site.css` (18 KB). Light theme with IBM Plex. |
| JavaScript | None shipped. |
| Routing | `/`, `/projects/<slug>/` (directory indexes, so a refresh works with no rewrites) and `404.html`. |
| Dependencies | None at runtime or build time. Mermaid and axe-core are curl'd into the gitignored `tools/.vendor/` for build-time diagrams and QA. Lighthouse runs from a scratch folder. |
| Checks | `tools/check.mjs` (structure, links, alt text, placeholders, JSON-LD) and `tools/qa-browser.mjs` (Chromium over the DevTools protocol: axe, console, overflow, keyboard, reduced motion, screenshots). |

**Decision: keep this setup.** The prompt names `next/font`, `@fontsource`, `src/content/site.ts` and Playwright. All of those need npm, which failed here with `ECONNRESET` last round, and none is needed to match the reference:
- **Fonts:** I'll download the woff2 files once with curl from the fontsource CDN (I checked: all three return 200) and serve them from the site. These are font files, not packages.
- **Components:** these become render functions in the generator, not a framework.
- **Screenshots:** the existing DevTools-protocol tool takes them.

**One new thing: a small script.** `assets/js/site.js`, about 2 KB of plain JavaScript, handles the sticky-header scroll highlighting, the progress line and the mobile menu. The page works fully without it.

## 2. Vercel configuration

- **Zero-config static:** no `vercel.json`, no root `package.json`, no build command. The repo root is the output directory.
- **`.vercelignore`** excludes `content/`, `diagrams/`, `tools/`, `qa/`, `*.md` and `Dockerfile`. I'll add `design/`.
- **No `public/` folder.** Creating one would silently become the output directory, which is why the CV stays at the root (your answer 4).
- **Production:** `https://portfolio-eight-gamma-xfr0320nn3.vercel.app`, still serving the old site from `main`. I can't see the dashboard settings; DEPLOY.md lists what to check.

## 3. Content inventory of the current site (v2)

| Area | Content today | In the oxblood build |
|---|---|---|
| Hero | Name, title, intro, FinGuard request sample, CTAs | The reference hero, with the orbit graphic |
| Experience | AI Salon, DeepTrack, Ampitech | 02, as chamfered cards |
| Projects | FinGuard, Sentinel, TraceRAG (case studies); PayKit, FaceGuard (write-ups) | 03, the reference card layout, linking to the case studies |
| Skills | Eight groups with levels | Replaced by 04 domains and 05 stack, from the reference |
| Education | BSc, fellowship, SOC programme with three lab repos | 06 |
| Contact | Email, GitHub, LinkedIn, CV | 08, plus banner and footer |
| Not in v2 | | 01 About and 07 Services (copy from the reference) |
| Case-study pages | Five pages | Kept, restyled in oxblood, with their sourced numbers (your answer 3) |
| Images | PayKit and FaceGuard screenshots, three Mermaid diagrams | Kept; diagrams re-rendered in oxblood colours |

## 4. External links and HTTP status

Checked 2026-12-19 with curl (`-L`, browser user agent) against the current build:

| Status | URL |
|---|---|
| 200 | https://github.com/Trixiemacharia |
| 200 | https://github.com/Trixiemacharia?tab=repositories |
| 200 | https://github.com/Trixiemacharia/https-github.com-Trixiemacharia-FinGuard |
| 200 | https://github.com/Trixiemacharia/tracerag |
| 200 | https://github.com/Trixiemacharia/PayKit |
| 200 | https://github.com/Trixiemacharia/FaceGuard |
| 200 | https://github.com/Trixiemacharia/splunk-ssh-bruteforce-detection-lab |
| 200 | https://github.com/Trixiemacharia/linux-network-scan-detection |
| 200 | https://github.com/Trixiemacharia/Icmp-traffic-analysis |
| 200 | https://github.com/Trixiemacharia/Personal_portfolio |
| 200 | https://portfolio-eight-gamma-xfr0320nn3.vercel.app/ |
| 404 | `…vercel.app/projects/{finguard,sentinel,tracerag,paykit,faceguard}/`: expected until this is deployed |
| 999 | https://www.linkedin.com/in/stacy-macharia-3bb908412: LinkedIn blocks bots. **Not verified**; copied exactly from the CV. |

## 5. Section 2 facts that were `[FILL]`

| Field | Value I'll use | Source |
|---|---|---|
| Email | stacymacharia08@gmail.com | CV |
| LinkedIn | https://www.linkedin.com/in/stacy-macharia-3bb908412 | CV |
| CV PDF | `/Stacy-Gathigia-Macharia-CV.pdf` (redacted, 152,756 bytes), at the root | v2 build, your answer 4 |
| Domain | portfolio-eight-gamma-xfr0320nn3.vercel.app | Current site |
| DeepTrack | Jul 2026 – Sep 2026 | CV |
| AI Salon | Sep 2026 – Present; title "Freelance Full-Stack Developer & Technical Support" | CV, your answer 2 |
| Ampitech | **Unknown.** Date chip hidden. | CV says only "Industrial Attachment" |
| BSc, Egerton | **Year unknown.** Label "DEGREE · COMPLETED". | CV says "Completed" |
| Fellowship | 2026 (Jun – Dec 2026) | CV |
| SOC programme | **Provider and year unknown.** Label "TRAINING", with no provider. | CV gives no provider |
| FinGuard | In development; public repo; no live URL; no screenshot, so the architecture diagram fills the picture slot | Repo `da9f036`, README architecture section |
| Sentinel page | Yes: the existing responsibility-level page | v2 |
| RAG repo | Public: github.com/Trixiemacharia/tracerag | Repo `ca5bc58` |

The unknowns go into CONTENT_TODO.md.

## 6. Reference copy vs your repos: conflicts to decide

The prompt says copy is word for word, but where copy and facts disagree, **facts win**. I checked every project claim against the cloned repos. Most hold up:
- **PayKit:** `POST /api/payments/stk-push/`, `activate_subscription()`, `retry_failed_payment` with `max_retries=3`, and the tenant and admin dashboards.
- **FaceGuard:** DeepFace, cosine distance, the WebSocket guard feed, and 91 / 18 / 3.
- **FinGuard:** M-Pesa, onboarding and verification, risk screening, insights categorisation, the assistant app, Celery, Redis and Channels.

These don't hold up:

| # | Reference says | What the repo shows | My proposal |
|---|---|---|---|
| A | FinGuard chip **POSTGRESQL** | `django.db.backends.mysql`; the README says MySQL. (The CV says PostgreSQL.) | Chip **MYSQL** |
| B | RAG "✓ DONE: ingestion, cleaning, chunking, **embeddings, retrieval and reranking**" | At `ca5bc58`: ingestion, page cleaning and chunking are done. Embeddings code exists but is unchecked in `docs/CHECKLIST.md`. Retrieval and reranking aren't started. | DONE: ingestion, cleaning, chunking. NEXT: embeddings, hybrid retrieval, reranking, cited answers, faithfulness evaluation. |
| C | RAG NEXT "**Qwen 2.5 through Ollama**" | Not mentioned anywhere in the repo | Drop it, unless you confirm it's the plan |

> **Correction (2026-12-20):** C was wrong. Qwen 2.5 through Ollama *is* sourced: the v2 brief §4.3 names it as the planned generator. It stays under NEXT on the RAG card and case study, and isn't presented as built.
| D | Hero: "I've built … **document-grounded retrieval** for cybersecurity teams" | Retrieval isn't built yet | "…and I'm building document-grounded retrieval over cybersecurity documentation." |
| E | Domain 04: "…embeddings, **retrieval and reranking**" | Same as B | "…document processing and chunking, with retrieval and reranking in progress." |
| F | Domain 05: "STK Push, **C2B callbacks**" | No C2B code in PayKit (the CV claims it) | Drop "C2B callbacks", unless you built it elsewhere |
| G | FaceGuard: "zones with **role-based access**" | Zones use per-person allow/deny rules (`ZoneRule`). Roles (Admin, Guard, Viewer) control staff, not zones. | "zones with allow and deny rules, staff roles," |

Other changes from the reference:
- **FinGuard "VIEW PROJECT ↗"** has no live URL, so it becomes **GITHUB ↗**. "CASE STUDY" links to `/projects/finguard/`.
- **The RAG card has no buttons in the reference,** but the repo is public. I'd add **GITHUB ↗** and **CASE STUDY**, styled like the PayKit card.
- **Experience order:** the brief asks for reverse date order, so AI Salon (current) goes first, then DeepTrack, then Ampitech. The reference shows DeepTrack first.

**Confidentiality:** the reference names Convex, says "Designed the Convex schema and led the data migration", and mentions KYC/KYB/KYI and biometric liveness capture. These are responsibility-level, match the CV, and add no schema detail. I'll use them as approved.

## 7. Component plan

Each component is a render function in the generator, fed only from content files. Section numbers ("01 /", "02 /"…) come from each section's position in a `sections` array, not from hard-coded strings.

| Component | What it renders |
|---|---|
| `Header` | Logo, status, CV pill, Let's Talk pill, pill nav, progress line. Sticky; `site.js` adds scroll highlighting and the progress fill. |
| `MobileNav` | A real `<button aria-expanded aria-controls>` under 768px; a full-width panel; Escape closes it and returns focus. |
| `SectionLabel` | ＋ box and "0X / TITLE" |
| `SectionHeading` | Michroma h2 with a rose accent span |
| `ChamferCard` | `.cut`, the card gradient, and an optional accent bar |
| `Button` | Variants `primary`, `ghost-tr`, `ghost-bl` and `pill` |
| `Chip` | `bg` and `panel2` fills |
| `ExperienceCard`, `ProjectCard` (wide/compact, optional flow/stats/done-next/figure), `DomainCard`, `EducationCard`, `ServiceRow`, `ChannelCard` | One card type per section |
| `Marquee` | Two copies, `aria-hidden`, plus the static text list for screen readers |
| `OrbitGraphic` | Inline SVG, `aria-hidden`, plus the badge and status box |
| `Footer` | Four columns and the bottom bar |
| `CaseStudyPage`, `NotFoundPage` | The existing v2 page structure, in oxblood components |

## 8. Files I'll touch

- **Content:**
  - `content/site.mjs`: title, hero, about, contact, footer copy
  - `content/experience.mjs`: titles, bullets, chips
  - `content/projects.mjs`: card fields such as category, chips, flow and done/next
  - `content/education.mjs`
  - new `content/domains.mjs`, `content/services.mjs` and `content/stack.mjs`, which replace `content/skills.mjs`
- **Generator:** rewrite `tools/build.mjs`, with components split into `tools/components.mjs`.
- **Styles and script:** rewrite `assets/css/site.css`; add `assets/js/site.js`.
- **Fonts:** add `assets/fonts/Michroma-400.woff2`, `SpaceGrotesk-var.woff2` and `JetBrainsMono-var.woff2` (all OFL). Remove the IBM Plex files.
- **Diagrams:** re-theme `diagrams/*.mmd` and `assets/diagrams/*.svg`.
- **Icons and images:** a new `assets/og-image.png`, `favicon.svg`, `favicon.ico` and `apple-touch-icon.png` (crosshair in rose on `#0A0204`).
- **Checks:**
  - `tools/check.mjs`: allow the one script and exclude `design/`
  - `tools/qa-browser.mjs`: widths 360/390/768/1024/1280/1440, screenshots of the reference, mobile-menu and Escape test, scroll highlighting
- **Generated output:** `index.html`, `404.html`, `projects/*/index.html`, `sitemap.xml`, `robots.txt`.
- **Config and docs:** `.vercelignore`, `README.md`, `CHANGES.md`, `CONTENT_TODO.md`, `LINKS.md`, `QA_REPORT.md`, `CLAIMS.md`, `DEPLOY.md`.

## 9. Risks

1. **Ruby text fails contrast.** `#C81E3A` as text scores 3.62:1 on `--bg` and 3.37:1 on `--panel2`, under the 4.5:1 AA minimum. The reference uses it for company names, project categories and the "○ NEXT" label.
   - **Fix:** a lighter tint of the same hue for text only, `--ruby-text: #E23C58` (4.91:1 on bg, 4.58:1 on panel2).
   - Ruby stays as-is for borders, icons, the orbit and the banner, where 3:1 is enough.
   - Every other pair passes: text 15.9–17.1:1, muted 7.7–8.3:1, rose 8.5–9.2:1, button text on rose 8.6:1, white on the ruby banner 5.7:1.
2. **The sticky header would break as written.** The reference wrapper has `overflow: hidden`, which stops `position: sticky` from working. I'll use `overflow-x: clip` instead.
3. **The header is tall** (two rows, about 150px at 1440px). Sections need `scroll-margin-top` so anchors don't land under it. Under 768px it collapses to one row with the menu button.
4. **Outlined hero text.** `-webkit-text-stroke` gets a solid-colour fallback through `@supports`.
5. **Visual diff fonts.** The reference loads Google Fonts from the network. For a fair comparison, the QA copy of the reference will use the same self-hosted font files as the build.
6. **This is the first JavaScript on the site.** It's small, deferred and optional, so Lighthouse impact should be minimal. To be measured in Phase 3.
7. **Placeholders in the design folder.** `design/` is excluded from deployment and from `check.mjs`, so the placeholder scan stays meaningful for the real site.
8. **Animation.** The marquees and orbit run continuously. Everything stops under `prefers-reduced-motion`, and no content starts hidden.

## 10. After approval (2026-12-20)

Stacy's later facts and additions, applied after this audit was approved:
- Ampitech May 2025 – Aug 2025; BSc 2026; SOC programme in progress.
- FinGuard and Meridian screenshots. Meridian is a sixth project card and case study, sourced from `Trixiemacharia/Frontend-Corporate-Designs` (CLAIMS.md).

