# AUDIT — Portfolio redesign v2 (Phase 1)

Branch: `redesign/v2` (created from `main` @ `68b1085`). No site code has been changed.
Audit date: 2026-12-18.

---

## 1. Stack

| Item | Finding | Evidence |
|---|---|---|
| Framework | **None.** Hand-written static site: `index.html` (22 KB), `style.css` (23 KB), `script.js` (28 KB) | `ls -la` |
| Build tool / build step | None. There is no `package.json`. | `ls package.json` → not found |
| Router | None. Single page with `#anchor` navigation. | `index.html` |
| Styling | One hand-written CSS file using CSS custom properties. Dark "glass" theme with `backdrop-filter` and radial gradients. | `style.css:5-28, 70-96` |
| Rendering | Projects, screenshots and security labs are **built at runtime by JS** from arrays in `script.js`: `projects` at line ~95 and `labs` at line ~330. Without JS those sections are empty. | `script.js` |
| Fonts | Google Fonts CDN (Space Grotesk, IBM Plex Sans, IBM Plex Mono). Not self-hosted. | `index.html:13-15` |
| Node / package manager | Not applicable. Node and npm are available locally (`/usr/bin/node`, `/usr/bin/npm`). | `command -v` |
| Dependencies | None at runtime. | — |
| Other | A `Dockerfile` (nginx:alpine serving the repo root) and `.dockerignore`. These are unrelated to Vercel. | `Dockerfile` |

Unused or dead code in the current site:
- `script.js` handles a `cvLink` placeholder, but no element has that id.
- `script.js` contains the comment "terminal (unused placeholder retained)".
- The `shot-placeholder` "Drop a screenshot in as …" fallback.
- The `alert()` handlers on the LinkedIn links.

## 2. Deployment

| Item | Finding |
|---|---|
| `vercel.json` | **None.** |
| `.vercel/project.json` | Linked to Vercel project `portfolio`. The folder is gitignored, and it holds IDs only, no build settings. |
| Build command / output dir | None in the repo. Vercel treats this as a zero-config static site served from the repo root. I can't see any overrides in the dashboard from here. **Please confirm that "Build Command" and "Output Directory" are empty/default in Vercel → Settings → General.** |
| Env vars | None referenced anywhere in the code. |
| SPA rewrites | None, and none are needed today. |
| Production domain | Unknown. Not in the repo, and the Vercel CLI isn't installed (`vercel: missing`). |

## 3. Content inventory (current site)

**`<head>`:** title "Stacy Gathigia Macharia — Software Engineer & SOC Analyst in Training"; a meta description; `og:title`, `og:description` and `og:type`. There's no `og:image`, canonical, Twitter card, favicon, JSON-LD, sitemap or robots.txt.

**Nav:** About · Projects · Screenshots · Security · Skills · Experience · Contact, plus GitHub/LinkedIn/Email icons and a "Let's talk" button.

**Sections, in order:**
1. **Hero.** Animated canvas particle network. Eyebrow: "Nairobi, Kenya · Open to any roles". H1: "…builds backend systems and is learning to break them, safely." Animated stat counters: "4 Featured Projects", "7 Security Labs", "15 Public Repos". A profile card with "SM" initials and the role "Backend Developer · SOC Analyst in Training".
2. **About.** Three paragraphs in the third person, with the nickname "Trixie". The Deeptrack/Sentinel description names the prior stack (Next.js/Prisma/Auth0/Shufti) and an internal document ("Backend Engineering Doc v2.0"). A facts box includes "graduating November 2026" and "July–Sep Backend Developer, Deeptrack".
3. **Projects.** Filter buttons, then four JS-rendered cards: PayKit, FaceGuard, Moonlight Café, FitTrack. Each has an inline `<details>` case study. After the cards, a "More on GitHub" list of 6 repos plus a "more" link.
4. **Screenshots.** 11 PNGs in `screenshots/`: paykit ×3, faceguard ×1, moonlight ×4 (only 3 are used), fittrack ×3.
5. **Security / SOC.** 6 JS-rendered labs (SQLi, DNS tunnelling, Splunk, HTB kill chain, MITRE drills, roadmap) and one static Android Wireless ADB lab.
6. **Skills.** Six columns: Languages, Backend, Frontend, Data & Infra, Auth & APIs, Security Tooling.
7. **Experience timeline.** Groups: Professional (Deeptrack, SOC training, Ampitech/CCIJ), Education (Egerton), Self-directed builds (PayKit, FaceGuard, Moonlight).
8. **Contact.** GitHub, Email and LinkedIn buttons, plus the visible text "Email, LinkedIn, and CV links are placeholders — swap them for your real ones before sharing this."
9. **Footer.** © year and name.

