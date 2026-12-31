# Awesome Minimalist Frameworks — site

Static site that renders the repository's `README.md` and `CONTRIBUTING.md`
with [Astro](https://astro.build/).

## Requirements

- Node.js 22.23.4 or newer (project uses Node 24 in CI)
- npm

## Commands

Run from this `page/` directory:

- `npm install` — install dependencies
- `npm run dev` — start the dev server at `http://localhost:4321`
- `npm run build` — type-check and build the static site to `./dist/`
- `npm run preview` — preview the production build locally
- `npm run astro -- --help` — get help using the Astro CLI

## Structure

```text
page/
├── public/            # static assets (logo, favicon, apple-touch-icon)
├── src/
│   ├── pages/
│   │   ├── index.astro         # renders ../../README.md
│   │   └── contributing.astro  # renders ../../CONTRIBUTING.md
│   └── styles/global.css       # shared theme (light/dark)
├── astro.config.mjs   # rewrites CONTRIBUTING.md links to /contributing/
└── package.json
```

## Notes

- The list content lives at the repository root in `README.md`; edit it there.
- `astro.config.mjs` converts relative `CONTRIBUTING.md` links to
  `contributing/` so the same README works on GitHub and on the site.
- Deploy runs automatically on pushes to `main` via GitHub Pages
  (`.github/workflows/ci-cd-astro.yml`).
