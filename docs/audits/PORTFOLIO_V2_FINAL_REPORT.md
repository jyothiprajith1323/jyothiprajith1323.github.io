# Portfolio V2 final report

13 December 2026. Production: https://jyothiprajith1323.github.io/

Initial findings, including external claims that did not reproduce, are in
[PORTFOLIO_V2_AUDIT.md](PORTFOLIO_V2_AUDIT.md).

## Confirmed defects

The baseline weaknesses are tabled in the audit. Defects found in V2 work before release, all
fixed: the hero heading change silently not applying, "Releasedv1.1.0" without a space, captures
unreadably small on phones, clipped icon glyphs in captures, and the flagship sitting about 1.6
screens down on phones because of the decorative monogram.

## Completed and verified

### Design

- Dot matrix is now limited to identity and short headings. Long headings and project names use
  Space Grotesk.
- Projects: a ruled flagship panel for TermExplorer and three open columns for the rest.
- Homepage: projects sit directly under a shorter hero, followed by a three-column focus section
  that replaces the widget cards.
- Resume: a document layout with conventional type.

### Imagery

- Three captures of the released TermExplorer v1.1.0 binary (provenance in
  [CONTENT_VERIFICATION.md](../CONTENT_VERIFICATION.md)), served as responsive WebP.
- Diagrams for all four projects, grouped by boundary, labelled as illustrations.

### Content

- Projects introduction rewritten. Maturity uses a fixed set validated by the build.
- Case studies follow one structure. Undo depth and preview cache behaviour come from source.
- Flagship links to the v1.1.0 release.

### Codex Advisor

- Added as the fifth project with a case study and a capture of its v0.1.0 command output.
- Resume lists TermExplorer, Rustbound and Codex Advisor, with a one-page PDF generated from the
  page.

### Accessibility

- Captures have descriptive alternative text and captions; a test requires `alt` and dimensions
  on every image.
- Diagrams are real text with a written description.
- axe reports no violations on any page in either theme.

### Tests

- Format, lint, type check and build pass. 138 Playwright tests pass in Chromium, Firefox and
  WebKit. On this loaded machine, some runs had 30 s timeouts in Firefox and WebKit that passed
  with fewer workers.
- Resume prints to one A4 page.
- No horizontal overflow on 12 routes at 14 widths from 320px to 2560px.
- TermExplorer heading starts at 935px on a 390×844 phone and 973px on 1440×900, one short
  scroll. Its release link is visible without scrolling.

### Lighthouse, local build (lighthouse@13, headless Chromium, WSL2, lab data)

| Page                  | Performance | Accessibility, best practices, SEO | LCP   | CLS   | TBT      |
| --------------------- | ----------- | ---------------------------------- | ----- | ----- | -------- |
| Home, mobile          | 100         | 100                                | 0.8 s | 0.008 | 10–50 ms |
| Home, desktop         | 100         | 100                                | 0.2 s | 0     | 0 ms     |
| TermExplorer, mobile  | 100         | 100                                | 0.8 s | 0.019 | 30 ms    |
| TermExplorer, desktop | 100         | 100                                | 0.4 s | 0     | 0 ms     |

One earlier home mobile run scored 76 with 1220 ms blocking time under load; three reruns
scored 100. INP was not measured.

## Implemented but not verified

- No manual screen-reader or keyboard pass; keyboard behaviour is tested by script.
- TermExplorer test and performance figures are quoted from its repository.

## Blocked

- **Rustbound capture:** the game did not finish compiling within the 25-minute limit on this
  machine. It keeps a diagram.
- **LinkedIn, ORCID, `prajith1323`:** no authenticated access.
  - LinkedIn: add the URL under contact info and Featured.
  - ORCID: add it under websites and social links.
  - `prajith1323`: set the website field and point the bio to `jyothiprajith1323`.
- **Pinning the portfolio repository:** GitHub has no API for it. Use "Customize your pins".

## Not required, with justification

- **Terminus-OS capture:** there is no code to run.
- **ReconAI capture:** its interface would only display placeholder results.
- **ForgeCode, CodeAtlas:** not found. `systems-playground`, `rust-learning` and
  `isl-sign-translator` are not listed: scaffolding, exercises, and outside the specialization.
- **Theme and section transitions:** left out to avoid flashes and delays.

## Remaining limitations

- No Rustbound capture; no manual screen-reader pass; INP not measured.
- Four moderate `npm audit` advisories (astro, svgo, css-what) in code paths the site does not use.
- ReconAI lookup modules return placeholder data.
- Rustbound declares memory limits it does not enforce, and its compiler timeout does not kill.

## Before and after

|                   | Before                                                               | After                                                              |
| ----------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Home, desktop     | ![home at 1440px, before](screenshots/home-1440-before.webp)         | ![home at 1440px, after](screenshots/home-1440-after.webp)         |
| Home, mobile      | ![home at 390px, before](screenshots/home-390-before.webp)           | ![home at 390px, after](screenshots/home-390-after.webp)           |
| Projects, desktop | ![projects at 1440px, before](screenshots/projects-1440-before.webp) | ![projects at 1440px, after](screenshots/projects-1440-after.webp) |
| Projects, mobile  | ![projects at 390px, before](screenshots/projects-390-before.webp)   | ![projects at 390px, after](screenshots/projects-390-after.webp)   |

## Files

Changed: content schema and four case studies, `ProjectList`, `Diagram` (new), `Shot` (new),
home, projects, case study, resume and 404 pages, `global.css`, `site.ts`, tests, docs,
`src/assets/projects/`. See the pull request for the full diff.

## Deployment and profiles

- Merged as `ed0beb9aedac562effa0fdb7ef80396ac0f15d08` (pull request #2). The deploy run succeeded.
- Production on 13 December 2026: 11 pages return 200 with no broken images, console errors or
  overflow at 390px. `/TermExplorer/`, `/Rustbound/` and `/resume.pdf` return 200, and an unknown
  path returns 404. 19 external links return 200 except LinkedIn, which answers 999 to scripts.
- Production Lighthouse: home mobile 97, desktop 100; Codex Advisor 100 and 100. Accessibility,
  best practices and SEO are 100 in all four.
- GitHub profile README updated with Codex Advisor (`55139a4`). The website field already points
  at the portfolio.
- Still manual: pin `codex-advisor` and the portfolio repository; add the website on ORCID (its
  public record lists none); LinkedIn projects, website and Featured.
