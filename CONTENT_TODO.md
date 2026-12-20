# CONTENT_TODO

These are facts the site still needs, or conflicts only you can settle. Until each one is resolved, the site leaves the fact out; it never guesses. Each item names the content file to edit. After editing, run `node tools/build.mjs`.

## Resolved on 2026-12-20

- Ampitech dates: **May 2025 – Aug 2025** (now shown).
- BSc: graduated **2026** (now shown).
- SOC Analyst Programme: **In progress** (now shown).
- AI Salon title: "Freelance Full-Stack Developer & Technical Support".
- FinGuard and Meridian screenshots: added to the cards and the case studies.
- FinGuard database: the site shows MySQL, as the repo does.

## 1. Conflicts between the CV and the public repositories

The site follows the repositories. Fix the CV so a recruiter comparing the two sees the same facts.

| # | Topic | CV says | Repository shows | Site today |
|---|---|---|---|---|
| 1 | FinGuard database | PostgreSQL | MySQL (`fintech/settings.py`) | MySQL |
| 2 | PayKit database | PostgreSQL | MySQL (`settings.py`) | Not named |
| 3 | PayKit C2B callbacks | "STK Push & C2B callbacks" | STK Push and its callback only | No C2B (correction F) |
| 4 | PayKit RBAC | "Role-Based Access Control (RBAC)" | No role or permission code | Not claimed for PayKit |
| 5 | PayKit framework | Django REST | GitHub description says FastAPI and "cloud deployment"; the code is Django with no deployment config | Django |
| 6 | FaceGuard database | MariaDB | SQLite by default, MySQL optional | Not named |
| 7 | PostgreSQL | In the skills list | No public repo uses it | In the stack marquee, because the CV lists it |

## 2. Missing facts

| Fact | Where it goes | Notes |
|---|---|---|
| SOC programme provider | `content/education.mjs` → `soc.provider` | Shows "Cybersecurity & threat detection" for now. The old site mentioned "Ongoza Cyber Hub". Is that the provider? |
| DeepTrack employment type (full-time, contract, intern) | `content/experience.mjs` | Not in the CV. Optional. |
| Live demo URLs | `content/projects.mjs` → `demo` | No project is hosted yet, so cards show GITHUB and CASE STUDY only. If you deploy FinGuard, Meridian or PayKit, add the URL and a **LIVE DEMO** button appears on the case study. |
| RAG screenshots | `content/projects.mjs` → `tracerag.shots` | None yet, since it's still in development. When you have them, drop the PNGs in `assets/img/projects/` and I'll crop and convert them the same way. |
| "What I'd do next" | `content/projects.mjs` → `next` | Empty on every case study except FaceGuard. Your own plans make these pages stronger. |

## 3. Confirm what I wrote for you

- **Meridian card and case study.** I wrote them from the repo's README and code (see CLAIMS.md). Check that "Frontend" is the category you want and that "Prototype" is the right status.
- **Screenshot captions.** They describe only what's on screen. Change any you'd phrase differently.
- **Sentinel responsibilities** (API keys, AML/watchlist ingestion, RBAC, webhook retries) come from your old site, not the CV. Remove any you don't want public.
- **TypeScript** isn't in the stack marquee, because the CV doesn't list it. Meridian is TypeScript, so you could add it to `stack.rowA` in `content/site.mjs`.

## 4. Things to do outside the site

- **The original screenshots** in `assets/img/projects/*.png` show your browser tabs. Meridian-2 shows two inbox titles with your email names. They're kept out of git and out of the deployment (`.gitignore`, `.vercelignore`); only the cropped WebP and AVIF files are published. Don't force-add them.
- **Meridian's repo name.** `Frontend-Corporate-Designs` doesn't say "Meridian". Renaming it to `meridian` makes the link clearer; tell me if you do, and I'll update the URL.
- **Meridian's onboarding footer** says "Nothing you enter is stored or sent", but the app saves progress (without passwords) in the browser's localStorage. "Nothing you enter leaves your browser" would be accurate.
- **Old screenshots in git history.** The old site's PayKit screenshot showed your phone number. It's gone from the new site, but it stays in this repo's history and on the current production deployment until you deploy the redesign.
- **The CV PDF** on the site is a redacted copy, without the phone number and references. If you update your CV, export a version without them before replacing `Stacy-Gathigia-Macharia-CV.pdf`.
