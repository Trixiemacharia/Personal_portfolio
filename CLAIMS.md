# CLAIMS: every factual claim on the site, and its source

Source keys:
- **CV**: `STACY GATHIGIA MACHARIA - RESUME_2026.pdf`, followed by the section it comes from.
- **Ref**: the approved design reference (`design/portfolio-design-reference.html`), with the corrections A–G approved in AUDIT.md §6.
- **Brief**: the v2 redesign brief, followed by the section number.
- **Stacy**: a fact Stacy gave in the conversation, with its date.
- **Old site**: the pre-redesign site at commit `68b1085`. Used only where the CV is silent and nothing contradicts it.
- **Repo**: a public GitHub repository at the commit checked (FinGuard `da9f036`, tracerag `ca5bc58`, PayKit `60ec12a`, FaceGuard `d22c957`, Frontend-Corporate-Designs (Meridian) `b844bd0`), followed by the file path.

Claims with no source were removed rather than kept. The ones removed from the old site are listed at the end.

## Identity, hero, about, contact (`content/site.mjs`)

| Claim | Source |
|---|---|
| Name, Nairobi, Kenya, EAT | CV header |
| Title "Software Developer (Backend · Full-Stack · AI)" | Ref header and hero |
| Email `stacymacharia08@gmail.com`; GitHub; LinkedIn `linkedin.com/in/stacy-macharia-3bb908412` | CV header |
| Production origin `portfolio-eight-gamma-xfr0320nn3.vercel.app` | CV header |
| Hero: "built M-Pesa payment flows and identity verification for a compliance platform" | CV projects (FinGuard, PayKit); CV DeepTrack |
| Hero: "I’m building document-grounded retrieval over cybersecurity documentation" | Correction D. Repo tracerag `docs/CHECKLIST.md` (retrieval not built yet) |
| Status "OPEN TO ROLES"; availability sentence (full-time, contract, graduate programmes; remote or hybrid) | Brief §2.1; Ref contact |
| About paragraphs and motto | Ref §01, matching the CV summary (payments, identity verification, compliance tooling, internal business systems, threat research) |

## Engineering domains, stack, services (`content/site.mjs`)

