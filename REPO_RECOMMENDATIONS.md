# REPO_RECOMMENDATIONS

These are suggestions only. None of the repositories were changed. They're ordered by how likely a recruiter is to click through from the site, and how much each fix helps.

Checked on 2026-12-18 from shallow clones of the public repos.

## 1. tracerag (linked as the TraceRAG case study)

Repo state: no README; 55 unit test functions; a good `docs/CHECKLIST.md` and ADR 001; last commit 2026-12-16; one commit.

- **Add a README.** It's the first thing anyone sees, and right now there's nothing to see. Cover:
  - One paragraph on what it is and the corpus.
  - Your checklist table (Implemented / Tested / Verified) or a link to it.
  - Setup (`pip install -e '.[dev]'`, copy `.env.example`), and `pytest -m unit`.
  - A link to `docs/decisions/`.
- **Commit in smaller steps.** The whole project landed as one commit. Future work in small, named commits (for example "chunking: measure size with embedding tokenizer") shows how you work.
- **Add CI.** A GitHub Actions workflow that runs `ruff` and `pytest -m unit` on push. Your checklist already plans a "Quality gate + CI" step, and a green badge is cheap credibility.
- **Mark the embeddings step.** The code and tests exist but the checklist says not implemented. Update whichever one is wrong so the site and the repo agree.
- **Check the corpus licensing note.** The NIST PDFs are public domain and the OWASP cheat sheets are CC BY-SA. A one-line note in the README avoids questions.

## 2. FinGuard (linked as the FinGuard case study)

Repo state: an excellent README (250 lines) and design docs; 241 backend and 41 frontend test cases; last commit 2026-12-02.

- **Rename the repository.** `https-github.com-Trixiemacharia-FinGuard` looks like a URL pasted into the name field. Rename it to `FinGuard` under Settings → General. GitHub redirects the old URL, and the portfolio link can then be updated in `content/projects.mjs`.
- **Remove the duplicate app tree.** `apps/` and `fintech/apps/` are identical (`diff -rq` returns nothing). Keep the one the settings import, and delete the other.
- **Remove committed `__pycache__/*.pyc` files** and add them to `.gitignore`.
- **Fix the database wording.** The README table says MySQL and `FRAUD_SYSTEM.md` says production uses MySQL, while the CV says PostgreSQL. Make them agree (see CONTENT_TODO #1).
- **Add CI** to run the backend `pytest` (it already runs on SQLite with in-memory layers, so no services are needed) and the frontend `npm test`.
- **Add screenshots or a short GIF** of onboarding and the fraud review flow to the README. The portfolio can reuse them too.
- **Update the stale note** in `FRAUD_SYSTEM.md` that says "This checkout has no React/Vite frontend". The frontend now exists.

## 3. PayKit (linked as a write-up)

Repo state: no root README; `paykit/requirements.txt` is **empty (0 bytes)**; 2 test functions; last commit 2026-07-24.

- **Fill `requirements.txt`** (`pip freeze > requirements.txt` from your working virtualenv). As it stands, nobody can install the backend.
- **Fix the GitHub description.** It says "FastAPI … Docker containerization, and cloud deployment", but the code is Django and has no Docker or deployment config.
- **Remove committed runtime files:** `paykit/dump.rdb` (a Redis data dump, which may contain data) and `paykit/celerybeat-schedule`. Add both to `.gitignore`.
- **Add a README** with setup, the Daraja sandbox configuration (variable names only, no secrets), and how to run the Celery worker and beat.
- **Add tests for the callback handler.** It's the most important code path and easy to test with a fixture payload: success, failure, unknown `CheckoutRequestID`, and malformed JSON.
- If C2B and RBAC exist on another branch or locally, push them. Otherwise the CV and the repo disagree (CONTENT_TODO #3–4).

## 4. FaceGuard (linked as a write-up)

Repo state: a README with setup and a "Verify" section; 91 test functions; last commit 2026-06-11.

- Add a short **"How it works"** section: the DeepFace model, the detector, the threshold and the liveness checks. That's the content of the portfolio write-up, and it belongs next to the code.
- **Document the known memory limitation** and the plan to move inference to a worker.
- Add **CI** for `python manage.py check` and `pytest`. TensorFlow makes this heavier, so consider mocking DeepFace in unit tests.

## 5. SOC lab repos (linked from Education)

`splunk-ssh-bruteforce-detection-lab`, `linux-network-scan-detection`, `Icmp-traffic-analysis`: each has a README, which is good.

- Add a **"Detection"** section with the final SPL query or rule you'd deploy, and one screenshot of the result. That's what a SOC reviewer looks for.
- `Icmp-traffic-analysis` already masks its lab IPs. Do the same in `linux-network-scan-detection`, which shows `192.168.2.x` addresses. They're private-range addresses, so this is cosmetic.

## 6. Repos to tidy or archive

- `url-shortener` is **empty** (no commits). Delete it or push the code. The old site linked to it; the new site doesn't.
- `Laundry-managent-system`: there's a typo in the name ("managent"). Rename it, or archive it together with `egerton_laundry`.
- `Demo`, `LS`, `myproject`, `my-projects`: archive these or add a one-line description, so the repository list reads as intentional.
- **Pin** FinGuard, tracerag, PayKit and FaceGuard on your GitHub profile so they match the portfolio.
- None of the repos has a **LICENSE**. Add one (MIT is common for portfolio code) if you're happy for others to reuse the code.
