---
title: Ridge Browser
order: 1.2
onResume: false
summary: An experimental Rust permission broker and local browser workspace for researching scoped, human-reviewed AI-assisted workflows on synthetic data.
problem: Browser automation needs explicit permission boundaries, review and a way to stop actions safely.
category: Systems software / browser security research
language: Rust, Python
maturity: Prototype
statusNote: developer preview
stack: [Rust, MCP, Python, Chromium, HTML, JavaScript]
features:
  - Scoped session capabilities
  - Immutable proposals and replay rejection
  - Local workspace and synthetic fixtures
  - Emergency stop and revocation
repo: https://github.com/jyothiprajith1323/ridge-browser
diagram:
  - boundary: Synthetic agent session
    trust: true
    steps: [Stdio MCP request, Create draft]
  - boundary: Permission broker
    steps: [Capability check, Revision guard, Revocation]
  - boundary: Local workspace
    steps: [Synthetic fixture, Human review]
diagramCaption: Conceptual separation of the public developer-preview broker and synthetic workspace. The current MCP tools cannot control signed-in browser tabs or read the dashboard.
---

## Overview

Ridge explores authorization boundaries for AI-assisted browser workflows. The public main branch is a developer preview, with a Rust broker, local dashboard and a deliberately separate MCP adapter.

## Current status

Prototype for synthetic data. The public README describes version 0.2 as a developer preview, not a standalone browser. A native Windows shell prototype is proposed in [PR #9](https://github.com/jyothiprajith1323/ridge-browser/pull/9); live verification is incomplete.

## Architecture and engineering decisions

- Immutable proposals are revision-guarded and associated with scoped session capabilities.
- The local broker supports expiration, revocation and emergency stop.
- The dashboard and agent interface are deliberately separate.
- Browser checks use offline Chromium fixtures rather than real signed-in accounts.

## Testing and verification

The repository describes a synthetic broker demo and sandboxed browser checks. The later native Windows prototype has not been live-verified; this portfolio makes no production security claim.

## Known limitations

No standalone Chromium distribution, password migration or production automation is provided by the public main branch. Do not use the prototype with secrets or real account sessions.

## Source evidence

See the [public README](https://github.com/jyothiprajith1323/ridge-browser), [architecture](https://github.com/jyothiprajith1323/ridge-browser/blob/main/docs/architecture.md) and [security limitations](https://github.com/jyothiprajith1323/ridge-browser/blob/main/SECURITY.md).
