// @ts-check
// Projects and case studies. Every statement is sourced in CLAIMS.md (CV line, brief row or repo path).
// Rules: no status, demo or metric unless sourced; omit any section with no real content.

/**
 * @typedef {'Live' | 'Complete' | 'Prototype' | 'In development'} Status
 * @typedef {'Professional' | 'Personal'} Kind
 * @typedef {{title: string, body: string, tradeoff?: string}} Decision
 * @typedef {{src: string, width: number, height: number, alt: string, caption: string}} Diagram
 * @typedef {{base: string, width: number, height: number, alt: string, caption: string}} Shot
 * @typedef {{title: string, lang: string, code: string, caption: string}} Excerpt
 *
 * @typedef {Object} Project
 * @property {string} slug
 * @property {string} name
 * @property {string} summary            One line for cards.
 * @property {Status | null} status      null = unknown, badge not shown.
 * @property {Kind} kind
 * @property {boolean} featured
 * @property {string[]} stack
 * @property {string | null} repo
 * @property {string | null} demo
 * @property {string} metaDescription
 * @property {string | null} notice      Shown at the top of the case study.
 * @property {string[]} context
 * @property {string[]} role
 * @property {Diagram | null} diagram
 * @property {string | null} diagramText Plain-text description of the diagram.
 * @property {Decision[]} decisions
 * @property {Excerpt | null} excerpt
 * @property {string[]} challenges
 * @property {string[]} testing
 * @property {{implemented: string[], inProgress: string[], planned: string[]} | null} scope
 * @property {string[]} next
 * @property {Shot[]} shots
 * @property {Object} card               Home-page card (approved reference copy). See tools/components.mjs ProjectCard.
 */

// Order of the cards on the home page (reference order).
export const cardOrder = ['finguard', 'sentinel', 'paykit', 'faceguard', 'tracerag', 'meridian'];

