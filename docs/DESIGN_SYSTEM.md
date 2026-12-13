# Design system

## Color

Tokens live in `src/styles/tokens.css`. Components use tokens only.

| Token        | Light   | Dark    |
| ------------ | ------- | ------- |
| bg           | #f0f0ed | #111111 |
| surface      | #ffffff | #1b1b1b |
| surface-2    | #e6e6e2 | #252525 |
| text         | #171717 | #f5f5f2 |
| text-2       | #555550 | #c4c4c0 |
| muted        | #5f5f59 | #a0a09a |
| border       | #c7c7c2 | #383838 |
| accent       | #d71920 | #ff4148 |
| accent-hover | #b51219 | #ff6268 |

Muted light was darkened from #6b6b65 to keep a safe contrast margin on tinted surfaces.
Red marks only: current navigation, focus, status dots, the monogram dot, hover.

## Typography

- **Doto 800** (identity): hero name, case-study project name, short `h2` headings, section and
  project indices, numerals. Long headings and project names in lists stay in Space Grotesk.
  Chosen over DotGothic16 after a side-by-side render: its dots stay visible at large sizes.
- **Space Grotesk 400/600**: everything readable.
- **JetBrains Mono 400**: metadata, dates, labels, diagrams.

Sizes use `clamp()`. Latin subsets only, `font-display: swap`.

## Layout

4, 8 and 12 column grid at <640px, 640px and 1000px. Maximum width 1240px. Spacing scale
4–96px (`--s1` to `--s8`). Radii: 8–10px controls, 18px panels, 24px hero frame, pills for buttons
and tags. Mix open ruled rows with panels; not every section is a card.

## Components

Button (outline, or `.primary`), tag list, ruled rows, monogram. Icons: Lucide, 16–20px.

- **Flagship** (`ProjectList`): ruled top and bottom, text in two columns, full-width capture.
- **Secondary projects:** open columns with a top rule and large dot-matrix index, not cards.
- **Diagram:** text boxes grouped in named boundaries; a red dashed border marks a boundary that
  separates trust or process. Horizontal from 1000px, vertical below.
- **Shot:** a capture that links to its full-size file. Below 640px it shows the left part, square.

## Motion

150ms color transitions and one 350ms hero fade. Everything is disabled under
`prefers-reduced-motion`.

## Themes

Follows the system until the visitor chooses; the choice is stored in `localStorage` and applied
before first paint. Without JavaScript the system theme still applies.
