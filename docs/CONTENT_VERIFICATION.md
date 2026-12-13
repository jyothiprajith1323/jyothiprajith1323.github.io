# Content verification

Checked 13 December 2026.

## Sources

| Claim                                       | Source                                                                |
| ------------------------------------------- | --------------------------------------------------------------------- |
| Role "Systems Engineer", CraftLanee         | Owner's public GitHub profile README                                  |
| Dates, education, award, contribution areas | Owner's project brief and profile README                              |
| TermExplorer features and stack             | `Cargo.toml`, `src/`, README                                          |
| 114 tests, 24 suites                        | `TEST_RESULTS.md` (v1.1.0-RC2, 7 Nov 2026), not re-run                |
| Performance figures                         | `PERFORMANCE.md`, not re-run                                          |
| Release packages                            | GitHub release v1.1.0 assets                                          |
| Rustbound stack, fuel, milestone 1          | source, `Cargo.toml`, `FEATURE-STATUS.md`                             |
| Rustbound unenforced limits                 | `vm.rs` (memory cap never applied), `sandbox.rs` (no kill, no rlimit) |
| Terminus-OS scaffolding only                | Repository holds 8 files and no source code                           |
| ReconAI lookups are placeholders            | `modules/*.py`                                                        |
| HackerRank certificates                     | Certificate files naming the owner; verification links                |
| Udemy certificates                          | Certificate files naming the owner                                    |

## Left out

- Claims in READMEs that the code does not support (for example Rustbound's 16 MiB guest memory).
- TermExplorer "statically linked": not confirmed.
- Java and C certifications: no evidence found.
- Exact CodeSprint date: no evidence found.
- Academic scores, phone number, email address, resume PDF.
- CodeAtlas and ForgeCode (not found), IronKV (excluded by the owner).

## Rules

CraftLanee work is described as team contribution. Private repositories are never named.
Public information is limited to what appears in `src/`.
