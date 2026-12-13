---
title: Terminus-OS
order: 2
summary: A hobby operating system project in Rust, intended to study computer systems from first principles. Early stage, with repository scaffolding only so far.
category: Operating systems / low-level engineering
language: Rust (planned)
status: Early stage, scaffolding
repo: https://github.com/Terminus-OS/Terminus-OS
flow:
  - Boot (planned)
  - Kernel initialization (planned)
  - Memory management (planned)
  - Filesystems and networking (planned)
flowCaption: Learning roadmap, not an implemented architecture.
---

## Problem

Using an operating system hides how memory, interrupts, storage and scheduling actually work.

## Motivation

To learn those mechanisms by building them, rather than only reading about them.

## Engineering objectives

Explore kernels, memory management, filesystems, networking and systems programming in Rust.

## Architecture

Not yet defined in the public repository. The diagram above is a learning roadmap.

## Major components

None implemented yet.

## Implementation decisions

None recorded yet.

## Challenges

The main open work is the first one: a minimal kernel that boots and can report what it is doing.

## Trade-offs

Still to be decided.

## Testing and validation

There is no code to test yet.

## Verified results

The repository contains the project description, licence, contribution guidelines and placeholders for the roadmap and decision log.

## Limitations

This is not a usable or production-ready operating system. No boot process, memory management, interrupt handling, scheduling, filesystem, networking or drivers are implemented in the public repository.

## Future direction

Define the roadmap, then implement boot and kernel initialization.
