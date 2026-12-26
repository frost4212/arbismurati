# Arbis Murati Portfolio

A Vite and React portfolio using verified public work from [frost4212](https://github.com/frost4212).

## Commands

- `npm run dev` — start local development
- `npm test` — run component and data tests
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript checks
- `npm run build` — create the production build
- `npm run preview` — serve the production build locally
- `npm run e2e` — run browser checks

Portfolio claims are stored locally in `src/data/portfolio.ts`; the site does not call the GitHub API at runtime.

## Publishing

The [portfolio](https://frost4212.github.io/arbismurati/) deploys to GitHub Pages on pushes to `main`. The workflow uses the Pages URL for asset paths, canonical links, share metadata, profile JSON-LD, `robots.txt`, and `sitemap.xml`. For a manual build, `SITE_URL` can override the default HTTPS address, including the project path.

For a custom domain, verify ownership in GitHub, configure DNS, and set the domain in the repository’s Pages settings. Run the deployment workflow again to rebuild the site at the new address.