**Placeholders currently live on the site (these breach rule 0.2):**
- `mailto:your.email@example.com` ×3
- `href="#"` with an `alert()` on the LinkedIn link ×3
- The visible "placeholders" note
- There is no CV anywhere.

**Assets:** 11 PNG screenshots, none in WebP/AVIF and none with width/height set. No images of people. No favicon.

## 4. Link check

Every external URL in `index.html` and `script.js` was requested with `curl -s -o /dev/null -L -w '%{http_code}' --max-time 15`.

| Status | URL |
|---|---|
| 200 | https://github.com/Trixiemacharia |
| 200 | https://github.com/Trixiemacharia?tab=repositories |
| 200 | https://github.com/Trixiemacharia/PayKit |
| 200 | https://github.com/Trixiemacharia/FaceGuard |
| 200 | https://github.com/Trixiemacharia/Moonlight-Website |
| 200 | https://github.com/Trixiemacharia/Fitness_project |
| 200 | https://github.com/Trixiemacharia/CRM |
| 200 | https://github.com/Trixiemacharia/Demo |
| 200 | https://github.com/Trixiemacharia/egerton_laundry |
| 200 | https://github.com/Trixiemacharia/Laundry-managent-system |
| 200 | https://github.com/Trixiemacharia/movieApp |
| 200 | https://github.com/Trixiemacharia/url-shortener (**the repo is empty: no commits**) |
| 200 | fonts.googleapis.com/css2?… (stylesheet) |
| 404 | https://fonts.googleapis.com and https://fonts.gstatic.com. These are `preconnect` origins, not navigable links, so the 404 is expected and harmless. Both go away once fonts are self-hosted. |
| — | LinkedIn: `href="#"` (placeholder) |
| — | Email: `your.email@example.com` (placeholder) |

## 5. Conflicts (Facts Sheet vs CV vs current site vs repos). **Your decision is needed on each one.**

The CV isn't in the repo, so I couldn't check anything against it.

