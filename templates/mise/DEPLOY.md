# Deploying Mise

Mise builds to plain static files (`dist/`), so it can be hosted almost anywhere —
usually for free. Pick one of the four guides below.

## Before you deploy: two settings

| Variable | Example | Purpose |
| --- | --- | --- |
| `SITE_URL` | `https://www.yourrestaurant.com` | Your public address. Used for canonical URLs, the sitemap, RSS, calendar files and social images. |
| `BASE_PATH` | `/` (default) or `/my-repo/` | Only needed if the site lives in a sub-folder, such as a GitHub Pages project site. |

Set them as environment variables in your host's dashboard, or edit the fallback
values at the top of `astro.config.mjs`. Build settings for every host:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node.js version:** 24 (22.23 or newer works)

First, put the project in your own Git repository (GitHub, GitLab or Bitbucket):

```bash
git init && git add . && git commit -m "Mise"
git remote add origin git@github.com:you/your-restaurant-site.git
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

Using Netlify Forms for private dining enquiries? Set `forms.netlify: true` in
`src/site.config.ts` — see CUSTOMIZING.md §11.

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
npx wrangler pages deploy dist --project-name your-restaurant-site
```

## Keeping events current: rebuild on a schedule

Past events move from "Coming up" to "Recently" when the site is built. If you don't
publish changes every week, schedule a daily rebuild:

- **GitHub Pages:** add a schedule to the `on:` block of the workflow:

  ```yaml
  on:
    push:
      branches: [main]
    schedule:
      - cron: '0 9 * * *'   # every day at 09:00 UTC
    workflow_dispatch:
  ```

- **Netlify / Vercel / Cloudflare Pages:** create a *build hook* (a secret URL that
  triggers a deploy) in the project settings and call it once a day from any scheduler
  — for example a scheduled GitHub Action that runs `curl -X POST <hook URL>`.

## Custom domains

Every host above supports custom domains with free HTTPS. After connecting the
domain, set `SITE_URL` to it and redeploy so canonical URLs, the sitemap and the
calendar files match.

## One-click buttons for your own README

Once your copy is in a Git repository, these buttons let colleagues deploy it in one
click (replace the repository URL):

```markdown
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/you/your-restaurant-site)
[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/nearbycoder/formwork-studio/tree/main/templates/mise)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/you/your-restaurant-site)
```

## After launch

- Submit `https://www.yourrestaurant.com/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools.
- Check your restaurant data with Google's Rich Results Test (opening hours, menus and events).
- Update Google Business Profile, Apple Business Connect and your reservation platform with
  the same name, address, phone, hours and menu links as the website.
- Share a page on social media to check the riso social image.
- Run a Lighthouse audit in Chrome DevTools — Mise scores 100 in every category out of the box.
