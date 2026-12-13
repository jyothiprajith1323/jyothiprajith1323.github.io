---
title: TermExplorer
order: 1
summary: A Linux terminal developer workstation in Rust that combines file management, rope-backed editing, an embedded PTY, Git, system monitoring and multi-format previews.
problem: Terminal development means juggling a file manager, an editor, a shell, a Git client and a monitor, each with its own keys.
category: Systems software / developer tooling
language: Rust
maturity: Released
version: v1.1.0
stack: [Rust, ratatui, Tokio, portable-pty, ropey, wasmi]
features:
  - Dual-pane explorer with FreeDesktop Trash
  - Rope-backed editor with LSP completion
  - Embedded pseudo-terminal running your shell
  - Git workbench and system monitor
repo: https://github.com/jyothiprajith1323/TermExplorer
docs: https://jyothiprajith1323.github.io/TermExplorer/
release: https://github.com/jyothiprajith1323/TermExplorer/releases/tag/v1.1.0
shots:
  - src: ../../assets/projects/termexplorer-workstation.png
    alt: TermExplorer with a file list of the src folder on the left, a syntax-highlighted preview of main.rs on the right and a terminal showing the Git log below.
    caption: Explorer, source preview and embedded terminal. TermExplorer v1.1.0 running in a 130×36 terminal with ASCII icons.
  - src: ../../assets/projects/termexplorer-editor.png
    alt: The TermExplorer code editor open on main.rs, with line numbers and Rust syntax highlighting.
    caption: The built-in editor.
  - src: ../../assets/projects/termexplorer-git.png
    alt: The TermExplorer Git workbench with Status, Diff, Branches and History tabs, showing a clean working tree.
    caption: The Git workbench on a clean working tree.
diagram:
  - boundary: Input task
    steps: [Keyboard and mouse, crossterm reader]
  - boundary: Application loop
    steps: [Tokio channel, select, State update, ratatui render]
  - boundary: Background work
    steps: [Previews and search, Editor and filesystem]
  - boundary: Child processes
    trust: true
    steps: [Shell over PTY, Language server]
diagramCaption: An input task feeds the application loop over a channel. The loop also selects over results from background work, and talks to the shell and language servers, which run as separate processes. Simplified from src/events.rs, src/app.rs, src/shell and src/editor/lsp.rs.
---

## Overview

A single keyboard-driven interface for everyday development work on Linux: browsing, editing, running commands, reviewing Git changes and watching the system.

## Problem

On a remote or minimal Linux machine, those jobs are spread across separate tools with separate keys and configuration.

## Current status

Released. Version 1.1.0 ships Debian, RPM and tarball packages for Linux x86_64 with SHA-256 checksums.

## Technical objectives

- One keyboard-driven interface for these tasks.
- Stay responsive while previews, searches and shells run.
- Do not lose user data during saves, deletes or crashes.

## Architecture

A background Tokio task reads crossterm events and sends key, mouse, resize and tick messages over a channel. The application loop selects over that channel and over results from background work, updates state and redraws with ratatui.

## Important components

- **Editor:** a `ropey` text buffer with `syntect` highlighting. Undo and redo store transactional deltas, up to 1,000 of them.
- **Language servers:** a client starts the server as a child process and speaks JSON-RPC: initialize, open, change and completion.
- **Terminal:** a real pseudo-terminal through `portable-pty`, running the user's shell.
- **Preview engine:** file types detected by magic bytes; previews for source, Markdown, images, media metadata, PDF, Office documents, CSV, JSON, archives, SQLite and hex.
- **Plugins:** WebAssembly guests executed by `wasmi`.

## Engineering decisions

- Saves write a temporary file, call `sync_all`, rename it into place and sync the parent directory.
- Cached previews are keyed by path and modification time and evicted least-recently-used, so browsing large trees does not grow memory without limit.
- Plugins run with instruction fuel and a 16 MiB linear-memory ceiling enforced by a resource limiter.
- Configuration is versioned, migrated between schema versions and backed up.

## Implementation challenges

A shell inside a TUI means forwarding input, handling output without blocking rendering and reaping child processes. Editing has to stay correct for multi-byte and wide characters.

## Testing and validation

The project's `TEST_RESULTS.md` records 114 tests passing across 24 integration suites for v1.1.0-RC2 (7 November 2026), including adversarial filesystem and plugin tests. CI runs formatting, Clippy and tests; separate workflows cover security checks and releases.

Its `PERFORMANCE.md` reports a release-profile base resident memory of 5.13 MB and 2.92 ms to traverse a 1,000-file directory. These are the project's own measurements and were not re-run for this site.

## Known limitations

- Linux only.
- Benchmark hardware is described only generically, so treat the figures as indicative.
- Several previews need optional system tools such as `ffmpeg` and `pdftotext`.
- Images are approximated with half-block characters.

## Future direction

Continued hardening, tracked in the repository's issues and changelog.
