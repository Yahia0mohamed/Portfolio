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

## Docker

```bash
docker build -t portfolio:local .
docker run --rm -p 8080:80 portfolio:local
# http://localhost:8080
```

The image is a multi-stage build: Node 22 builds the static export, and nginx:alpine serves `out/` on port 80. `VERSION.txt` at the site root reports the build version.

## CI/CD & hosting

`.github/workflows/main.yml` runs on every push, pull request, and manual dispatch:

1. `npm ci`, type check, lint, and `npm run build` (static export).
2. Packages `out/` into `portfolio-<run>-<sha>.zip` and `.tar.gz` (with `BUILD_INFO.txt`), with `index.html` at the archive root, and uploads them as a workflow artifact (30-day retention). On `v*` tags they are also attached to a GitHub Release.
3. Builds a versioned Docker image and publishes it to **GitHub Container Registry** (`ghcr.io/yahia0mohamed/portfolio`) for pushes and version tags (PRs build without pushing):
   - `v1.0.0` → `1.0.0`, `1.0`, `1`, `latest`, `sha-<short>`
   - `main` → `latest`, `sha-<short>`
   - pull requests → `pr-<number>` (build only)
4. If `PAT_TOKEN` is configured, a push to `main` additionally dispatches `source-updated` to `Yahia0mohamed/portfolio-Build` (optional; skipped when the secret is absent).

Run the published image anywhere Docker is available:

```bash
docker pull ghcr.io/yahia0mohamed/portfolio:1.0.0
docker run --rm -p 8080:80 ghcr.io/yahia0mohamed/portfolio:1.0.0
```

If the GHCR package is private, make it public once in the repository's **Packages** settings so it can be pulled without authentication.

To host the static files directly instead: download the artifact/zip from a run (or a Release), extract it, and upload the extracted files (`index.html`, `_next/`, `assets/`, `LOGO.jpg`, etc.) to any static host such as Netlify, Cloudflare Pages, GitHub Pages, S3, or Nginx.

Set the repository variable `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.com`) so canonical and Open Graph URLs use your deployed origin; otherwise they default to `http://localhost:3000`.
