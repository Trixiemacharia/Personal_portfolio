# Deploying the redesign

Nothing has been pushed or deployed. The work is on the local branch `redesign/oxblood`.

The site is still a **zero-config static site**: plain files served from the repo root, with no `package.json` at the root, no build command and no `vercel.json`. Vercel should need no setting changes. `.vercelignore` keeps `content/`, `tools/`, `diagrams/`, `design/`, `qa/`, the `*.md` files and the original screenshot PNGs out of the deployment.

## 0. Before you push: one check in the Vercel dashboard

Project **portfolio** → Settings → Build and Deployment:

- **Framework Preset:** Other
- **Build Command:** empty (or the override toggle off)
- **Output Directory:** empty (or the override toggle off)
- **Root Directory:** empty

If any of these is overridden, tell me what it says before you deploy. I couldn't see these settings from the repo.

## 1. Open a preview deployment

**If the Vercel project is connected to the GitHub repo** (Settings → Git shows `Trixiemacharia/Personal_portfolio`):

```sh
git push -u origin redesign/oxblood
```

Vercel builds a **preview** for any branch that isn't the production branch. The preview URL shows up in the Vercel dashboard under Deployments, and on the branch's pull request if you open one.

**If it isn't connected** (the project was linked with the CLI only):

```sh
npm i -g vercel        # once
vercel                 # from the repo root, without --prod, creates a preview
```

## 2. What to check on the preview

Open the preview URL and go through this list. Allow about 10 minutes.

1. **Home page in 10 seconds:** name, title, location, availability, and one-click GitHub, LinkedIn, Email and **CV / RESUME**.
   - **Projects:** the FinGuard and Meridian cards show screenshots; each **CASE STUDY** button opens a page with a screenshot gallery.
   - **Nav links:** click each one and check that the section heading lands just below the sticky header.
2. **CV:** downloads as `Stacy-Gathigia-Macharia-CV.pdf`, with no phone number and no references section.
3. **LinkedIn** opens your profile. It couldn't be verified automatically (LINKS.md).
4. **Deep links:** open `<preview>/projects/finguard/` directly, then refresh. It should still load. Do the same for the other five case studies.
5. **404:** open `<preview>/nope`. You should see the styled "Page not found" page.
6. **Phone:** open the home page and one case study on your phone. The menu button opens the nav. The architecture diagrams scroll sideways on small screens; that's intended.
7. **Sharing preview:** paste the preview URL into a LinkedIn or WhatsApp message draft (don't send it) to see the card. Note that `og:image` points at the production domain, so the image appears only after promotion.
8. **Lighthouse (optional):** Chrome DevTools → Lighthouse → Mobile on the preview. The local results are in QA_REPORT.md. Vercel adds compression and HTTP/2, so expect similar or better scores.

## 3. Promote to production

**Git-connected:** merge `redesign/oxblood` into `main`, through a pull request or locally:

```sh
git switch main
git merge --no-ff redesign/oxblood
git push origin main
```

Vercel deploys `main` to production.

**CLI only:** run `vercel --prod` from the repo root on the reviewed commit, or use **Promote to Production** on the preview deployment in the dashboard.

## 4. After promotion

- Re-run the link check in LINKS.md. The six `/projects/*` canonical URLs should change from 404 to 200.
- Check that `https://portfolio-eight-gamma-xfr0320nn3.vercel.app/sitemap.xml` and `/robots.txt` load.
- Optional: submit the sitemap in Google Search Console.
- If you later move to a custom domain, change `origin` in `content/site.mjs`, run `node tools/build.mjs`, and commit. The canonical URLs, OG tags, sitemap and JSON-LD all follow from that one value.

## Rolling back

In the Vercel dashboard → Deployments, pick the previous production deployment → **Promote to Production** (instant rollback). Git history is untouched, since the redesign lives in its own commits.
