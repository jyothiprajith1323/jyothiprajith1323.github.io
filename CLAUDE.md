# Portfolio: jyothiprajith1323.github.io

Static Astro portfolio for Jyothi Prajith: systems software, Rust, C, Linux, developer tools.
Audience: recruiters and engineering teams. Production: https://jyothiprajith1323.github.io/

## Commands

- `npm run dev` / `npm run build` / `npm run preview`
- `npm run ci` runs everything CI runs: format check, lint, type check, build, Playwright.
- `npm run assets` regenerates the favicon and social preview from `scripts/make-assets.mjs`.
- When an AI agent launches it, `astro preview` daemonizes. Use `--ignore-lock` for a foreground server.

## Architecture

- Static output only. No backend, no React, no tracking, no external requests at runtime.
- Project entries: `src/content/projects/*.md`, schema in `src/content.config.ts`.
- Profile facts: `src/data/site.ts`. Do not repeat facts inside components.
- The only client JavaScript: theme toggle, mobile menu, print button, article copy buttons.

## Design and code rules

Read `docs/DESIGN_SYSTEM.md` before changing anything visual. In short: monochrome, red only for
emphasis, Doto for display text only, tokens instead of raw colors, no gradients, glows or
skill bars. Strict TypeScript; Prettier and ESLint must pass.

## Accessibility

WCAG 2.2 AA. 44px touch targets, visible focus, works without JavaScript, honors reduced motion.
axe must report zero violations in both themes.

## Content verification

Publish nothing that a source does not support. Record sources in `docs/CONTENT_VERIFICATION.md`.
If the source code and a README disagree, the source wins.

## Journal: editorial integrity

- Articles are drafts unless the owner approves publication. Never set `draft: false` yourself.
- No first-person experience, bug story, benchmark or discovery the owner has not confirmed.
- Project claims cite a file and commit. Run examples before quoting output; label pseudocode.
- Unconfirmed statements go in `toConfirm`. See `docs/JOURNAL_GUIDE.md`.

## Security boundaries

Never publish: private repository names or code, CraftLanee architecture or customer data, phone
numbers, email addresses (none is approved), certificate files, secrets.

## Deployment

Push to `main` deploys through GitHub Actions. See `docs/DEPLOYMENT.md`. Never force-push.

## Definition of done

`npm run ci` passes, both themes and mobile were looked at, content is sourced, and the live site
was checked after deployment.
