# CONTENT_TODO

These are facts the site still needs, or conflicts only you can settle. Until each one is resolved, the site leaves the fact out; it never guesses. Each item names the content file to edit once you know the answer, and then you run `node tools/build.mjs`.

## 1. Conflicts between the CV and the public repositories

The site currently uses neutral wording for these. Please tell me which version is right, or fix the CV or the repo.

| # | Topic | CV says | Repository shows | Site today |
|---|---|---|---|---|
| 1 | FinGuard database | PostgreSQL | MySQL. `FRAUD_SYSTEM.md` says "The production settings currently use MySQL, not PostgreSQL." | "Relational database". PostgreSQL is not listed for FinGuard. |
| 2 | PayKit database | PostgreSQL | `settings.py` → `django.db.backends.mysql` | Database not named |
| 3 | PayKit C2B callbacks | "STK Push & C2B callbacks" | Only STK Push and its callback. There's no C2B code in the public repo (last commit 2026-07-24). | STK Push and payment callbacks only |
| 4 | PayKit RBAC | "Role-Based Access Control (RBAC)" | No role or permission code found | RBAC not claimed for PayKit |
| 5 | PayKit framework | Django REST | GitHub description says FastAPI and "cloud deployment", but there's no FastAPI code and no deployment config | Django |
| 6 | FaceGuard database | MariaDB | SQLite by default, MySQL optional (MariaDB-compatible) | Database not named |
| 7 | PostgreSQL skill level | Listed in skills and projects | No public repo uses it | Tagged "Project" because the CV says so. Should it be "Familiar"? |

## 2. Missing facts

| Fact | Where it goes | Notes |
|---|---|---|
| DeepTrack employment type (full-time, contract or intern) and on-site/remote | `content/experience.mjs` → `deeptrack.type` | Not in the CV |
| Ampitech attachment dates | `content/experience.mjs` → `ampitech.start/end` | The CV has no dates, so the entry sits last and shows no dates |
| BSc dates (graduation month and year) | `content/education.mjs` → `bsc.dates` | The CV says "Completed" with no date |
| SOC programme provider, status and dates | `content/education.mjs` → `soc` | The old site mentioned "Ongoza Cyber Hub". Is that the provider? |
| Fellowship certificate | `content/education.mjs` | Did you receive one? |
| Status of Sentinel, PayKit and FaceGuard (Live / Complete / Prototype / In development) | `content/projects.mjs` → `status` | These badges are currently hidden. FinGuard and TraceRAG show "In development": FinGuard's repo says it "is not a production-readiness claim", and the brief lists TraceRAG as in development. |
| Sentinel team size | `content/projects.mjs` → `sentinel.role` | Optional |
| How the AI Salon freelance work relates to the AI Salon Accelerator fellowship | — | They appear as separate entries (experience and training). Tell me if they overlap. |
| M-Pesa environment for FinGuard | `content/projects.mjs` | Its Daraja client supports both sandbox and production URLs. The site doesn't say which one you used. PayKit is shown as sandbox because only the sandbox URL appears in its code. |
| Relocation preference | `content/site.mjs` → `availability` | Currently "open to remote and hybrid work" |
| Headshot | — | None used. The design doesn't need one. |

## 3. Confirm what I wrote for you

Please read these and correct anything that isn't how you'd say it in an interview:

- **Positioning statement** (contact section). I used the brief's draft as written.
- **Sentinel responsibilities.** API key generation, AML/watchlist ingestion, RBAC and webhook retries with exponential backoff came from your *old site*, not the CV. They're kept at responsibility level only. Remove any you don't want public.
- **Engineering decisions** on the FinGuard, TraceRAG and PayKit pages come from your repos' own docs and code (see `CLAIMS.md`). The brief asked for "the alternative I considered" for each decision. Your repos don't record which alternatives you weighed, so each decision shows only the trade-off the docs describe. If you add a sentence per decision about what you rejected and why, the case studies get noticeably stronger.
- **"What I'd do next"** is left empty on every page except FaceGuard. Your old site already named the fix there (moving inference to a separate worker). Fill in `next` in `content/projects.mjs` with your own plans.
- **TypeScript and Docker** are left off the skills list because the CV doesn't mention them. There's evidence for both: the TypeScript repos `Bank-Onboarding` and `Frontend-Corporate-Designs`, and the Docker Compose setup in `Moonlight-Website`. Add them if you want them.

## 4. Things you might do outside the site

- **Remove the old screenshots from public history.** The old site's `screenshots/paykit-3.png` showed your phone number in a transactions table, and the screenshots showed your browser tabs. They're gone from the new site, but they're still in this repo's git history and on the current production deployment until you deploy the redesign.
- **The CV PDF** on the site is a redacted copy: the phone number and the references section have been removed. If you update your CV, export a version without them before replacing `Stacy-Gathigia-Macharia-CV.pdf`.

## 5. Metrics worth collecting (none are on the site today)

Numbers make case studies concrete, but only real ones. If you measure any of these, add them to the case study with the command or method:

- TraceRAG: retrieval recall@k and answer faithfulness on a golden question set (already planned in your checklist).
- FinGuard: backend test coverage (`pytest --cov`), and the number of API endpoints (`BACKEND_INTEGRATION_INVENTORY.md` lists them).
- FaceGuard: false-accept and false-reject rates at the 0.40 threshold on a small labelled set.
- PayKit: callback-to-subscription-activation time in the sandbox.
