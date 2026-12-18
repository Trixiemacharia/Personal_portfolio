# CLAIMS: every factual claim on the site, and its source

Source keys:
- **CV**: `STACY GATHIGIA MACHARIA - RESUME_2026.pdf`, followed by the section it comes from.
- **Brief**: the redesign brief, followed by the section number.
- **Old site**: the pre-redesign `index.html`/`script.js` at commit `68b1085`. This is source priority 3; it's used only where the CV is silent and nothing contradicts it.
- **Repo**: a public GitHub repository at the commit checked on 2026-12-18 (FinGuard `da9f036`, tracerag `ca5bc58`, PayKit `60ec12a`, FaceGuard `d22c957`), followed by the file path.

Claims with no source were removed rather than kept. The ones removed from the old site are listed at the end.

## Identity, hero, contact (`content/site.mjs`)

| Claim | Source |
|---|---|
| Name, title "Full-Stack Software Developer", Nairobi, Kenya | CV header; Brief §2.1 |
| Email `stacymacharia08@gmail.com` | CV header |
| GitHub `github.com/Trixiemacharia`, LinkedIn `linkedin.com/in/stacy-macharia-3bb908412` | CV header |
| Production origin `portfolio-eight-gamma-xfr0320nn3.vercel.app` | CV header |
| "Backend engineering · AI integration · Secure systems" | Brief §4.1 |
| Intro: Python, Django, React; M-Pesa payment integrations; identity-verification workflows for a compliance platform | CV skills; CV projects (FinGuard, PayKit); CV DeepTrack |
| "Currently building a document-grounded RAG system over NIST and OWASP security guidance" | Brief §2.4 (RAG system, in development); Repo tracerag `data/corpus/` |
| Availability statement | Brief §2.1 |
| Positioning statement | Brief §5 (draft, awaiting your confirmation) |
| Hero code sample: the transfer request with `Idempotency-Key` | Repo FinGuard `FRAUD_SYSTEM.md` ("API examples") |
| "Risk-scored inside the same database transaction before any balance changes" | Repo FinGuard `FRAUD_SYSTEM.md` ("fraud rules … run before any transfer balance change … in that same database transaction") |

## Experience (`content/experience.mjs`)

| Claim | Source |
|---|---|
| AI Salon: exact title, "AI Salon Kenya & business clients", Freelance, Sep 2026 – Present, Nairobi | CV experience |
| AI Salon bullets: internal apps (scheduling, record tracking); retail client apps; REST APIs to databases, inventory tools and payment services; Tier-2/3 support and query fixes; specifications, API guides and UAT | CV experience, rewritten without the banned words |
| DeepTrack: Backend Developer, Jul 2026 – Sep 2026, Nairobi | CV experience |
| DeepTrack bullets: Convex migration with schema, queries and authenticated endpoints; schema/type mismatches causing build failures; KYC/KYB/KYI logic and liveness-data capture; data-protection controls | CV experience |
| Ampitech: title, industrial attachment, Nairobi; OSINT; Python log cleaning; SQL cross-referencing; reports for leadership | CV experience |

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
| 91 test functions in 12 files | `find . -path ./.git -prune -o \( -name 'test_*.py' -o -name '*_test.py' -o -name 'tests.py' \) -print \| xargs grep -hE '^\s*(async )?def test_' \| wc -l` → 91; the same `find` piped to `wc -l` → 12 |

## Skills (`content/skills.mjs`)

| Claim | Source |
|---|---|
| Group membership and suggested levels | Brief §2.5, limited to skills in the CV's technical skills list or a listed project |
| Convex: Professional | CV DeepTrack |
| MySQL / MariaDB / PostgreSQL: Project | CV skills and projects; MySQL is also in the FinGuard and PayKit repos |
| Embeddings: Project; vector retrieval and reranking: Familiar | Repo tracerag (embeddings code exists; retrieval and reranking aren't built yet) |
| LLM integration with deterministic fallback: Project | Repo FinGuard `apps/assistant/language.py` |
| DeepFace / OpenCV: Project | Repo FaceGuard; CV FaceGuard |
| SIEM (Splunk, ELK, Wazuh), Burp Suite, Wireshark: Familiar | CV SOC programme; Brief §2.5 |

## Education (`content/education.mjs`)

| Claim | Source |
|---|---|
| BSc Computer Science, Egerton, Completed, coursework | CV summary and education |
| Fellowship, AI Salon Accelerator, Jun – Dec 2026, focus areas | CV education |
| SOC programme focus | CV education |
| Lab repos and one-line descriptions | Repos `splunk-ssh-bruteforce-detection-lab`, `linux-network-scan-detection`, `Icmp-traffic-analysis` (`README.md`) |

## Removed from the old site (no source, contradicted, or confidential)

- "Open to any roles", "Junior / internship / remote / On-site" → replaced by the Brief §2.1 availability statement.
- "SOC Analyst in Training" headline → replaced by the CV title.
- Stat counters "4 Featured Projects", "7 Security Labs", "15 Public Repos" (the GitHub API returns 23 public repos).
- "Led a full migration": the CV says "engineered backend features … including database migration".
- Sentinel's previous vendor stack, an internal document name, and schema table names (confidential, Brief §0.3).
- PayKit "Django/FastAPI", "PostgreSQL" and "Dockerized" (contradicted by the repo).
- FaceGuard "Phase 2 complete", Moonlight Café "previously deployed on Render", FitTrack: these projects aren't in the CV or the brief.
- "graduating November 2026" → "Completed" (CV).
- Skills with no source in the CV or a listed project: FastAPI, Next.js, Auth0, Vite (as a skill), Chart.js / Recharts, Docker, Bash.
