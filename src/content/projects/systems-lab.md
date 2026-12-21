---
title: SYSTEMS.LAB
order: 1.3
onResume: false
summary: A structured systems-engineering curriculum that tracks 77 competencies through evidence, graded missions and reproducible progress.
problem: Learning systems engineering needs verifiable understanding rather than estimated progress or a checklist of tutorials.
category: Engineering education / verification tooling
language: Markdown and scripts
maturity: Released
version: v1.0.0
statusNote: curriculum released
stack: [Markdown, Linux toolchains, Test verification, Technical documentation]
features:
  - Eight core phases and optional specialization branches
  - Explicit prerequisites and acceptance criteria
  - Evidence-based progress calculation
  - Generated GitHub progress reports
repo: https://github.com/jyothiprajith1323/SystemsLab
release: https://github.com/jyothiprajith1323/SystemsLab/releases/tag/v1.0.0
diagram:
  - boundary: Curriculum
    steps: [Objectives, Prerequisites, Missions]
  - boundary: Evidence
    steps: [Tests, Milestones, Labelled self-assessment]
  - boundary: Verification
    steps: [Acceptance criteria, Progress calculation]
  - boundary: Public report
    steps: [Generated README, Competency status]
diagramCaption: A simplified evidence flow from curriculum missions through recorded verification to generated progress reports. The release is of the curriculum, not completed competencies.
---

## Overview

SYSTEMS.LAB is a personal engineering curriculum spanning Linux, C and memory, Unix processes, concurrency, networking, computer architecture, operating systems, Rust and observability.

## Current status

Version 1.0.0 of the curriculum is released. Learning progress is ongoing and the public repository reports the current evidence-based state; the portfolio does not estimate or back-fill completion.

## Technical objectives

- Break large subjects into prerequisites, modules and graded missions.
- State acceptance criteria and separate verified test results from self-assessment.
- Generate progress from recorded evidence.
- Give future projects reproducible milestones rather than a claim of expertise.

## Architecture and engineering decisions

Each module declares objectives, prerequisites, missions, acceptance criteria and learning resources. Progress is computed from completed missions and module weights. Optional branches do not inflate core completion.

## Testing and verification

The first mission and curriculum release are available. Competencies count only when their required evidence is recorded, and a project counts only after every milestone test passes.

## Known limitations

The curriculum release does not imply completion of the 77 competencies, or mastery of the languages and systems covered. The repository is the canonical source for current progress.

## Source evidence

See the [generated progress README and curriculum](https://github.com/jyothiprajith1323/SystemsLab) and the [v1.0.0 release](https://github.com/jyothiprajith1323/SystemsLab/releases/tag/v1.0.0).
