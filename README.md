# Yahia Mohamed — Portfolio

A Next.js 16 (App Router, TypeScript, Tailwind CSS v4, GSAP) static portfolio.

## Development

```bash
npm ci
npm run dev
```

## Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

`next.config.ts` uses `output: "export"`, so `npm run build` produces a fully static site in `out/` (no Node server required).

## CI/CD & hosting

`.github/workflows/main.yml` runs on every push, pull request, and manual dispatch:

1. `npm ci`, type check, lint, and `npm run build` (static export).
2. Packages `out/` into `portfolio-<run>-<sha>.zip` and `.tar.gz` (with `BUILD_INFO.txt`), with `index.html` at the archive root.
3. Uploads both archives as a workflow artifact (30-day retention), so every push/PR produces a downloadable package from the **Actions** tab.
4. On `v*` tags, also attaches the archives to a GitHub Release for long-lived downloads.
5. If `PAT_TOKEN` is configured, a push to `main` additionally dispatches `source-updated` to `Yahia0mohamed/portfolio-Build` (optional; skipped when the secret is absent).

To host anywhere: download the artifact/zip from a run (or a Release), extract it, and upload the extracted files (`index.html`, `_next/`, `assets/`, `LOGO.jpg`, etc.) to any static host such as Netlify, Cloudflare Pages, GitHub Pages, S3, or Nginx.

Set the repository variable `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.com`) so canonical and Open Graph URLs use your deployed origin; otherwise they default to `http://localhost:3000`.
