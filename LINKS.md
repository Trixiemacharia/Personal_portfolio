# LINKS: every external link on the built site

Command (run from the repo root on 2026-12-20 at 14:30 UTC, branch `redesign/oxblood`):

```sh
cat index.html 404.html projects/*/index.html | grep -oE 'href="https?://[^"]+"' \
  | sed 's/href="//;s/"$//' | sort -u \
  | while read u; do echo "$(curl -s -o /dev/null -L -A 'Mozilla/5.0 (X11; Linux x86_64) Chrome/130.0 Safari/537.36' \
      -w '%{http_code}' --max-time 20 "$u") $u"; done
```

| Status | URL | Where it's used | Note |
|---|---|---|---|
| 200 | https://github.com/Trixiemacharia | Contact channel, footer, JSON-LD `sameAs` | |
| 200 | https://github.com/Trixiemacharia/https-github.com-Trixiemacharia-FinGuard | FinGuard card and case study | Works, but the repo name should be fixed (REPO_RECOMMENDATIONS §2) |
| 200 | https://github.com/Trixiemacharia/tracerag | RAG card and case study | |
| 200 | https://github.com/Trixiemacharia/PayKit | PayKit card and case study | |
| 200 | https://github.com/Trixiemacharia/FaceGuard | FaceGuard card and case study | |
| 200 | https://github.com/Trixiemacharia/Frontend-Corporate-Designs | Meridian card and case study | New in this round |
| 999 | https://www.linkedin.com/in/stacy-macharia-3bb908412 | Contact channel, footer, JSON-LD `sameAs` | **Not verified.** LinkedIn returns 999 to every automated request. The URL is copied exactly from the CV. Open it once in a browser to confirm. |
| 200 | https://portfolio-eight-gamma-xfr0320nn3.vercel.app/ | `<link rel="canonical">`, `og:url` on the home page | |
| 404 | https://portfolio-eight-gamma-xfr0320nn3.vercel.app/projects/{finguard,sentinel,tracerag,paykit,faceguard,meridian}/ | Canonical and `og:url` of each case study | **Expected until the redesign is deployed.** These pages don't exist on production yet. Re-check after promoting (DEPLOY.md §4). |

`mailto:stacymacharia08@gmail.com` (6 links on the home page) can't be requested. `tools/check.mjs` validates its format.

## Internal routes and anchors

`node tools/check.mjs` resolves every internal `href` to a file, and every `#fragment` to an `id` in the target page. Result on 2026-12-20: `Checked 8 pages and 13 deployable text files. All checks passed.`

The browser QA also checks that anchors land below the sticky header, both when the page is opened with a `#fragment` and when a nav link is clicked (QA_REPORT.md §3).

Every external link opens in a new tab with `rel="noopener noreferrer"` and a visually hidden "(opens in a new tab)" label. `tools/check.mjs` enforces this.