| Claim | Source |
|---|---|
| Backend & APIs: Django, DRF, Celery, Redis, WebSockets, JWT | CV skills; Repos FinGuard, PayKit |
| Full-Stack: business apps, portals, dashboards, React on Django | CV AI Salon; Repos FinGuard, PayKit |
| Secure Systems: authentication, RBAC, KYC/KYB, security testing | CV DeepTrack; Repo FaceGuard (roles, 18 security tests) |
| AI Integration: chunking done; embeddings, retrieval, reranking in progress; DeepFace | Correction E; Repo tracerag `docs/CHECKLIST.md`; Repo FaceGuard |
| Payments: STK Push and callbacks, subscription billing, retries. No C2B. | Correction F; Repo PayKit `apps/webhooks/views.py`, `tasks/payment_tasks.py` |
| Threat Research: OSINT, Python preprocessing, SQL, reporting | CV Ampitech |
| Stack marquee (Python … Vercel) | CV technical skills; PostgreSQL is in the CV but in no public repo (CONTENT_TODO §1 #7) |
| Services list | Ref §07; each item is backed by an experience entry or a project above |

## Experience (`content/experience.mjs`)

| Claim | Source |
|---|---|
| Newest first: AI Salon, DeepTrack, Ampitech | AUDIT §6 (approved) |
| AI Salon title "Freelance Full-Stack Developer & Technical Support", Sep 2026 – Present | Stacy, audit answer 2; CV dates |
| AI Salon bullets and chips | CV experience; Ref §02 |
| DeepTrack: Backend Developer, "Deeptrack Inc", Jul 2026 – Sep 2026 | CV experience; org spelling edited by Stacy in `content/experience.mjs` |
| DeepTrack bullets: Convex schema and migration; KYC, KYB and KYI endpoints; liveness data; data protection | CV experience |
| Ampitech: Digital Research & Cyber Threat Data Attaché, **May 2025 – Aug 2025** | CV experience; dates from Stacy (2026-12-20) |
| Ampitech bullets: OSINT, Python and SQL, operational security, reporting | CV experience |

## Project cards (`content/projects.mjs` → `card`)

| Claim | Source |
|---|---|
| FinGuard card: MySQL (not PostgreSQL) | Correction A; Repo `fintech/settings.py` (`django.db.backends.mysql`) |
| FinGuard card picture: overview screenshot | Stacy's screenshot, 2026-12-20, browser chrome cropped; demo user and masked names |
| Sentinel card: "built as a team; my part was…" | CV DeepTrack; confidentiality rule (no screenshots or schema) |
| PayKit card flow: `POST /api/payments/stk-push/`, `activate_subscription()`, retry max 3 | Repo `apps/payments/urls.py`, `apps/subscriptions/services.py`, `tasks/payment_tasks.py` |
| FaceGuard card: 91 pytest tests, 18 security tests, 3 user roles; allow and deny zone rules, staff roles | Correction G; Repo `Backend/tests/` (31 + 21 + 21 + 18), `users/models.py` Role (Admin, Guard, Viewer) |
| RAG card: DONE ingestion, cleaning, chunking; NEXT embeddings, hybrid retrieval, reranking, Qwen 2.5 via Ollama, faithfulness evaluation | Correction B; Repo tracerag `docs/CHECKLIST.md`; Qwen from Brief §4.3 |
| Meridian card | See the Meridian section below |

## Projects (`content/projects.mjs`)

### FinGuard
| Claim | Source |
|---|---|
| Personal project | CV projects |
| Built solo, every commit mine | `git log --format=%an \| sort -u` → `TrixieMacharia` only |
| Onboarding flow: phone, email, photograph, live selfie, approval | Repo `README.md` §7.2 |
| Stack: Django, DRF, Channels, Celery, Redis, React, Vite, OpenCV, M-Pesa Daraja | Repo `README.md` §1 table; `requirements.txt` |
| Status "In development" | Repo `FRAUD_SYSTEM.md` ("This implementation is not a production-readiness claim"; deployment work "remain[s] to be built") |
| Architecture diagram and text: Daphne, `/api/v1`, Redis roles, Celery jobs, one-use WS tickets, Daraja callbacks | Repo `README.md` §1 and §5; `FRAUD_SYSTEM.md`; `IMPLEMENTATION_MAP.md` |
| Optional LLM provider receiving only a redacted question and a finished brief | Repo `apps/assistant/language.py` docstring |
| Decision 1: wallet locks in primary-key order, decimals, idempotency keys, rules before any balance change, append-only RiskAssessment and AuditLog, thresholds 30/70, configurable | Repo `FRAUD_SYSTEM.md` "Current implementation" |
| Decision 1 trade-off; deposits not yet in the pipeline | Repo `FRAUD_SYSTEM.md` "Limits and deployment checks" |
| Decision 2: outbox, push after commit, recovery with `?after=` | Repo `FRAUD_SYSTEM.md` |
| Decision 3: assistant uses deterministic tools; LLM does exactly two things; never sees descriptions, counterparties or phone numbers; falls back | Repo `apps/assistant/language.py` docstring; `engine.py` docstring; `provider_name()` returns `"deterministic"` when no provider is configured |
| Decision 4: credit only on validated callbacks, idempotency, scheduled reconciliation | Repo `IMPLEMENTATION_MAP.md` "Integration constraints"; `README.md` §5 (beat reconciles pending M-Pesa payments) |
| Decision 5: one-use WS tickets, server-derived groups | Repo `FRAUD_SYSTEM.md` |
| 241 backend test functions | `find apps \( -name 'test_*.py' -o -name '*_test.py' -o -name 'tests.py' \) \| xargs grep -hE '^\s*(async )?def test_' \| wc -l` → `241`. `apps/` and `fintech/apps/` are identical copies (`diff -rq` returns nothing), so only one is counted. |
| SQLite, in-memory cache and channel layer in tests | Repo `FRAUD_SYSTEM.md` |
| Frontend: 41 test cases in 6 files, Vitest + RTL | `find frontend/src -name '*.test.*' \| wc -l` → 6; `grep -rhoE '^\s*(it\|test)\(' frontend/src \| wc -l` → 41; `README.md` §8 |
| No CI configuration | `ls .github/workflows` → not present |
| Implemented list | Repo `README.md` §7 and §10; `IMPLEMENTATION_MAP.md`; insights code in `apps/insights/services.py` (forecast, recurring); CV FinGuard bullets |
| Planned list | Repo `FRAUD_SYSTEM.md` "Limits and deployment checks" |

### Sentinel
| Claim | Source |
|---|---|
| Professional, collaborative, DeepTrack Inc, Jul–Sep 2026 | CV experience; Brief §2.4 |
| Compliance and identity-verification platform, KYC/KYB/KYI | CV experience |
| Migration to Convex as the authoritative data layer; schema, queries, authenticated endpoints | CV experience; Old site ("authoritative backend") |
| API key generation, AML/watchlist ingestion, RBAC, webhook retries with exponential backoff | **Old site** only (CV is silent). Flagged in CONTENT_TODO for confirmation. |
| Liveness-data capture; build-failure fixes; data-protection controls | CV experience |

### TraceRAG
| Claim | Source |
|---|---|
| Personal, in development, solo | Brief §2.4; `git log` authors → `TrixieMacharia` |
| Corpus: NIST CSF 2.0, SP 800-61 r2 and r3, OWASP cheat sheets | Repo `data/corpus/` |
| Planned: hybrid retrieval, reranking, enforced citations, faithfulness gate | Repo `pyproject.toml` description |
| Built / in progress / planned split | Repo `docs/CHECKLIST.md`. Embeddings are shown as "in progress" because `src/tracerag/embeddings/sentence_transformers.py` and `tests/unit/test_embeddings.py` exist while the checklist leaves the step unchecked. |
| Chunk 500 tokens / overlap 100, `BAAI/bge-small-en-v1.5`, Chroma, 512-token limit with special-token headroom | Repo `src/tracerag/config/settings.py`; `.env.example` |
| Qwen 2.5 via Ollama (planned) | Brief §4.3 (not yet in the repo) |
| Page-label decision, header/footer heuristic, trade-off, 4-page rule | Repo `docs/decisions/001-pdf-page-numbers-and-furniture.md` |
| Token-measured chunks, validator rules | Repo `src/tracerag/config/settings.py` (`_validate_chunking`) |
| Settings overridable with `RAG_*` env vars | Repo `settings.py` docstring |
| 55 unit test functions; fakes, no network, no real models | `find tests -name 'test_*.py' \| xargs grep -hE '^\s*(async )?def test_' \| wc -l` → 55; `pyproject.toml` markers |
| Implemented / Tested / Verified tracking; Rev. 3 page checked by hand | Repo `docs/CHECKLIST.md` |
| Retrieval quality not yet measured | Repo `docs/CHECKLIST.md` (golden dataset and RAGAS unchecked) |

### PayKit
| Claim | Source |
|---|---|
| Personal; Django, DRF, React, Celery, Redis, JWT | CV projects; Repo `paykit/settings.py` (SimpleJWT, Celery) |
| Solo | `git log` authors → `TrixieMacharia` |
| Plans priced in KES, billing cycles | Repo `apps/subscriptions/models.py` (`price_kes`, `billing_cycle`) |
| Daraja **sandbox** | Repo: `https://sandbox.safaricom.co.ke` is the only Daraja URL in the code |
| Raw payload stored first; success activates or extends the subscription; failure queues a retry | Repo `apps/webhooks/views.py` |
| Retry after 5 min, max 3, only if the plan allows | Repo `tasks/payment_tasks.py` (`retry_failed_payment`) |
| Daily expiry and expiry-notice jobs | Repo `paykit/settings.py` `CELERY_BEAT_SCHEDULE` |
| Tenant resolved from session or JWT in middleware | Repo `apps/tenants/middleware.py` |
| Code excerpt | Repo `apps/webhooks/views.py`, shortened |
| Screenshots | Old site assets (`screenshots/paykit-1.png`, `paykit-3.png`), cropped |

### FaceGuard
| Claim | Source |
|---|---|
| Personal, solo | `git log` authors → `TrixieMacharia` |
| DeepFace Facenet512, OpenCV detector, cosine threshold 0.40 in settings | Repo `Backend/faceguard/settings.py` `FACE_RECOGNITION` |
| Blink (eye aspect ratio) and motion liveness; liveness recorded per event | Repo `Backend/recognition/liveness.py`; `access_control/models.py`; `recognition/views.py` (`liveness_pass`) |
| Zones, guard view, admin dashboard, live events over Channels, optional Redis | Repo `README.md`; `requirements.txt` (channels) |
| Alerting | Repo `Backend/zones/tasks.py` (email/SMS sending) |
| Memory and inference instability in long sessions; moving inference to a worker | Old site (FaceGuard "Known limitation") |
| 91 test functions in 4 test files: recognition 31, users 21, zones 21, security 18 | Counted per file in `Backend/tests/test_*.py` with `grep -cE '^\s*def test_'` → 31, 21, 21, 18 (total 91) |

### FinGuard screenshots
| Claim | Source |
|---|---|
| Five screens: landing features, overview, insights, savings, AI assistant | Stacy's screenshots, 2026-12-20 (localhost), browser and OS chrome cropped. Data is demo data: user "wanjiku", masked names. Alt text and captions describe only what is visible. |

### Meridian
| Claim | Source |
|---|---|
| Name, enterprise workspace, React, TypeScript, Vite | Repo `README.md`, `package.json` |
| Tailwind CSS, Framer Motion, React Router; Node server | Repo `package.json`; `server.mjs` |
| Personal project, built solo | GitHub contributors API → `Trixiemacharia` only |
| Status "Prototype"; no real account created | The app's own copy ("This is a prototype, so no real account was created", screenshot 5); seeded records in `src/data/operations.ts` |
| Five onboarding steps: account, organisation, role, workspace preferences, confirm | Repo `src/onboarding/steps.tsx`; screenshots 2, 4, 5 |
| Per-step validation, e.g. password ≥ 10 characters with a letter and a number; optional website must parse as a URL | Repo `src/lib/validation.ts` |
| Progress saved in the browser, passwords stripped | Repo `src/pages/Onboarding.tsx` (localStorage without `password`/`confirm`) |
| Copilot: local intent plan, optional model refinement, only validated intents and tools, deterministic tools over seeded records, "Offline fallback" label | Repo `README.md` "Hybrid copilot"; `src/lib/agent.ts` |
| Key read only by the Node server; 9-second timeout; offline without a key | Repo `README.md` "LLM configuration"; `server.mjs` (`setTimeout(…, 9000)`) |
| Smoke script with 10 offline scenarios | Repo `scripts/agent-smoke.mjs` (10 cases; prints "Passed 10 offline intent and execution scenarios") |
| Screenshots | Stacy's screenshots, 2026-12-20, browser chrome and the tab sidebar cropped |

## Education (`content/education.mjs`)

| Claim | Source |
|---|---|
| BSc Computer Science, Egerton University, **2026** | CV education; year from Stacy (2026-12-20: "I have graduated") |
| Fellowship, AI Salon Accelerator, 2026 | CV education |
| SOC Analyst Programme, **In progress**; provider not shown | CV education; status from Stacy (2026-12-20) |

## Removed from the old site (no source, contradicted, or confidential)

- "Open to any roles", "Junior / internship / remote / On-site" → replaced by the Brief §2.1 availability statement.
- "SOC Analyst in Training" headline → replaced by the CV title.
- Stat counters "4 Featured Projects", "7 Security Labs", "15 Public Repos" (the GitHub API returns 23 public repos).
- "Led a full migration": the CV says "engineered backend features … including database migration".
- Sentinel's previous vendor stack, an internal document name, and schema table names (confidential, Brief §0.3).
- PayKit "Django/FastAPI", "PostgreSQL" and "Dockerized" (contradicted by the repo).
- FaceGuard "Phase 2 complete", Moonlight Café "previously deployed on Render", FitTrack: these projects aren't in the CV or the brief.
- "graduating November 2026" → "2026" (CV; Stacy confirmed graduation).
- Skills with no source in the CV or a listed project: FastAPI, Next.js, Auth0, Vite (as a skill), Chart.js / Recharts, Docker, Bash.
