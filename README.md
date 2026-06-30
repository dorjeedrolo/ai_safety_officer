# AI Safety Officer Bhutan

An intelligent occupational health & safety assistant for Bhutan — design system, AI chat,
knowledge base, risk assessment, inspection, accident investigation, employer/inspector
dashboards, and analytics, built with React + Vite + Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
```

Output goes to `dist/`.

## Deploy to GitHub Pages

This project is pre-configured for GitHub Pages (relative `base: './'` in `vite.config.js`,
so it works correctly under `https://<username>.github.io/<repo-name>/`).

**Option A — one command, using the included `gh-pages` package:**

```bash
npm run deploy
```

This builds the app and pushes `dist/` to a `gh-pages` branch. Then in your repo's
GitHub Settings → Pages, set the source to the `gh-pages` branch.

**Option B — GitHub Actions (recommended for ongoing deploys):**

1. Push this repo to GitHub.
2. In Settings → Pages, set "Build and deployment" source to "GitHub Actions".
3. Add `.github/workflows/deploy.yml` (see below) and push — it will build and
   deploy automatically on every push to `main`.

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pages: write
      id-token: write
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - uses: actions/deploy-pages@v4
        id: deployment
```

## Project structure

```
src/
  components/ui/    Reusable design system components (Button, Card, AnswerCard, etc.)
  pages/            Landing, Chat, and all 8 module pages
  hooks/useChat.js  Chat state, streaming, persistence, voice input
  lib/              AI engine (mock logic layer), localStorage helper, class-merge util
```

## Notes

- Chat history persists in the browser via `localStorage`.
- The AI responses, knowledge base results, and analytics figures are currently mocked —
  swap `src/lib/aiEngine.js` for real API calls when ready to connect a backend.
