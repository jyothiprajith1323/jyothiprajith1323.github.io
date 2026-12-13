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
