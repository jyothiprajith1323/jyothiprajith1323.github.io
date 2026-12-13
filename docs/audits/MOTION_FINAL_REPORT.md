# Phase 5: motion and interaction, final report

13 December 2026. All numbers are lab data from one WSL2 machine. Real-user Core Web Vitals are
not collected.

## Built

The effect inventory is in `docs/MOTION_SYSTEM.md`: page transitions with shared project titles and
screenshots, theme circle reveal, startup sequence, pointer-reactive hero mark, scroll reveal,
reading progress, current-section marker, diagram step-through, command menu, button, link and copy
states, a new 404 page and a back-to-top link.

## Choices that differ from the brief

| Brief                              | Built                                  | Reason                                                                      |
| ---------------------------------- | -------------------------------------- | --------------------------------------------------------------------------- |
| Evaluate Astro `ClientRouter`      | Native cross-document view transitions | No script lifecycle to manage; history, focus and announcements stay native |
| Canvas hero with ambient movement  | SVG and CSS, pointer only              | No frame loop, no pause control needed, same fallback                       |
| Navigation progress bar            | Not built                              | Every navigation is a document load; the browser indicator is the real one  |
| Pagefind                           | Not built                              | No article is published yet                                                 |
| Per-component diagram descriptions | Step and reset only                    | New descriptions would be unsourced claims                                  |
| Copy contact information           | Portfolio URL only                     | No contact detail is approved for publication                               |
| Image fallback, forms              | Not applicable                         | Images are built into the site; the only input is the menu filter           |

## Performance

|                                          | Before (production)         | After (local build)          |
| ---------------------------------------- | --------------------------- | ---------------------------- |
| Home mobile Lighthouse / LCP / CLS / TBT | 100 / 902 ms / 0.012 / 9 ms | 100 / 760 ms / 0.012 / 10 ms |
| Home desktop                             | 100 / 251 ms / 0 / 0 ms     | 100 / 215 ms / 0 / 0 ms      |
| Projects mobile                          | 100 / 908 ms / 0 / 1 ms     | 100 / 763 ms / 0 / 19 ms     |
| Projects desktop                         | 100 / 363 ms / 0 / 0 ms     | 100 / 412 ms / 0 / 0 ms      |
| JavaScript on home                       | 1,010 B (586 B gzipped)     | 5,025 B (2,569 B gzipped)    |

Accessibility, best practices and SEO were 100 in every run. The two columns use different servers,
so compare the scores, not the milliseconds. Median of three runs.

Interaction latency at 4x CPU slowdown, per action: theme switch 128 ms (worst), command menu 80 ms,
hero 24 to 80 ms. Hero pointer frames: p50 16.7 ms, p95 33.4 ms. One combined scripted run reported
a single 1,208 ms pointer entry; it was not reproduced in per-action reruns. INP was not measured in
the field.

## Verification

- Playwright in Chromium, Firefox and WebKit, including no-JavaScript and reduced-motion cases.
- axe: no violations in either theme.
- No horizontal overflow at 15 widths from 320 to 2560 px. No console errors.
- Flagship heading position unchanged: 935 px at 390x844, 973 px at 1440x900.
- Recordings and before/after images are in `docs/audits/screenshots/motion/`.
- Found and fixed during testing: an anchor jump left content hidden; drafts lost the contents
  marker; the first Escape did not close the command menu after typing; the search button's name
  collided with the mobile "Menu" button; the startup progress line kept animating while hidden.
- One existing theme assertion now polls, because the reveal applies the theme a frame later.

## Known limitations

- View transitions were asserted in Chromium only. Firefox and WebKit navigate correctly, but
  whether they animate was not verified.
- Reading progress is absent where `animation-timeline` is unsupported.
- No ambient hero motion. No syntax line highlighting.
- No manual screen-reader pass, no physical low-end device and no network throttling run.

## Production check

Merged as `00e651c` (PR #7) and deployed. Live Lighthouse, median of three:

| Page              | Scores       | LCP              | CLS   | TBT           |
| ----------------- | ------------ | ---------------- | ----- | ------------- |
| Home, mobile      | 100 all four | 903 ms (was 902) | 0.012 | 32 ms (was 9) |
| Home, desktop     | 100 all four | 266 ms (was 251) | 0     | 0 ms          |
| Projects, mobile  | 100 all four | 908 ms (was 908) | 0     | 6 ms          |
| Projects, desktop | 100 all four | 343 ms (was 363) | 0     | 0 ms          |

`/TermExplorer/`, `/Rustbound/` and `/resume.pdf` return 200, draft articles return 404, Ctrl+K
navigates, and there were no console errors or overflow at 390 px.