/** @type {Project[]} */
export const projects = [
  // ---------------------------------------------------------------- FinGuard
  {
    slug: 'finguard',
    card: {
      title: 'FinGuard',
      category: 'Fintech',
      status: 'In development',
      layout: 'wide',
      desc: 'A digital wallet and finance platform: payment workflows on M-Pesa, onboarding and verification, risk-based screening, spending categorisation and an AI financial assistant.',
      // MySQL, not PostgreSQL: fintech/settings.py uses django.db.backends.mysql (AUDIT §6 A).
      chips: ['Django REST', 'React', 'MySQL', 'Celery · Redis', 'WebSockets', 'M-Pesa Daraja'],
      // Picture slot: Stacy's screenshot of the overview (Dec 2026, browser chrome cropped). The arch flow is the fallback.
      shot: {
        base: '/assets/img/projects/finguard-overview',
        width: 1200,
        height: 645,
        alt: 'FinGuard overview for a demo user: a wallet balance of KSh 42,000.00, a security check panel and a list of recent transfers with masked names.',
      },
      arch: [
        { kind: 'in', text: 'React + Vite client' },
        { kind: 'note', text: '↓ JWT over /api/v1 · one-use WebSocket ticket' },
        { kind: 'box', text: 'Django REST + Channels on Daphne' },
        { kind: 'pair', items: ['MySQL · ledger', 'Redis · cache, channels, broker'] },
        { kind: 'dash', text: 'celery · OTP emails, M-Pesa reconciliation' },
        { kind: 'note', text: '↔ M-Pesa Daraja · STK Push and callbacks' },
      ],
      repoLabel: 'GitHub',
    },
    name: 'FinGuard',
    summary:
      'A digital wallet with identity-checked onboarding, M-Pesa deposits, transaction risk scoring and a financial assistant that never invents figures.',
    status: 'In development',
    kind: 'Personal',
    featured: true,
    stack: ['Python', 'Django', 'DRF', 'Django Channels', 'Celery', 'Redis', 'React', 'Vite', 'OpenCV', 'M-Pesa Daraja'],
    repo: 'https://github.com/Trixiemacharia/https-github.com-Trixiemacharia-FinGuard',
    demo: null,
    metaDescription:
      'FinGuard case study: a Django and React digital wallet with M-Pesa deposits, in-transaction fraud scoring, an event outbox and a tool-grounded financial assistant.',
    notice: null,
    context: [
      'FinGuard is a digital wallet for Kenyan users. People sign up, verify their phone number and email, submit a photograph and a live selfie, and are approved for a wallet. From there they can send money, top up with M-Pesa, review spending insights, manage savings and freeze their own wallet.',
      'Money movement is where mistakes are expensive, so most of the engineering effort went into making transfers safe to retry, scoring them for fraud before any balance changes, and keeping customers and analysts informed in real time without letting a notification failure affect the ledger.',
    ],
    role: [
      'Personal project, built solo. Every commit in the repository is mine.',
      'I designed and built the Django REST and Channels backend, the Celery jobs, the M-Pesa Daraja integration and the React + Vite frontend.',
    ],
    diagram: {
      src: '/assets/diagrams/finguard.svg',
      width: 1271,
      height: 395,
      alt: 'FinGuard architecture diagram. Described in the text below.',
      caption: 'Main components and request flow.',
    },
    diagramText:
      'The React and Vite frontend calls the Django REST API under /api/v1 with a JWT, and opens WebSockets to Django Channels using a short-lived one-use ticket. Both run in Django on Daphne. The API writes to a relational database and uses Redis as cache, channel layer and Celery broker. A Celery worker and beat send OTP emails, reconcile pending M-Pesa payments, run scheduled savings and purge identity images. The API starts STK Push payments with M-Pesa Daraja and receives its callbacks. It can optionally send a redacted question and a finished brief to an LLM provider.',
    decisions: [
      {
        title: 'Score every transfer inside the same database transaction',
        body: 'Transfers lock both wallet rows in primary-key order, use decimal amounts and store an idempotency key. The fraud rules run before any balance change, and the transfer writes an append-only risk assessment and audit log in the same transaction. Low scores complete, medium scores (30 and above by default) hold the funds and open a review case, and high scores (70 and above) are rejected and open an incident. Thresholds and weights are configurable.',
        tradeoff:
          'Scoring is synchronous, so a decision always exists before money moves, and a review can only settle or release funds that are already held. M-Pesa deposits don’t go through this pipeline yet.',
      },
      {
        title: 'Write notifications to an outbox and push them after commit',
        body: 'Customer and analyst events are written to a durable outbox together with the financial change, then pushed over Channels only after the transaction commits. Clients that miss a push can recover events from the API by asking for everything after the last event id they saw.',
        tradeoff:
          'A failed WebSocket push never undoes a transfer, at the cost of clients needing a recovery path, which the API provides.',
      },
      {
        title: 'Let the assistant compute nothing',
        body: 'The financial assistant answers questions with deterministic tools over the user’s own ledger data. An optional language model does exactly two things: it extracts intent from a redacted question into JSON that the backend validates, and it phrases a finished brief into prose. It never sees transaction descriptions, counterparty names or phone numbers, and it never proposes figures of its own. If the provider fails, the assistant falls back to deterministic parsing and templates.',
        tradeoff:
          'Every figure a user sees comes from deterministic code, and the assistant still works when no language provider is configured.',
      },
      {
        title: 'Credit M-Pesa deposits only from validated callbacks',
        body: 'STK Push initiation and callback handling live in the payments app, with idempotent callback confirmation. A scheduled Celery job reconciles payments that are still pending.',
      },
      {
        title: 'Authenticate WebSockets with one-use tickets',
        body: 'Clients exchange their session for a short-lived, one-use ticket before connecting. Customers only join a group derived on the server from their own account, and analyst channels need the review permission.',
      },
    ],
    excerpt: {
      title: 'A transfer request',
      lang: 'http',
      code: `POST /api/v1/wallet/transfer/
Authorization: Bearer <access-token>
Idempotency-Key: transfer-unique-client-key
Content-Type: application/json

{"beneficiary":"<beneficiary-uuid>","amount":"1250.00","description":"Invoice 42"}`,
      caption: 'From the repository’s fraud-system documentation.',
    },
    challenges: [],
    testing: [
      'The backend has 241 pytest test functions. They run against SQLite with an in-memory cache and Channels layer, so the suite doesn’t need Redis.',
      'The frontend uses Vitest and React Testing Library: 41 test cases across 6 test files.',
      'There is no CI configuration in the repository yet.',
    ],
    scope: {
      implemented: [
        'Registration, sign-in, optional MFA and Google sign-in, with an HttpOnly refresh cookie and in-memory access token',
        'Onboarding: phone and email verification, photograph and live-selfie check with OpenCV, and risk screening, with staff review when the result isn’t clear',
        'Wallet transfers with idempotency keys, beneficiaries and a ledger',
        'Fraud scoring, review cases, analyst review and live alerts',
        'M-Pesa STK Push deposits with callback handling and scheduled reconciliation',
        'Insights: spending categories, cash-flow forecasting, recurring payment detection, calendar and reports',
        'Savings, customer-controlled wallet freeze, and the financial assistant',
        'Identity photos encrypted at rest and deleted after the check',
      ],
      inProgress: [],
      planned: [
        'Pass M-Pesa deposits through the same fraud assessment pipeline as transfers',
        'An integration test for Redis outages',
        'Database-level protection for the audit log (today it is enforced at the ORM level)',
        'Production deployment: HTTPS and origin settings, monitoring and an independent security review',
      ],
    },
    next: [],
    shots: [
      {
        base: '/assets/img/projects/finguard-landing',
        width: 1200,
        height: 645,
        alt: 'FinGuard landing section headed “A wallet that works harder for you”, with six feature cards: financial management, financial assistant, digital payments, savings goals, financial intelligence and account security.',
        caption: 'The landing page’s feature overview.',
      },
      {
        base: '/assets/img/projects/finguard-overview',
        width: 1200,
        height: 645,
        alt: 'FinGuard overview for a demo user: a wallet balance of KSh 42,000.00, a security check panel and a list of recent transfers with masked names.',
        caption: 'Overview: balance, security status and recent activity, with demo data.',
      },
      {
        base: '/assets/img/projects/finguard-insights',
        width: 1200,
        height: 645,
        alt: 'FinGuard Financial Insights page for the last 30 days: totals for income, expenses, net cash flow and transactions, an income-versus-expenses bar chart and a net cash flow trend line.',
        caption: 'Insights over a reporting period, with demo data.',
      },
      {
        base: '/assets/img/projects/finguard-savings',
        width: 1200,
        height: 645,
        alt: 'FinGuard Savings page: total savings balance, available wallet balance, active goals, a “Phone upgrade” goal card with progress, and an empty automatic-savings section.',
        caption: 'Savings goals and automatic savings rules.',
      },
      {
        base: '/assets/img/projects/finguard-assistant',
        width: 1200,
        height: 645,
        alt: 'FinGuard AI assistant answering “Can I afford a 30,000 phone?”: a three-step plan marked completed, a “Not affordable” verdict, and a numbered explanation of the calculation.',
        caption: 'The assistant shows its plan and its working; the figures come from the wallet’s own records.',
      },
    ],
  },

  // ---------------------------------------------------------------- Sentinel
  {
    slug: 'sentinel',
    card: {
      title: 'Sentinel',
      category: 'Compliance',
      status: 'Professional · DeepTrack',
      layout: 'compact',
      desc: 'An enterprise compliance and identity-verification platform, built as a team. My part was the Convex schema and migration, authenticated endpoints, and the KYC and KYB workflows.',
      chips: ['Convex', 'REST', 'Identity verification'],
    },
    name: 'Sentinel',
    summary:
      'Backend work on DeepTrack’s compliance and identity-verification platform: a migration to Convex, KYC/KYB/KYI verification logic and liveness-data capture.',
    status: null,
    kind: 'Professional',
    featured: true,
    stack: ['Convex', 'KYC / KYB / KYI', 'RBAC', 'Webhooks'],
    repo: null,
    demo: null,
    metaDescription:
      'Sentinel: my backend contributions at DeepTrack Inc to a compliance and identity-verification platform, including a migration to Convex.',
    notice:
      'Professional, collaborative work at DeepTrack Inc (Jul 2026 – Sep 2026). Sentinel is a confidential product built by a team, so this page describes only my own contributions, at the level of architecture and responsibility. There is no code and there are no screenshots.',
    context: [
      'Sentinel is DeepTrack’s compliance and identity-verification platform. It verifies individuals and businesses (KYC, KYB and KYI) for client organisations, which means the backend handles confidential identity records and has to be strict about who can see them.',
    ],
    role: [
      'Backend Developer on the Sentinel team, working with the wider engineering team.',
      'Migrated the backend to Convex as the authoritative data layer: schema design, custom queries and authenticated endpoints.',
      'Built API key generation, AML and watchlist ingestion, role-based access control, and webhook delivery retries with exponential backoff.',
      'Implemented KYC, KYB and KYI verification logic and biometric liveness-data capture routines.',
      'Traced and fixed the schema and type mismatches that were causing server build failures.',
      'Applied data-protection controls to identity records as they moved through processing pipelines.',
    ],
    diagram: null,
    diagramText: null,
    decisions: [],
    excerpt: null,
    challenges: [],
    testing: [],
    scope: null,
    next: [],
    shots: [],
  },

  // ---------------------------------------------------------------- TraceRAG
  {
    slug: 'tracerag',
    card: {
      title: 'Document-grounded RAG',
      category: 'AI systems',
      status: 'In development',
      pulse: true,
      layout: 'compact',
      desc: 'Accurate retrieval over NIST and cybersecurity documentation, so that every answer can be traced back to a source passage.',
      chips: [],
      // Matches docs/CHECKLIST.md at ca5bc58 (AUDIT §6 B). Qwen 2.5 via Ollama is the stated plan (v2 brief §4.3).
      done: 'Ingestion, cleaning and chunking, checked against the source documents',
      next: 'Embeddings, hybrid retrieval and reranking, then grounded answers with Qwen 2.5 through Ollama and faithfulness evaluation',
    },
    name: 'TraceRAG',
    summary:
      'A retrieval-augmented question-answering system over NIST and OWASP security guidance, built so that every answer can be traced to a page.',
    status: 'In development',
    kind: 'Personal',
    featured: true,
    stack: ['Python', 'pypdf', 'sentence-transformers', 'Pydantic Settings', 'pytest'],
    repo: 'https://github.com/Trixiemacharia/tracerag',
    demo: null,
    metaDescription:
      'TraceRAG case study: a document-grounded RAG system over NIST and OWASP guidance, with page-accurate citations. What is built, what is planned, and why.',
    notice: null,
    context: [
      'Security guidance such as the NIST Cybersecurity Framework 2.0, NIST SP 800-61 (revisions 2 and 3) and the OWASP cheat sheets is long, and a useful answer has to say exactly where it came from. TraceRAG is my attempt at a RAG system that cites page numbers people can check.',
      'The project plans hybrid retrieval, reranking, enforced citations and a faithfulness quality gate. It is early: ingestion and chunking are built and tested, embeddings are in progress, and retrieval and generation are planned. The lists further down are kept separate on purpose.',
    ],
    role: ['Personal project, built solo.'],
    diagram: {
      src: '/assets/diagrams/tracerag.svg',
      width: 1212,
      height: 323,
      alt: 'TraceRAG pipeline diagram showing built and planned stages. Described in the text below.',
      caption: 'Solid red boxes are built, the pink dashed box is in progress, and the muted dashed boxes are planned.',
    },
    diagramText:
      'Built so far: the corpus of NIST PDFs and OWASP Markdown goes through ingestion (page labels and header/footer stripping), then token-based chunking at 500 tokens with 100 overlap. Embeddings with bge-small-en-v1.5 are in progress. Planned: a Chroma vector store, hybrid BM25 and reciprocal-rank-fusion retrieval, a cross-encoder reranker, cited answers generated with Qwen 2.5 via Ollama, and RAGAS evaluation as a quality gate.',
    decisions: [
      {
        title: 'Keep the physical page number and the printed label',
        body: 'NIST PDFs print their own page labels, and they don’t match the physical page: physical page 10 of one document is labelled “2”. Each chunk stores the physical 1-based page index, which is never renumbered, and the printed label when one is found at the page edge. A citation can then show both, for example “p. 10, printed 2”.',
      },
      {
        title: 'Strip repeated headers and footers before chunking',
        body: 'Running headers and printed page numbers were showing up in the extracted text, and repeated text pollutes both embeddings and BM25 scores. A conservative frequency heuristic removes lines that repeat at page edges.',
        tradeoff:
          'The heuristic could remove legitimate text that repeats at page edges on half or more of the pages, so documents under four text pages are left alone and the behaviour is covered by tests. This is recorded in ADR 001 in the repository.',
      },
      {
        title: 'Measure chunks in tokens with the embedding model’s tokenizer',
        body: 'Chunk size and overlap are measured in tokens, not characters, using the embedding model’s own tokenizer. The settings validator rejects an overlap that isn’t smaller than the chunk size, or a chunk that wouldn’t fit the model’s 512-token input once special tokens are reserved.',
      },
      {
        title: 'Put every tunable in one validated settings object',
        body: 'Chunking, embedding model, vector store path and retrieval depth live in a single Pydantic settings class that can be overridden with RAG_* environment variables, so nothing is hard-coded deep in the pipeline.',
      },
    ],
    excerpt: null,
    challenges: [],
    testing: [
      '55 pytest unit test functions across ingestion, chunking, page-furniture stripping, embeddings and settings. Unit tests use fakes, with no network and no real models.',
      'The repository tracks every component as Implemented, Tested and Verified separately. Ingestion is verified by hand against a real NIST page.',
      'Retrieval quality hasn’t been measured yet. A human-verified golden question set and RAGAS evaluation are planned.',
    ],
    scope: {
      implemented: [
        'Project scaffold with validated settings and structured logging',
        'Ingestion of PDF and Markdown, with physical page numbers, printed page labels and header/footer stripping',
        'Token-based chunking with configurable size and overlap',
      ],
      inProgress: ['Embeddings with sentence-transformers (bge-small-en-v1.5). Code and unit tests exist, but the step isn’t marked complete yet.'],
      planned: [
        'Chroma vector store and basic retrieval with cited answers',
        'Hybrid retrieval: BM25 combined with reciprocal rank fusion',
        'Cross-encoder reranking',
        'Citation enforcement and a LangGraph workflow',
        'Answer generation with Qwen 2.5 running locally via Ollama',
        'A human-verified golden dataset, RAGAS evaluation and a quality gate in CI',
      ],
    },
    next: [],
    shots: [],
  },

  // ---------------------------------------------------------------- PayKit
  {
    slug: 'paykit',
    card: {
      title: 'PayKit',
      category: 'Billing',
      status: 'Personal project',
      layout: 'compact',
      desc: 'Multi-tenant subscription billing: M-Pesa STK Push and callbacks, plan lifecycle, retries in Celery, and dashboards for tenants and admins.',
      chips: [],
      // apps/payments/urls.py, apps/subscriptions/services.py, tasks/payment_tasks.py (max_retries=3), repo 60ec12a
      flow: [
        { kind: 'in', text: 'POST /api/payments/stk-push/' },
        { kind: 'note', text: '↓ Daraja callback · record receipt' },
        { kind: 'box', text: 'activate_subscription()' },
        { kind: 'dash', text: 'celery · retry_failed_payment (max 3)' },
      ],
    },
    name: 'PayKit',
    summary:
      'A subscription-billing backend for Kenyan businesses: plans, M-Pesa STK Push, callback handling that keeps the raw payload, and scheduled retries and expiry.',
    status: null,
    kind: 'Personal',
    featured: false,
    stack: ['Python', 'Django', 'DRF', 'SimpleJWT', 'Celery', 'Redis', 'React', 'M-Pesa Daraja (sandbox)'],
    repo: 'https://github.com/Trixiemacharia/PayKit',
    demo: null,
    metaDescription:
      'PayKit: a Django subscription-billing platform with M-Pesa STK Push, callback logging, Celery retries and scheduled subscription expiry.',
    notice: null,
    context: [
      'PayKit lets a business sign up, pick a plan priced in Kenyan shillings, and pay for it with M-Pesa. The interesting part is the billing lifecycle after the payment prompt is sent, because the result arrives later as a callback, and sometimes it is a failure.',
    ],
    role: ['Personal project, built solo: the Django backend, Celery tasks, Daraja integration and React dashboard.'],
    diagram: {
      src: '/assets/diagrams/paykit.svg',
      width: 843,
      height: 714,
      alt: 'PayKit payment callback and subscription lifecycle diagram. Described in the text below.',
      caption: 'What happens after an STK Push is sent.',
    },
    diagramText:
      'An STK Push is sent through the Daraja sandbox and the transaction is marked pending. When the Daraja callback arrives, the raw payload is stored first. If the result code is 0, the transaction is marked successful, the M-Pesa receipt is saved, and the subscription is activated or extended. Otherwise the transaction is marked failed and a Celery task retries the payment after 5 minutes, up to 3 times, if the tenant’s plan includes retries. Separately, Celery beat runs daily jobs that expire lapsed subscriptions and notify subscriptions that are close to expiry.',
    decisions: [
      {
        title: 'Store the raw callback before parsing it',
        body: 'Every Daraja callback is saved to a webhook log before the handler reads it, so a malformed or unexpected payload can still be inspected later. The handler acknowledges every well-formed callback, and only a successful result activates or extends a subscription.',
      },
      {
        title: 'Make retries a plan feature',
        body: 'Failed payments are retried by a Celery task with a 5-minute delay and at most 3 attempts, but only when the tenant’s plan includes retries. Subscription expiry and expiry reminders run as daily Celery beat jobs.',
      },
      {
        title: 'Resolve the tenant once per request',
        body: 'A middleware resolves the tenant from the Django session (for the admin) or from the JWT (for the React dashboard) and attaches it to the request.',
      },
    ],
    excerpt: {
      title: 'Callback handling (excerpt from apps/webhooks/views.py)',
      lang: 'python',
      code: `# Save raw payload immediately
WebhookLog.objects.create(event_type="stk_callback", payload=payload)
...
if result_code == 0:
    transaction.status = "SUCCESS"
    transaction.mpesa_receipt = receipt
    transaction.save()
    activate_subscription(user=transaction.user, plan=transaction.plan,
                          transaction=transaction)
else:
    transaction.status = "FAILED"
    transaction.save()
    retry_failed_payment.apply_async(args=[str(transaction.id)],
                                     countdown=300)  # 5 minutes`,
      caption: 'Shortened from the public repository.',
    },
    challenges: [],
    testing: [],
    scope: null,
    next: [],
    shots: [
      {
        base: '/assets/img/projects/paykit-signup',
        width: 1200,
        height: 602,
        alt: 'PayKit sign-up screen with a four-step progress list (Account, Business, Plan, Pay) and a form offering Google sign-in or username, email and password.',
        caption: 'Sign-up runs through account, business, plan and payment.',
      },
      {
        base: '/assets/img/projects/paykit-dashboard',
        width: 1200,
        height: 320,
        alt: 'PayKit dashboard showing total revenue, revenue over the last 30 days, active subscriptions, failed payments and a 30-day revenue chart, from local sandbox testing.',
        caption: 'Dashboard during local sandbox testing.',
      },
    ],
  },

  // ---------------------------------------------------------------- FaceGuard
  {
    slug: 'faceguard',
    card: {
      title: 'FaceGuard',
      category: 'Security',
      status: 'Personal project',
      layout: 'compact',
      // "zones with allow and deny rules, staff roles" replaces "zones with role-based access" (AUDIT §6 G).
      desc: 'Face-recognition access control: DeepFace embeddings matched by cosine distance, zones with allow and deny rules, staff roles, and a live guard feed over WebSockets.',
      chips: [],
      // Backend/tests (repo d22c957): 31 + 21 + 21 + 18 test functions; users/models.py Role: Admin, Guard, Viewer.
      stats: [
        { n: '91', label: 'Pytest tests' },
        { n: '18', label: 'Security tests' },
        { n: '3', label: 'User roles' },
      ],
    },
    name: 'FaceGuard',
    summary:
      'Face-recognition access control with blink-based liveness checks, live guard dashboards over WebSockets, and alerting.',
    status: null,
    kind: 'Personal',
    featured: false,
    stack: ['Python', 'Django', 'DeepFace', 'OpenCV', 'Django Channels', 'Celery', 'pytest'],
    repo: 'https://github.com/Trixiemacharia/FaceGuard',
    demo: null,
    metaDescription:
      'FaceGuard: a Django face-recognition access-control system with DeepFace, blink-based liveness checks and live WebSocket dashboards.',
    notice: null,
    context: [
      'FaceGuard recognises enrolled people at an entry point, logs every access attempt per zone, and pushes events to a guard view and an admin dashboard in real time.',
    ],
    role: ['Personal project, built solo.'],
    diagram: null,
    diagramText: null,
    decisions: [
      {
        title: 'Recognition',
        body: 'DeepFace with the Facenet512 model and OpenCV face detection. A match needs a cosine distance at or below 0.40, and the thresholds live in settings rather than in code.',
      },
      {
        title: 'Liveness before access',
        body: 'A blink check based on eye aspect ratio, plus a motion check across frames. Each access event records whether liveness passed.',
      },
      {
        title: 'Real-time without polling',
        body: 'Django Channels pushes access events to the guard and admin views over WebSockets. Redis-backed Channels and Celery are optional, so the app also runs locally without Redis.',
      },
    ],
    excerpt: null,
    challenges: [
      'Long live-recognition sessions can strain memory and make inference unstable. Moving inference out of the web process into a separate worker is the fix I’d make next.',
    ],
    testing: ['91 pytest test functions across 4 test files: recognition (31), users (21), zones (21) and security (18). The README documents how to run them.'],
    scope: null,
    next: [],
    shots: [
      {
        base: '/assets/img/projects/faceguard-verify',
        width: 1200,
        height: 542,
        alt: 'FaceGuard verification screen with an access-token field, a camera preview with a face guide, and Start camera, Verify face and Stop buttons.',
        caption: 'The verification screen before the camera starts.',
      },
    ],
  },

  // ---------------------------------------------------------------- Meridian
  // Source: github.com/Trixiemacharia/Frontend-Corporate-Designs (b844bd0, Nov 2026): README, package.json,
  // src/lib/validation.ts, src/pages/Onboarding.tsx, src/lib/agent.ts, server.mjs, scripts/agent-smoke.mjs.
  // Screenshots: Stacy, Dec 2026, browser chrome cropped.
  {
    slug: 'meridian',
    card: {
      title: 'Meridian',
      category: 'Frontend',
      status: 'Prototype',
      layout: 'wide',
      desc: 'An enterprise workspace prototype in React and TypeScript: a landing page, a five-step onboarding flow with validation at every step, and a workspace copilot that answers from seeded records with allowlisted tools and falls back to offline rules when no model is available.',
      chips: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router'],
      shot: {
        base: '/assets/img/projects/meridian-hero',
        width: 1200,
        height: 647,
        alt: 'Meridian landing page: the headline “Intelligent Systems. Better Business.”, Get Started and Explore Platform buttons, and a photo of office towers with sample-data cards.',
      },
      repoLabel: 'GitHub',
    },
    name: 'Meridian',
    summary:
      'An enterprise workspace prototype: landing page, validated five-step onboarding and a copilot grounded in seeded records.',
    status: 'Prototype',
    kind: 'Personal',
    featured: false,
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'Node.js'],
    repo: 'https://github.com/Trixiemacharia/Frontend-Corporate-Designs',
    demo: null,
    metaDescription:
      'Meridian case study: a React and TypeScript enterprise workspace prototype with validated multi-step onboarding and a copilot that uses allowlisted tools over seeded records.',
    notice: null,
    context: [
      'Meridian is a prototype of an enterprise operations product. Visitors land on a marketing page, create a workspace through a five-step onboarding flow, and arrive in a workspace where a copilot answers questions about site budgets.',
      'It is a frontend prototype: no real account is created, and the workspace runs on seeded site records rather than a live backend.',
    ],
    role: ['Personal project, built solo: design, React and TypeScript frontend, and the small Node server for the optional model endpoint.'],
    diagram: null,
    diagramText: null,
    decisions: [
      {
        title: 'Validate each onboarding step before moving on',
        body: 'The five steps are account, organisation, role, workspace preferences and confirmation. Each step has its own validation rules with a plain message per field, such as a password of at least 10 characters with a letter and a number, or an optional website that must parse as a URL.',
        tradeoff: 'Progress is saved in the browser so a refresh does not lose it, but the password fields are stripped before saving.',
      },
      {
        title: 'Let the copilot run only allowlisted tools',
        body: 'The copilot shows a local intent plan straight away. An optional model may refine the intent, but only validated intent and tool names are accepted, and the browser runs deterministic tools over the seeded records to produce the answer, the citations and any draft messages.',
        tradeoff: 'If the model is unavailable, times out, returns invalid JSON or is rate limited, the deterministic classifier carries on and the panel labels the answer “Offline fallback”.',
      },
      {
        title: 'Keep the model key on the server',
        body: 'The API key is read only by a small Node server, never by the Vite client bundle, and provider requests time out after nine seconds. Without a key, the copilot runs entirely offline.',
      },
    ],
    excerpt: null,
    challenges: [],
    testing: ['A smoke script runs 10 offline intent and execution scenarios against the copilot, including comparisons, drafts, follow-ups and an out-of-scope question.'],
    scope: null,
    next: [],
    shots: [
      {
        base: '/assets/img/projects/meridian-hero',
        width: 1200,
        height: 647,
        alt: 'Meridian landing page: the headline “Intelligent Systems. Better Business.”, Get Started and Explore Platform buttons, and a photo of office towers with sample-data cards.',
        caption: 'The landing page.',
      },
      {
        base: '/assets/img/projects/meridian-capabilities',
        width: 1200,
        height: 647,
        alt: 'Meridian capabilities: four cards for enterprise operations, workforce management, business intelligence, and security and compliance, above a “Why choose us” section.',
        caption: 'Capabilities and the “Why choose us” section.',
      },
      {
        base: '/assets/img/projects/meridian-account',
        width: 1200,
        height: 718,
        alt: 'Meridian onboarding, step 1 of 5: a “Create your account” form with full name, work email, password and confirm password, beside a step list.',
        caption: 'Onboarding step 1: account details.',
      },
      {
        base: '/assets/img/projects/meridian-role',
        width: 1200,
        height: 647,
        alt: 'Meridian onboarding, step 3 of 5: “Your role” with six options (Executive, Administrator, Operations, Finance, Human Resources, Other) and Back and Continue buttons.',
        caption: 'Onboarding step 3: choosing a role.',
      },
      {
        base: '/assets/img/projects/meridian-ready',
        width: 1200,
        height: 647,
        alt: 'Meridian onboarding complete: all five steps ticked and a confirmation card saying the workspace is ready.',
        caption: 'Confirmation: a prototype, so no real account is created.',
      },
    ],
  },
];
