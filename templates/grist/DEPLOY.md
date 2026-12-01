# Deploying Grist

Grist builds to plain static files (`dist/`), so it can be hosted almost anywhere —
usually for free. Pick one of the four guides below.

## Before you deploy: two settings

| Variable | Example | Purpose |
| --- | --- | --- |
| `SITE_URL` | `https://www.yourbrewery.com` | Your public address. Used for canonical URLs, the sitemap, RSS and social images. |
| `BASE_PATH` | `/` (default) or `/my-repo/` | Only needed if the site lives in a sub-folder, such as a GitHub Pages project site. |

Set them as environment variables in your host's dashboard, or edit the fallback
values at the top of `astro.config.mjs`. Build settings for every host:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node.js version:** 24 (22.23 or newer works)

First, put the project in your own Git repository (GitHub, GitLab or Bitbucket):

```bash
git init && git add . && git commit -m "Grist"
git remote add origin git@github.com:you/your-brewery-site.git
git push -u origin main
```

---

## GitHub Pages

The project includes `.github/workflows/deploy-github-pages.yml`.

1. Push the project to GitHub.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow from the **Actions** tab). The site is published at
   `https://<user>.github.io/<repo>/`.

The workflow fills in `SITE_URL` and `BASE_PATH` automatically. For a custom domain,
add it under **Settings → Pages → Custom domain**, then delete the two `env` lines in
the workflow (the site will be served from the domain root).

## Netlify

`netlify.toml` already contains the build settings.

1. Go to [app.netlify.com/start](https://app.netlify.com/start) and import your repository.
2. Under **Environment variables**, add `SITE_URL` (your Netlify or custom domain).
3. Deploy. `public/_headers` adds security and caching headers automatically.

Using Netlify Forms? Set `forms.netlify: true` in `src/site.config.ts` — see CUSTOMIZING.md §10.

## Vercel

`vercel.json` already contains the build settings and headers.

1. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
2. Add the `SITE_URL` environment variable.
3. Deploy.

## Cloudflare Pages & Workers Static Assets

`wrangler.jsonc` is included for **Cloudflare Workers Static Assets** (used by the one-click Cloudflare button), and `public/_headers` also works on **Cloudflare Pages**.

**Cloudflare Workers Static Assets (CLI or one-click)**

```bash
npm run build
npx wrangler deploy
```

**Cloudflare Pages — From Git (recommended)**

1. In the Cloudflare dashboard open **Workers & Pages → Create → Pages → Connect to Git**.
2. Choose your repository. Framework preset: **Astro** (build `npm run build`, output `dist`).
3. Add environment variables `SITE_URL` and `NODE_VERSION` = `24`.
4. Save and deploy. `public/_headers` is applied automatically.

**From your computer**

```bash
npm run build
npx wrangler pages deploy dist --project-name your-brewery-site
```

## Keeping the tap list and events fresh

Every host above rebuilds the site whenever you push a commit, usually in under a minute — so
updating the tap list is: edit `src/content/tap-list.yaml` (even in GitHub's web editor), commit, done.

Events move to "Past events" when the site is built after they end. To keep that list tidy
without remembering to publish, rebuild on a schedule:

- **GitHub Pages:** add a `schedule` trigger to `.github/workflows/deploy-github-pages.yml`:

  ```yaml
  on:
    push:
      branches: [main]
    schedule:
      - cron: '0 9 * * *'   # every day at 09:00 UTC
    workflow_dispatch:
  ```

- **Netlify / Vercel / Cloudflare Pages:** create a *build hook* (deploy hook) in the dashboard and
  call it once a day from any scheduler (for example a scheduled GitHub Action running
  `curl -X POST <hook-url>`).

## Custom domains

Every host above supports custom domains with free HTTPS. After connecting the
domain, set `SITE_URL` to it and redeploy so canonical URLs and the sitemap match.

## One-click buttons for your own README

Once your copy is in a Git repository, these buttons let colleagues deploy it in one
click (replace the repository URL):

```markdown
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/you/your-brewery-site)
[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/nearbycoder/formwork-studio/tree/main/templates/grist)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/you/your-brewery-site)
```

## After launch

- Submit `https://www.yourbrewery.com/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools.
- Share a page on LinkedIn to check the social image (use their Post Inspector to refresh caches).
- Run a Lighthouse audit in Chrome DevTools — Grist scores 97–100 in every category out of the box.
- The artwork files in `/art/` are SVG; every host above compresses them automatically (gzip or
  Brotli), which makes them about a quarter of their size on disk.
