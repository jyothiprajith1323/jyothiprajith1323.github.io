# Motion baseline

13 December 2026, `main` at `abb6fc7`, before Phase 5. Lab data from one WSL2 machine.

## Existing motion

- One `enter` fade (350 ms) on the homepage monogram.
- `border-color` transition on secondary project entries (150 ms).
- A transition rule in `global.css` for buttons and a global `prefers-reduced-motion` reset.
- No view transitions, scroll effects, canvas or overlays.

## Measurements

Checks: type check, lint, build and tests pass.

JavaScript per page: 2 inline scripts, 1,010 bytes (586 bytes gzipped).

Lighthouse on production, median of three runs:

| Page              | Perf | A11y | Best practices | SEO | LCP    | CLS   | TBT  |
| ----------------- | ---- | ---- | -------------- | --- | ------ | ----- | ---- |
| Home, mobile      | 100  | 100  | 100            | 100 | 902 ms | 0.012 | 9 ms |
| Home, desktop     | 100  | 100  | 100            | 100 | 251 ms | 0     | 0 ms |
| Projects, mobile  | 100  | 100  | 100            | 100 | 908 ms | 0     | 1 ms |
| Projects, desktop | 100  | 100  | 100            | 100 | 363 ms | 0     | 0 ms |

Flagship heading top: 935 px at 390×844, 973 px at 1440×900. Must not get worse.

## Findings

- State feedback is limited to colour changes; the copy button changes text only.
- The 404 page is plain.
- Navigation has a static active underline and no motion.
- Long articles have a table of contents without a current-section marker.

Screenshots of every route at 390, 430 and 1440 px are in `screenshots/motion/baseline/` (not committed).
