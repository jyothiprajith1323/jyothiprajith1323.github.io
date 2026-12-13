# Motion system

## Tokens (`src/styles/tokens.css`)

| Token                        | Value  | Use                                 |
| ---------------------------- | ------ | ----------------------------------- |
| `--t-instant`                | 90 ms  | press feedback                      |
| `--t-fast`                   | 150 ms | hover, focus, exit                  |
| `--t-std`                    | 240 ms | movement, page entry                |
| `--t-reveal`                 | 420 ms | content reveal                      |
| `--t-emph`                   | 600 ms | startup, theme reveal               |
| `--ease-in` / `--ease-out`   |        | leaving / entering                  |
| `--ease-std` / `--ease-emph` |        | moving / moving with emphasis       |
| `--ease-spring`              |        | small overshoot on a press or arrow |

Scripts read the same tokens with `getComputedStyle`. Do not write durations or curves in components.
Animate `transform` and `opacity`; colour changes are allowed on hover and focus.

## Page transitions

Native cross-document view transitions (`@view-transition` in `global.css`). Astro `ClientRouter`
was evaluated and rejected: it would require rewriting every script for client-side navigation, swap
away the theme attribute, and replace native history, scroll, focus and announcements.

Shared names must be unique on a page: `site-header`, `nav-mark`, `title-<project>`,
`shot-<project>`. Browsers without support navigate normally. The browser's own loading indicator is
the navigation progress feedback; a script-driven bar would not reflect real progress.

## Reduced motion

Transitions are only enabled under `prefers-reduced-motion: no-preference`, a global rule removes CSS
animation and transition, and every script that animates checks the same query.

## What moves

| Effect                                                                    | Where                                             | Script                           |
| ------------------------------------------------------------------------- | ------------------------------------------------- | -------------------------------- |
| Page transition, shared title and screenshot, travelling nav marker       | `global.css`, `Base`, `ProjectList`, project page | none                             |
| Theme circle reveal                                                       | `Base.astro`                                      | View Transition API              |
| Startup sequence, 800 ms                                                  | `Boot.astro`                                      | one class set before first paint |
| Hero mark: pointer swell, red grid dot, click ripple, trace draw          | `index.astro`                                     | pointer events                   |
| Scroll reveal, once, at most four steps of stagger                        | `Base.astro`                                      | `IntersectionObserver`           |
| Reading progress                                                          | `Article.astro`                                   | none (`animation-timeline`)      |
| Current section in contents                                               | `Article.astro`                                   | scroll listener                  |
| Diagram step-through                                                      | `Diagram.astro`                                   | click                            |
| Command menu entry                                                        | `Palette.astro`                                   | none for motion                  |
| Link underline and arrow, button press, card rule, copy mark, mobile menu | component styles                                  | none                             |

## Lifecycle

Every navigation is a full document load, so listeners and observers end with the page. There is no
animation frame loop and no timer that repeats. Nothing ambient runs for more than five seconds, so
no pause control is needed. The startup line repeats only while the 800 ms overlay is visible.

## Startup

Homepage only, once per session (`sessionStorage`), never under reduced motion, never without
JavaScript. It does not wait for any resource and is removed by CSS. It takes no pointer events.

## Performance budget

Lighthouse performance 95 or higher, LCP 2.5 s, CLS 0.1, no new runtime dependency, no frame loop.
Measurements are in `docs/audits/MOTION_FINAL_REPORT.md`.

## Known limitations

- The hero is SVG and CSS, not canvas, so it has no ambient motion.
- Reading progress is absent where `animation-timeline` is unsupported.
- Browsers without cross-document view transitions navigate normally.
