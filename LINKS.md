# LINKS: every external link on the built site

Command (run from the repo root on 2026-12-18 at 21:22 UTC):

```sh
cat index.html 404.html projects/*/index.html | grep -oE 'href="https?://[^"]+"' \
  | sed 's/href="//;s/"$//' | sort -u \
  | while read u; do echo "$(curl -s -o /dev/null -L -A 'Mozilla/5.0 (X11; Linux x86_64) Chrome/130.0 Safari/537.36' \
      -w '%{http_code}' --max-time 20 "$u") $u"; done
```

| Status | URL | Where it's used | Note |
|---|---|---|---|
| 200 | https://github.com/Trixiemacharia | Hero, contact, JSON-LD `sameAs` | |
| 200 | https://github.com/Trixiemacharia?tab=repositories | Projects ("All repositories") | |
| 200 | https://github.com/Trixiemacharia/https-github.com-Trixiemacharia-FinGuard | FinGuard card and case study | Works, but the repo name should be fixed (REPO_RECOMMENDATIONS §2) |
| 200 | https://github.com/Trixiemacharia/tracerag | TraceRAG card and case study | |
| 200 | https://github.com/Trixiemacharia/PayKit | PayKit card and write-up | |
| 200 | https://github.com/Trixiemacharia/FaceGuard | FaceGuard card and write-up | |
| 200 | https://github.com/Trixiemacharia/splunk-ssh-bruteforce-detection-lab | Education (SOC programme) | |
| 200 | https://github.com/Trixiemacharia/linux-network-scan-detection | Education (SOC programme) | |
| 200 | https://github.com/Trixiemacharia/Icmp-traffic-analysis | Education (SOC programme) | |
| 200 | https://github.com/Trixiemacharia/Personal_portfolio | Footer ("Source on GitHub") | |
| 999 | https://www.linkedin.com/in/stacy-macharia-3bb908412 | Hero, contact, JSON-LD `sameAs` | **Not verified.** LinkedIn returns 999 to all automated requests. The URL is copied exactly from the CV. Open it once in a browser to confirm. |
| 200 | https://portfolio-eight-gamma-xfr0320nn3.vercel.app/ | `<link rel="canonical">`, `og:url` | |
| 404 | https://portfolio-eight-gamma-xfr0320nn3.vercel.app/projects/{finguard,sentinel,tracerag,paykit,faceguard}/ | Canonical and `og:url` of each case study | **Expected until the redesign is deployed.** These pages don't exist on production yet. Re-check after promoting (see DEPLOY.md). |

`mailto:stacymacharia08@gmail.com` is a mailto link, so it can't be requested. Its format is validated by `tools/check.mjs`.

## Internal routes and anchors

`node tools/check.mjs` resolves every internal `href` to a file, and every `#fragment` to an `id` in the target page. Result: **All checks passed** (see QA_REPORT.md).

Every external link has `target="_blank" rel="noopener noreferrer"` and a visually hidden "(opens in a new tab)" label. This is enforced by `tools/check.mjs`.

## Links removed from the old site

| Old link | Why |
|---|---|
| `mailto:your.email@example.com` ×3 | Placeholder |
| `href="#"` LinkedIn ×3, with `alert()` | Placeholder |
| https://github.com/Trixiemacharia/url-shortener | 200, but the repository is empty |
| Laundry-managent-system, egerton_laundry, Demo, movieApp, CRM, Moonlight-Website, Fitness_project | Projects that aren't in the CV or the brief; still reachable through "All repositories" |
| fonts.googleapis.com / fonts.gstatic.com | Fonts are now self-hosted |
