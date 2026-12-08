# The Raymond Shop — North Usman Road, T. Nagar (Academic Concept)

A static editorial menswear showcase built with React, TypeScript, Vite, and Tailwind CSS for **The Raymond Shop, 136 North Usman Road, near Panagal Park, T. Nagar, Chennai 600017**.

> **Academic Concept Notice:** This project is an academic website concept and is not affiliated with or operating as an official Raymond Limited online store. No online purchases or payments are enabled; prices displayed are illustrative sample prices only.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run build
```

The static production bundle is generated in `dist/` with a relative base path (`base: './'` in `vite.config.ts`), allowing deployment at any root domain or GitHub Pages repository subpath (`https://<username>.github.io/<repository>/`).

To preview the production build locally:

```bash
npm run preview
```

## Deploying to GitHub Pages

### Option A: GitHub Actions (Recommended)

1. Push this repository to GitHub (`main` branch).
2. In your GitHub repository, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy static site to GitHub Pages

on:
  push:
    branches: ['main']
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

### Option B: Manual `dist/` Upload or `gh-pages`

1. Run `npm run build`.
2. Publish the contents of `dist/` to your `gh-pages` branch using `npx gh-pages -d dist` or upload `dist/` directly.

## Editing Sample Prices & Catalog Data

All illustrative product names, fabric compositions, colorways, and editable sample prices live in `src/data/catalog.ts`.
