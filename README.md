# Florin Andreas — Personal Portfolio

A fast, static one-page portfolio built with Vite, React, and TypeScript.

## Local development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Build and preview

```bash
npm run build
npm run preview
```

The production static files are written to `dist/`.

## Updating content

- **Email & profile details**: `src/data/profile.ts`
- **Case studies**: `src/data/caseStudies.ts`
- **Skills**: `src/data/skills.ts`
- **Writing**: add external posts to `WRITING_ENTRIES` in `src/data/writing.ts`
- **Blog posts**: https://florinandreas.github.io/blog
- **Open Graph / canonical URLs**: `index.html`

## Deploying

Because the output in `dist/` is plain static HTML, CSS, and JS (served from the domain root, `base: '/'` in `vite.config.ts`), it deploys without a backend:

### Vercel

1. Import this repository in Vercel.
2. Framework preset: **Vite** (Build command: `npm run build`, Output directory: `dist`).
3. Deploy.

### GitHub Pages

1. Push the repository to GitHub.
2. In **Settings → Pages**, set the source to **GitHub Actions**.
3. Pushes to `main` automatically build and deploy `dist/` via `.github/workflows/deploy.yml`.