| # | Topic | Brief (Section 2) | Current site | Repo evidence |
|---|---|---|---|---|
| C1 | Headline title | Full-Stack Software Developer | "Software Engineer & SOC Analyst in Training" / "Backend Developer" | — |
| C2 | Availability | Full-time, contract, grad/internship; remote + hybrid | "Open to any roles"; "Junior / internship / remote / On-site" | — |
| C3 | Deeptrack dates | [FILL] / maybe Present | "July–Sep" (no year), written in the past tense ("was a backend developer") | — |
| C4 | Sentinel disclosure | Architecture and responsibility only; no field-level schema | Names the previous vendor stack (Next.js/Prisma/Auth0/**Shufti**), cites the internal "Backend Engineering Doc v2.0", and lists schema tables (clients, API keys, credit ledger, flagged entities, review queue, audit log, webhook deliveries) | Private |
| C5 | Sentinel ownership | "what I owned" [FILL] | "**Led** a full migration to Convex" | — |
| C6 | Degree status | [FILL completed / expected] | "Graduating November 2026". That date has now passed. | — |
| C7 | PayKit backend | — | "Django/FastAPI", "PostgreSQL", "Dockerized" | `paykit/manage.py` exists: Django. **No FastAPI code** (grep found nothing). DB `ENGINE` is `django.db.backends.mysql`, not PostgreSQL. **No Dockerfile or compose file.** `requirements.txt` is **empty** (0 bytes). The GitHub description says "FastAPI … Docker containerization, and cloud deployment". |
| C8 | PayKit Daraja | [FILL sandbox / production] | Not stated | Only `https://sandbox.safaricom.co.ke` appears, so I'll treat it as **sandbox** unless you say otherwise |
| C9 | FinGuard Daraja | [FILL] | Not on site | `apps/payments/daraja.py` has both sandbox and production base URLs, which is config-driven. Can't tell which one ran. |
| C10 | FaceGuard CV stack / liveness | [FILL] | "DeepFace/OpenCV" | DeepFace, model `Facenet512`, OpenCV detector, cosine threshold 0.40. Settings define **blink (EAR) liveness plus motion checks**. Please confirm that it's implemented, not just configured. |
| C11 | FinGuard "AI financial assistant" | [FILL implemented / partial / planned] | Not on site | `apps/assistant/` exists with deterministic analysis "tools", tests, and references to an OpenAI/LLM provider. I need to know whether the LLM step is used, optional or disabled. |
| C12 | RAG system specifics | Embedding model, store, reranker, chunking [FILL]; Qwen 2.5 via Ollama planned | Not on site | Repo `tracerag`. Its `docs/CHECKLIST.md` marks **only ingestion and chunking as implemented**, with embeddings, vector store, retrieval, reranker and generation all unchecked. Configured: `BAAI/bge-small-en-v1.5`, Chroma, chunk 500 tokens / overlap 100, top_k 5. Planned (pyproject/checklist): BM25 + RRF hybrid, cross-encoder reranker, LangGraph, RAGAS quality gate. **Ollama and Qwen don't appear anywhere in the repo.** Corpus: NIST CSF 2.0, SP 800-61r2/r3, 5 OWASP cheat sheets. |
| C13 | Projects shown | FinGuard, Sentinel, RAG featured; PayKit and FaceGuard compact | PayKit, FaceGuard, **Moonlight Café, FitTrack** | Moonlight and FitTrack aren't in the brief. Drop them, or move them to the "More on GitHub" list? |
| C14 | Security labs section | Not in the IA | A whole section with 7 labs | Public lab repos exist but aren't linked: `splunk-ssh-bruteforce-detection-lab`, `linux-network-scan-detection`, `Icmp-traffic-analysis`. Should these go under Education/Training, become a short "Security labs" list, or be cut? |
| C15 | Ampitech | Title "Digital Research and Cyber Threat Data Attaché" | "Industrial Attachment"; names the client project "**CCIJ Election Watch Project**" | Can CCIJ be named publicly? |
| C16 | Skills | Brief list | Also lists FastAPI, Next.js, Auth0, Bash, Burp, Wireshark, Splunk, Vite, Recharts | FastAPI has no repo evidence (see C7). Next.js and Auth0 come only from Sentinel's *previous* codebase. **Docker does have evidence:** `Moonlight-Website` has `docker-compose.yml` and two Dockerfiles. |
| C17 | Numbers | Only sourced numbers | "15 Public Repos" (the API returns **23**), "7 Security Labs", "4 Featured Projects" | These would be removed under rule 5 |
| C18 | Name usage | "Stacy Gathigia Macharia" | Also "Trixie", "stacy_macharia", third-person voice | The brief asks for first person |
| C19 | TypeScript | [CONFIRM] | "JavaScript / TypeScript" | Public TS repos: `Bank-Onboarding` (React/Vite/Tailwind), `Frontend-Corporate-Designs` and `-2`. That's evidence at Project level. |

## 6. Missing facts (everything still `[FILL]` / `[CONFIRM]`)

**Blocking (the site can't meet the 10-second criterion without these):**
1. Professional email
2. LinkedIn URL
3. CV PDF: add it to the repo, plus the "last updated" date
4. Production domain (needed for canonical, OG, sitemap and JSON-LD)
5. GitHub URL. I'm assuming `https://github.com/Trixiemacharia` (it returns 200). Please confirm.

**Experience:**

6. Deeptrack: type, start/end dates, remote/on-site, OK to name publicly? Approval of the Sentinel disclosure level (C4/C5).
7. AI Salon freelance: exact title (Junior or not), dates, mode, whether client names can be shown, and how it relates to the AI Salon Accelerator fellowship.
8. Ampitech: dates, mode, OK to name publicly, CCIJ naming (C15).

**Education:**

9. BSc status and dates (C6).
10. AI Salon Accelerator fellowship: status, dates, certificate.
11. SOC programme: provider name (the site mentions "Ongoza Cyber Hub"; is that the provider?), status, dates, certificate.

**Projects:**

12. FinGuard: type, status, live demo?, Daraja environment (C9), assistant status (C11), risk screening and categorisation status. The repo name is `https-github.com-Trixiemacharia-FinGuard`. Is that the canonical link, or will you rename the repo?
13. Sentinel: status, team size, exactly what you owned, "migrated from what", and whether you captured/processed liveness data or built the model.
14. PayKit: type, status, demo, framework (C7), Daraja environment (C8).
15. FaceGuard: type, status, demo, liveness implemented? (C10).
16. RAG: confirm that `tracerag` is the repo; solo? How has retrieval been validated so far? The repo has no golden set yet. Confirm that Ollama/Qwen is the generation plan (C12).
17. Featured project order.

**Other:**

18. Availability statement: relocation? Remote only?
19. Headshot: yes/no.
20. Confirm or adjust every skill-level tag in 2.5.
21. Positioning statement: confirm or edit.
22. Decisions on C13 (Moonlight/FitTrack) and C14 (security labs).

## 7. Repository health

Shallow clones in a scratch dir. Test functions were counted **statically** (`grep -E '^\s*(async )?def test_'` in `test_*.py`, `*_test.py` and `tests.py`). I did **not** run `pytest --collect-only`: none of the repos' dependencies are installed, and installing them (TensorFlow, mysqlclient, etc.) is out of scope. **Collected counts: Not verified.**

| Repo | README | Setup instructions | Last commit | Test functions (static) | CI | Notes |
|---|---|---|---|---|---|---|
| FinGuard (`https-github.com-Trixiemacharia-FinGuard`) | Yes, 250 lines, plus architecture/fraud/API docs | Yes | 2026-12-02 | 241 (the tree is **duplicated** in `apps/` and `fintech/apps/`, so a naive count gives 482) | None | Malformed repo name; committed `__pycache__/*.pyc`; duplicate app tree |
| tracerag (RAG) | **None** | None (only `.env.example`) | 2026-12-16 | 55 in 5 unit test files | None | Good `docs/CHECKLIST.md` and ADR `docs/decisions/001-…` |
| PayKit | **None** at root (frontend has a CRA-style README) | None | 2026-07-24 | 2 | None | **Empty `requirements.txt`**; committed `dump.rdb` (Redis dump) and `celerybeat-schedule`; GH description claims FastAPI/Docker/cloud deployment |
| FaceGuard | Yes, 55 lines | Yes (venv, migrate, runserver, pytest) | 2026-06-11 | 91 in 12 files | None | Has a "Verify" section |
| Moonlight-Website | None | None | 2026-06-24 | 0 | None | Has Docker Compose |
| Fitness_project (FitTrack) | None | None | 2026-05-07 | 0 (3 empty `tests.py`) | None | |
| CRM | None | None | 2025-07-27 | 22 | None | |
| Demo | 1 line | None | 2025-09-02 | 0 | None | |
| movieApp | None | None | 2026-04-11 | 0 | None | |
| egerton_laundry, Laundry-managent-system | None | None | 2025 | 0 | None | "managent" typo in the repo name |
| url-shortener | None | — | **No commits (empty repo)** | — | — | Currently linked from the site; should be removed |

None of the repos has a licence file. Full recommendations will go in `REPO_RECOMMENDATIONS.md` in Phase 2. The most important for recruiters:
1. Add a README to **tracerag** and **PayKit**.
2. Fix PayKit's empty `requirements.txt` and its GitHub description.
3. Rename the FinGuard repo.
4. Remove committed binaries and caches.

## 8. Routing decision for case studies

The site is **plain HTML**, so I'll use **one static HTML file per case study**, served at `/projects/<slug>/` (as `projects/<slug>/index.html`).

That clashes with brief §7, which asks for "all content in one typed data module". Hand-maintaining six or more HTML pages *and* a data module would duplicate content. **Proposal:**

- `content/site.json`, `content/experience.json`, `content/projects/*.json` and so on are the single source of truth. Each has a JSDoc/JSON-Schema type so editors flag mistakes.
- `build.mjs` is a **zero-dependency** Node script (only `node:fs` and template literals). It renders `index.html`, `projects/<slug>/index.html`, `404.html`, `sitemap.xml` and `robots.txt` from that content.
- **The generated HTML is committed.** Vercel keeps serving static files from the repo root with **no build command and no output-directory change**, which satisfies §7 "keep the current build settings". The nginx Dockerfile keeps working too.
- Clean URLs work natively: Vercel serves `projects/finguard/index.html` at `/projects/finguard/`, so **no rewrites are needed** and deep links survive a refresh. Vercel also serves `404.html` automatically.
- Content is rendered **at build time, not in the browser**, which fixes the current empty-without-JS problem.

**Diagrams.** The Mermaid sources live in `diagrams/*.mmd`. They're rendered to SVG once, locally, with `npx @mermaid-js/mermaid-cli`, and the SVGs are committed. No Mermaid ships to the browser.
→ **Approval needed:** `@mermaid-js/mermaid-cli` as a *devDependency*. It pulls in Puppeteer, and I'll point it at the local Chromium. The alternative is hand-written SVGs with no dependency, at about 1–2 h extra per diagram.

**QA tools.** Lighthouse, axe-core and Playwright are run through `npx` and are not added to `package.json`.
→ **Approval needed** to download them. Chromium is already installed at `/usr/bin/chromium`.

**Fonts.** I'll self-host IBM Plex Sans and IBM Plex Mono (SIL OFL) as WOFF2 files. Space Grotesk goes, so there's one sans plus one mono. This removes the Google Fonts dependency.

No runtime dependencies are proposed.

## 9. Plan

**Keep:** the static, framework-free approach; the screenshots (converted to WebP/AVIF with dimensions); the GitHub links that resolve; the Android ADB lab write-up (if C14 keeps labs).

**Remove:** the canvas particle network, animated counters, glassmorphism, radial-gradient background, dot-grid overlay, mouse-follow card glow, project filter bar, "Drop a screenshot" fallback, `alert()` handlers, placeholder note, Google Fonts, third-person copy, and unsourced numbers.

**Files to create or touch:**
```
content/            site.json, experience.json, education.json, skills.json, projects/{finguard,sentinel,tracerag,paykit,faceguard}.json
diagrams/           finguard.mmd, sentinel.mmd, tracerag.mmd, paykit.mmd (+ committed .svg)
templates/          (inside build.mjs, or small template modules)
build.mjs           zero-dep generator
assets/css/site.css new design system (tokens: navy / off-white / charcoal / one blue accent; 8px grid)
assets/fonts/       IBM Plex Sans + Mono woff2
assets/img/         WebP/AVIF screenshots, og-image.png (1200×630), favicon set
public CV           /Stacy-Macharia-CV.pdf (once supplied)
index.html, projects/*/index.html, 404.html, sitemap.xml, robots.txt   (generated, committed)
style.css, script.js   replaced (minimal JS: mobile nav toggle only)
package.json        scripts: build, lint (html-validate / node --check), render-diagrams; devDeps only if approved
CHANGES.md, CONTENT_TODO.md, LINKS.md, QA_REPORT.md, CLAIMS.md, REPO_RECOMMENDATIONS.md
```

**Risks:**
- **Thin facts.** Most of Section 2 is unfilled, so the shipped site would leave out experience dates, email, LinkedIn and CV. As things stand, the 10-second success criterion **can't be met**: there's no email, LinkedIn or CV.
- **Sentinel confidentiality.** The current *live* site already exposes schema-level detail and names a vendor (C4). I'd recommend fixing this early regardless of the rest of the redesign.
- **RAG maturity.** Per its own checklist, tracerag is at ingestion and chunking. Its case study has to be mostly "Planned", which is honest but thin. It may work better as the third featured project than the second.
- **Weak linked repos.** PayKit has no README and an empty requirements file, and recruiters will click through to it.
- **Vercel settings.** I can't confirm the dashboard build settings from here (see §2).

**Estimate** (once facts are supplied):

| Work | Estimate |
|---|---|
| Content modelling and copy | 3–4 h |
| Generator and templates | 3–4 h |
| Design system CSS | 3–4 h |
| Diagrams | 2–3 h |
| SEO and asset pipeline | 1–2 h |
| QA and all reports | 3–4 h |
| **Total** | **about 15–21 h of agent work across about 10–14 commits** |

---

**STOP.** Waiting for approval of: the routing/generator approach (§8), the devDependency and npx QA tools, the conflict decisions (§5), and the facts in §6.
