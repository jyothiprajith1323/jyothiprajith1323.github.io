---
title: Rope data structures and text editor performance
description: Strings, gap buffers, piece tables and ropes compared, and what TermExplorer's buffer actually stores.
publishedAt: 2026-12-13
category: Systems Programming
tags: [rust, data-structures, editor, unicode]
relatedProjects: [termexplorer]
toConfirm:
  - Why the buffer keeps both a line vector and a rope. Is one of them meant to be removed?
  - Whether benchmarks should be written before publishing.
  - Publication date and title.
---

Inserting one character in the middle of a large file is a small request that exposes how text is stored.

## Four representations

| Structure                      | Insert in the middle             | Main cost                            |
| ------------------------------ | -------------------------------- | ------------------------------------ |
| Contiguous string              | moves everything after it, O(n)  | copying                              |
| Gap buffer                     | O(1) at the gap                  | moving the gap when the cursor jumps |
| Piece table                    | append plus a split of one piece | pieces accumulate                    |
| Rope (balanced tree of chunks) | O(log n)                         | pointer chasing and bookkeeping      |

These are properties of the structures, not measurements of any editor.

## What TermExplorer stores

At commit `220c51f`, `src/editor/buffer.rs` holds two copies of the document: a `ropey::Rope` and a `Vec<String>` of lines. A typed character updates both: the affected line is split into graphemes and rebuilt, and the same text is inserted into the rope. `sync_rope` and `sync_lines_from_rope` rebuild one from the other.

The consequence follows from the code: memory holds the text twice, and editing a line costs time proportional to that line in addition to the rope's O(log n). Inserting a new line also shifts the line vector. The rope alone does not determine the editor's complexity.

## Unicode

A user-perceived character can be several Unicode scalar values. The buffer keeps the cursor column in graphemes, using `unicode-segmentation`, and converts to the rope's scalar index by walking the line. Deleting one visible character therefore removes the whole cluster.

## Undo and redo

Edits are recorded as deltas grouped in transactions, with the cursor before and after. Undo applies the inverse, redo applies it again, and a new edit clears the redo stack. The undo stack is limited to 1,000 transactions; when full, the oldest is removed from the front of a vector.

## Not measured

No benchmark was run for this article, so it makes no claim about speed or memory use in practice.

## References

- [`buffer.rs` at `220c51f`](https://github.com/jyothiprajith1323/TermExplorer/blob/220c51f/src/editor/buffer.rs)
- [ropey](https://docs.rs/ropey/1.6)
