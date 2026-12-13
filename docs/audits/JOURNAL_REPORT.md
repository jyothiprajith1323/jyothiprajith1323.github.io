# Engineering journal: delivery record

13 December 2026. Pull request #5, merge `835504b5f82880d32c65f0c0b65bf322313a0b04`. Setup and
publishing rules: [JOURNAL_GUIDE.md](../JOURNAL_GUIDE.md).

## Routes

`/journal/`, `/journal/<slug>/`, `/journal/category/<category>/`, `/rss.xml`. Article and category
routes exist only for published articles.

## Drafts

All eight are in `src/content/journal/`, `draft: true`, each with a `toConfirm` list.

**Review first:**

1. `pseudo-terminals-on-linux`: the example was compiled and run; claims trace to four small files.
2. `local-model-recommendation-engine`: the policy is one file, and the routing behaviour described
   was checked against command output.

The other six were written from reading source and were not run. The Terminus-OS draft is general
background plus a proposed plan, because the repository has no kernel code.

Draft files are readable in the public repository although the site does not show them.

## Verification

- 207 Playwright tests in three browsers, including axe in both themes on every draft, overflow at
  four widths, table of contents, copy button, feed, and no draft slug or title in production output.
- Production: drafts return 404, the feed has no items, no navigation link, `/journal/` is
  `noindex` and absent from the sitemap, existing pages return 200 without console errors.
- Lighthouse on a draft, local build: performance, accessibility and best practices 100 on mobile
  and desktop; SEO 63 only because drafts are `noindex`. A local homepage run scored 88 on mobile
  under machine load; it has not been measured with published articles.

## Not built, and why

- Tag archives and search: eight articles do not justify them.
- Math rendering and highlighted code lines: no article uses them.
- MDX: diagrams come from frontmatter, so it is not needed.
- Sharing buttons: they add nothing without third-party scripts.

## Limitations

- Code language labels and copy buttons need JavaScript.
- No manual screen-reader pass.

## Design

| Index                                                  | Article                                                |
| ------------------------------------------------------ | ------------------------------------------------------ |
| ![Index, desktop](screenshots/journal/index-1440.webp) | ![Article, desktop](screenshots/journal/pty-1440.webp) |
| ![Index, mobile](screenshots/journal/index-390.webp)   | ![Article, mobile](screenshots/journal/pty-390.webp)   |
