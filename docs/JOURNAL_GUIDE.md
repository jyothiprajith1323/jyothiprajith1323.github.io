# Journal guide

## New article

Copy [templates/article.md](templates/article.md) to `src/content/journal/<slug>.md`. The file name
is the URL.

| Field                                             | Required | Notes                                            |
| ------------------------------------------------- | -------- | ------------------------------------------------ |
| `title`, `description`, `publishedAt`, `category` | yes      | description up to 200 characters                 |
| `updatedAt`, `tags`, `featured`                   | no       |                                                  |
| `draft`                                           | no       | defaults to `true`                               |
| `relatedProjects`                                 | no       | project file names, for example `[termexplorer]` |
| `coverImage`, `coverImageAlt`                     | no       | alt text required with an image                  |
| `diagram`, `diagramCaption`                       | no       | same shape as project diagrams                   |
| `toConfirm`                                       | no       | must be empty before publishing                  |

Categories are listed in `src/data/journal.ts`.

## Preview

```sh
DRAFTS=1 npm run build
DRAFTS=1 npm run preview
```

## Verification

- Cite `path` and commit for claims about a project. If code and README disagree, the code wins.
- Compile and run every example whose output you show. Label anything else as pseudocode.
- No performance numbers without a benchmark that can be rerun. Attribute a project's own figures.
- Separate documented behaviour from opinion.

## Writing

Use `##` and `###` headings; they build the table of contents. Give every fenced block a language
(`rust`, `c`, `python`, `sh`, `toml`, `json`, `yaml`, `ts`, `asm`, `text`). Name a source file in the
first sentence before the block. Put images beside the article in `src/assets/` with alt text. End
with a `## References` list.

## Editorial review checklist

- [ ] Every sentence is something you can defend in an interview.
- [ ] Each `toConfirm` item is answered and the text updated, then the list is emptied.
- [ ] Commit references still match the current code, or the article says which version it describes.
- [ ] Examples run as written.
- [ ] No private names, paths, keys or customer information.
- [ ] Title, description and date are right.

## Publish

Set `draft: false`, run `npm run ci`, merge to `main`. Deployment is the normal Pages workflow.
Draft files merged to `main` are readable in the public repository even though the site hides them.
