---
title: Running real Rust programs inside WebAssembly
description: How Rustbound compiles player code, runs it in Wasmi with fuel metering, and which limits are not yet enforced.
publishedAt: 2026-12-13
category: Engineering Deep Dives
tags: [rust, webassembly, wasmi, sandboxing]
relatedProjects: [rustbound]
diagram:
  - boundary: Compiler process
    trust: true
    steps: [Player source, rustc, wasm module]
  - boundary: Wasm sandbox
    trust: true
    steps: [Wasmi instance, Host imports]
  - boundary: Game
    steps: [Command validation, Simulation]
diagramCaption: Source is compiled by a child rustc process. The module runs in Wasmi and can affect the game only through validated host calls.
toConfirm:
  - Whether untrusted players are ever intended to run code from others.
  - The plan for enforcing memory limits and killing a timed-out compiler.
  - Publication date and title.
---

Letting players write real Rust means running code the game did not write. Rustbound compiles it to WebAssembly and interprets it. Paths refer to commit `09c7f53`.

## Compilation

`rustbound_compiler/src/worker.rs` runs `rustc` as a child process with `--target wasm32-unknown-unknown --crate-type cdylib --edition 2024`, asks for JSON diagnostics and parses them so errors can be shown in the game.

## Execution and fuel

Each machine has a Wasmi instance with fuel metering enabled. Every 50 ms tick grants 50,000 units. The entry point is `firmware_main`, called resumably: running out of fuel suspends the program, and the next tick continues from the same place.

```rust title="rustbound_runtime/src/vm.rs (excerpt)"
self.store.set_fuel(self.config.fuel_per_tick)?;

let outcome = if let Some(invocation) = self.resumable_invocation.take() {
    invocation.resume(&mut self.store)
} else {
    // look up firmware_main, then
    main_func.call_resumable(&mut self.store, ())
};
```

A voluntary yield reuses this mechanism: `host_yield_tick` sets the remaining fuel to zero, and the flag it sets lets the tick count as completed instead of exhausted.

## The boundary

Four imports exist: query telemetry, submit a command, yield and log. The guest passes a pointer and length into its own memory. For commands the host checks for integer overflow, checks the end against the memory size, verifies a packet header and then decodes with `zerocopy`.

## Controls: implemented and not

| Control                               | State at `09c7f53`                 |
| ------------------------------------- | ---------------------------------- |
| Instruction fuel per tick             | enforced                           |
| Bounds checks on host calls           | implemented for command submission |
| Guest memory cap (`max_memory_pages`) | declared, not applied              |
| Compiler memory limit                 | declared, not applied              |
| Compiler timeout (15 s)               | reported, child process not killed |

With the last three, this is not a sandbox for hostile code. Compiling untrusted Rust is itself a risk that interpreting the output does not remove.

## References

- [Rustbound at `09c7f53`](https://github.com/jyothiprajith1323/Rustbound/tree/09c7f53/crates)
- [Wasmi](https://github.com/wasmi-labs/wasmi)
