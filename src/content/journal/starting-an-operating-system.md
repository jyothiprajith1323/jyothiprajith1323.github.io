---
title: Starting an operating system from scratch
description: The concepts a new kernel has to face first, and the honest state of Terminus-OS.
publishedAt: 2026-12-13
category: Development Logs
tags: [operating-systems, rust, kernel]
relatedProjects: [terminus-os]
toConfirm:
  - The learning objectives and why Terminus-OS was started.
  - Target architecture and boot method. Nothing in the repository decides them.
  - The order of the milestones below, which is a proposal and not from the repository.
  - Publication date and title.
---

## State of the project

At commit `04e70f5` the Terminus-OS repository contains a description, licence, contribution documents and placeholder roadmap and decision files. It contains no kernel code. Everything below is general operating-system background and a proposed order, not a description of something built.

## Booting

Firmware starts the machine and hands control to a bootloader, which loads the kernel and passes information such as the memory map. A first milestone is a kernel that boots in an emulator and prints one line.

## Running without a standard library

A Rust kernel is built with `no_std` and its own panic handler. There is no heap, files or threads until the kernel provides them.

## Interrupts and exceptions

The processor needs a table of handlers. Without one, a fault escalates until the machine resets, so exception handling and serial logging come early: they are how every later bug is found.

## Memory

The kernel first tracks free physical frames, then manages page tables, then builds a heap on top. Each layer depends on the one below being correct.

## Hardware abstraction

Drivers for a timer, keyboard and display are where hardware detail lives. Keeping them behind small interfaces makes a second platform possible later.

## Tooling

An emulator such as QEMU, a debugger attached to it and an automated boot test make the project workable.

## Proposed milestones

1. Boot and print over serial.
2. Exception handlers and timer interrupt.
3. Frame allocator, paging and heap.
4. Cooperative, then preemptive, scheduling.
5. A minimal filesystem.

## References

- [Terminus-OS](https://github.com/Terminus-OS/Terminus-OS)
- Philipp Oppermann, [Writing an OS in Rust](https://os.phil-opp.com/)
