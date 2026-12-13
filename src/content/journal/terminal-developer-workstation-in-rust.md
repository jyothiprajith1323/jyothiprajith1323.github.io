---
title: Building a terminal developer workstation in Rust
description: How TermExplorer arranges events, state, background work and child processes in one terminal application.
publishedAt: 2026-12-13
category: Engineering Deep Dives
tags: [rust, tui, ratatui, tokio]
relatedProjects: [termexplorer]
toConfirm:
  - The reasons for combining these tools in one program.
  - Whether the central App structure is intended to stay or be split.
  - Publication date and title.
---

A terminal workstation has to read keys, redraw, search, preview files and run a shell, without any one of them freezing the others. This is how TermExplorer arranges that at commit `220c51f`.

## One loop, many sources

A Tokio task in `src/events.rs` polls crossterm with a timeout on a blocking thread. Key, mouse and resize events go into an unbounded channel; a timeout produces a tick. The application loop in `src/app.rs` waits with `tokio::select!` on that channel, on results from background work and on debounced filesystem changes.

```rust title="src/events.rs"
pub enum AppEvent {
    Key(KeyEvent),
    Mouse(MouseEvent),
    Resize(u16, u16),
    Tick,
    FsChange,
    MonitorRefresh,
    PtyOutput,
    // further variants omitted
}
```

## State and drawing

The loop owns the state, applies each event and redraws with `terminal.draw`. ratatui is immediate mode: each frame is built from the current state, so there is no widget tree to keep in sync. Below 40 by 8 cells the application shows a message instead of a broken layout.

## Slow work off the loop

Previews and directory listings run in the background and report back with a ticket. A result whose ticket is stale, because the selection has moved on, can be dropped instead of overwriting a newer view. Previews are cached by path and modification time.

## The subsystems

| Area     | Where            | Notes                                                 |
| -------- | ---------------- | ----------------------------------------------------- |
| Files    | `src/filesystem` | FreeDesktop Trash for deletes                         |
| Editor   | `src/editor`     | rope buffer, `syntect` highlighting, language servers |
| Terminal | `src/shell`      | `portable-pty` and a `vt100` screen                   |
| Git      | `src/git`        | status, diff, branches, history                       |
| Plugins  | `src/plugins`    | WebAssembly through `wasmi`                           |

## Trade-offs

A central loop that owns all state needs no locks around it, but concentrates behaviour in a large `app.rs`, more than 5,000 lines at this commit. Unbounded channels never block a producer and can grow if the consumer falls behind.

## References

- [TermExplorer source at `220c51f`](https://github.com/jyothiprajith1323/TermExplorer/tree/220c51f/src)
