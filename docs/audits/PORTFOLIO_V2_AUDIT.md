# Portfolio V2 audit

Baseline: commit `9830582`, checked 13 December 2026. Format, lint, type check, build and 120
Playwright tests passed before any change. Baseline screenshots: 10 pages, 4 sizes, 2 themes.

## External findings that did not reproduce

| Finding                                                 | What the page actually has                                                                                                                                                                                          |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Project illustrations are inline SVG data URIs          | No `<img>` and no `data:image` on any project page. Flows are HTML lists; the SVGs are Lucide icons and the monogram, all hidden from assistive technology. The one `data:` URL is the Doto font that Vite inlines. |
| Alternative text may be missing                         | There were no images.                                                                                                                                                                                               |
| Keyboard shortcut text looks like editor interface text | The matches are real prose: a flow step and an objective.                                                                                                                                                           |
| Large vertical cards cause excessive scrolling          | The projects page was 1270px tall at 1440px wide.                                                                                                                                                                   |

## Confirmed weaknesses and proposed changes

| Weakness                                                                          | Change                                                   |
| --------------------------------------------------------------------------------- | -------------------------------------------------------- |
| No authentic project imagery                                                      | Real TermExplorer capture; capture others where possible |
| Flagship lacks version, release link, technologies and image                      | New flagship panel                                       |
| Projects subtitle reads as defensive                                              | Factual introduction                                     |
| Maturity labels are free text                                                     | Fixed set of four, validated by the schema               |
| Dot-matrix type on long headings (About, Contact, Resume, project names in cards) | Sans for long headings                                   |
| Homepage projects start below the widgets                                         | Projects first, then a compact focus section             |
| Flow diagrams show no boundaries                                                  | Grouped diagrams with labelled boundaries                |

## Other facts

- Rustbound has no licence file, although its README names MIT/Apache-2.0. No licence is stated.
- ForgeCode and CodeAtlas do not exist under `jyothiprajith1323`, `prajith1323`, `Terminus-OS` or
  the other organisation checked.
- All four repositories are public and not archived. Only TermExplorer has a release.
