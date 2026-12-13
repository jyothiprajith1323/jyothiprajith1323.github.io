# Interaction guidelines

## Rules

- Motion must communicate state, hierarchy or position, or confirm an action. Otherwise remove it.
- Never block input, delay content or hijack scrolling.
- Content is complete and visible without JavaScript and under reduced motion.
- State is never shown by movement or colour alone: keep a label or a live-region message.
- Use the tokens. No new durations or curves in components.
- No custom cursor, cursor trail, parallax, sound, fake terminal or fake metric.

## States

| Element       | Hover                         | Focus                | Active     | Other                                            |
| ------------- | ----------------------------- | -------------------- | ---------- | ------------------------------------------------ |
| Button        | surface or accent fill        | accent ring          | 1 px press | disabled at 50%                                  |
| Link          | underline drops, arrow nudges | accent ring          |            | external links keep the arrow icon               |
| Icon button   | darker border                 | accent ring          | scale 0.95 |                                                  |
| Nav link      | rule grows                    | accent ring          |            | current page has the red rule                    |
| Project entry | red rule across the top       | same on focus-within |            | screenshot zooms 1.5%                            |
| Copy button   | surface fill                  | accent ring          |            | Copied or Copy failed, announced                 |
| Diagram step  |                               |                      |            | outlined in red when done, inverted when current |

There are no forms on the site beyond the command menu filter.

## Command menu (search button: "Search and commands")

Ctrl+K or Cmd+K, or the search button. Arrow keys move, Enter opens, Escape closes and focus
returns. It is a native modal `dialog`. Entries are built from site data and published content, so
drafts cannot appear.

## Detail checklist

Checked: focus ring offset, 44 px targets, selection colour, both themes, phone and desktop widths,
image clipping, menu and dialog layering, print (no overlay, no hidden content, no controls).
