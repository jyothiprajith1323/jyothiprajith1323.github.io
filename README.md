# jyothiprajith1323.github.io

Personal engineering portfolio of Jyothi Prajith.
**Live:** https://jyothiprajith1323.github.io/

## Design

Industrial minimalism with dot-matrix display type: monochrome first, red used sparingly.
It is an original design, not affiliated with Nothing Technology. Details in
[docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md).

## Stack

Astro, TypeScript, plain CSS, content collections, Playwright with axe, GitHub Pages.

## Develop

Node 22.12 or newer.

```sh
npm ci
npm run dev      # local server
npm run build    # static site in dist/
npx playwright install --with-deps
npm run ci       # format, lint, type check, build, tests
```

## Edit content

- **Add a project:** create `src/content/projects/<slug>.md`. Fill the frontmatter (the build fails
  if a field is missing), write the case study sections, then run `npm run ci`.
  After changing resume content, run `npm run build && npm run resume` and commit `public/resume.pdf`.
  Put real captures in `src/assets/projects/` and list them under `shots` with `src`, `alt` and
  `caption`. Never use a mockup as a capture. Describe the architecture under `diagram`.
- **Change profile facts:** edit `src/data/site.ts`.
- Record where each new claim comes from in [docs/CONTENT_VERIFICATION.md](docs/CONTENT_VERIFICATION.md).

## Structure

```
src/content/projects/  case studies
src/data/site.ts       profile facts
src/layouts, components, pages, styles
tests/e2e/             browser, accessibility and layout tests
scripts/               asset generator
docs/                  design, architecture, verification, deployment
```

## Deploy

Pushing to `main` runs the checks and publishes to GitHub Pages. See
[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Licences

Fonts are self-hosted under the SIL Open Font License 1.1: Doto, Space Grotesk and JetBrains Mono.
Licence texts are in `public/fonts/`. Icons are from Lucide (ISC). The JP monogram is original.
