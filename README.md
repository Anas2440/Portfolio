# Anas Parekh’s portfolio

Single-page React 18 and TypeScript portfolio built with Vite and Tailwind. Section links use URL fragments. GSAP, Lenis, and the lazy Three.js hero enhance the experience where supported.

## Local development

Use Node 22 (the Netlify build version) and npm.

```sh
npm ci
npm run dev
```

## Validation

```sh
npm run build
npx tsc -b
npm run lint
git diff --check
npm audit
npm audit --omit=dev
npm run preview
```

Keep Vite's development and preview servers on loopback. Verify résumé, favicon, social image, sitemap and robots assets against the production preview. Test section fragments, keyboard navigation, reduced motion and the portal fallback in a browser.

## Netlify

The repository configuration builds with `npm run build` and publishes `dist`. No environment secrets are required. Review a deploy preview before publishing from the connected production branch. Verify the configured production hostname in Netlify and update `index.html`, `src/content/profile.ts`, `public/robots.txt`, and `public/sitemap.xml` together if primary domain settings change.

The homepage is the only routed page. Fragments such as `/#nodes` and `/#contact` need no rewrite. Unknown paths use Netlify's static `404.html`. The retired contact endpoint and old React pages are available through Git history. Published contact actions use the verified email, phone, and LinkedIn links.

Git already tracks historical `dist` output. Leave its tracking policy in place until the team confirms how older deploys are sourced. Netlify rebuilds from source with the repository configuration. To validate without replacing existing local output, build to a fresh external directory with `npm run build -- --outDir /absolute/path/to/preview`, and use the same `--outDir` with `npm run preview`.

## Content and assets

Portfolio records live in `src/content/`. Project illustrations are conceptual system diagrams. See [the media checklist](docs/PROJECT_MEDIA_CHECKLIST.md) for capture and permission requirements. The 1200 × 630 share card uses the site's existing AP portal motif. Regenerate it on macOS with `swift scripts/render-social-preview.swift`.
