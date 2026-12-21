---
title: Terminus-OS
order: 6
onResume: false
summary: A hobby operating system project in Rust for studying computer systems from first principles. The public repository holds scaffolding only so far.
problem: Using an operating system hides how memory, interrupts, storage and scheduling actually work.
category: Operating systems / low-level engineering
language: Rust (planned)
maturity: Early-stage exploration
statusNote: no kernel code yet
stack: [Rust]
repo: https://github.com/Terminus-OS/Terminus-OS
diagram:
  - boundary: Planned first
    steps: [Boot, Kernel initialization]
  - boundary: Planned later
    steps: [Memory management, Filesystems, Networking]
diagramCaption: A conceptual learning roadmap. None of these stages is implemented.
---

## Overview

An operating-system project for learning how a computer works by building the layers, rather than only reading about them.

## Problem

Using an operating system hides how memory, interrupts, storage and scheduling work.

## Current status

- **Implemented:** project description, licence and contribution guidelines.
- **In progress:** nothing visible in the public repository.
- **Planned:** boot and kernel initialization.
- **Research objectives:** memory management, filesystems, networking and systems programming in Rust.

## Technical objectives

Explore kernels from the boot sequence upwards, in Rust.

## Architecture

Not yet defined in the public repository. The diagram is a learning roadmap, not a design.

## Important components

None implemented yet.

## Engineering decisions

None recorded yet; the decision log is a placeholder.

## Implementation challenges

The first open task is a minimal kernel that boots and can report what it is doing.

## Testing and validation

There is no code to test yet.

## Known limitations

This is not a usable operating system. No boot process, memory management, interrupt handling, scheduling, filesystem, networking or drivers are implemented.

## Future direction

Define the roadmap, then implement boot and kernel initialization.
