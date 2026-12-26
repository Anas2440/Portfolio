# Pocket Universe

Anas Parekh’s single-page portfolio, built with React, TypeScript and Vite. GSAP and Lenis drive desktop motion. RealityFit uses a seekable Blender render on desktop, native scrolling through stills on mobile, and a furnished-room image when reduced motion is requested.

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

Keep Vite's development and preview servers on loopback. Verify résumé, favicon, social image, sitemap and robots assets against the production preview. Test section fragments, keyboard navigation, reduced motion and RealityFit’s video fallback in a browser.

## Netlify

The repository configuration builds with `npm run build` and publishes `dist`. No environment secrets are required. Review a deploy preview before publishing from the connected production branch. Verify the configured production hostname in Netlify and update `index.html`, `src/content/profile.ts`, `public/robots.txt`, and `public/sitemap.xml` together if primary domain settings change.

The homepage is the only routed page. Fragments such as `/#nodes` and `/#contact` need no rewrite. Unknown paths use Netlify's static `404.html`. The retired contact endpoint and old React pages are available through Git history. Published contact actions use the verified email, phone, and LinkedIn links.

Git already tracks historical `dist` output. Leave its tracking policy in place until the team confirms how older deploys are sourced. Netlify rebuilds from source with the repository configuration. To validate without replacing existing local output, build to a fresh external directory with `npm run build -- --outDir /absolute/path/to/preview`, and use the same `--outDir` with `npm run preview`.

## Content and assets

Portfolio records live in `src/content/`. Add independent work and product management entries through `src/content/workshop.ts`. Commercial projects use typographic layouts pending verified screenshots. See [the media checklist](docs/PROJECT_MEDIA_CHECKLIST.md) for capture and permission requirements.

The transparent hero render uses the supplied animated avatar. RealityFit’s stills and the 24 fps video under `public/media/realityfit/` come from the approved Blender prototype. The 1200 × 630 share image is a browser capture of the homepage.
