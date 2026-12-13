---
title: Rustbound
order: 3
summary: An industrial systems simulation where players write real Rust programs, compiled to WebAssembly, to control simulated machinery.
category: Systems simulation / educational game
language: Rust
status: Prototype, milestone 1
repo: https://github.com/jyothiprajith1323/Rustbound
docs: https://jyothiprajith1323.github.io/Rustbound/
flow:
  - Player Rust code
  - rustc
  - WebAssembly module
  - Wasmi runtime
  - Host functions
  - Simulation core
  - Bevy visualization
flowCaption: Code path from the in-game editor to the screen.
---

## Problem

Programming games often teach an invented scripting language, so what players learn does not transfer.

## Motivation

Running genuine Rust means players meet real compiler diagnostics, ownership errors and move semantics. That makes the host's job interesting: untrusted native-language programs must run repeatably without harming the game.

## Engineering objectives

- Compile player code with the real `rustc`.
- Execute it in a sandbox with a bounded instruction budget.
- Keep the simulation deterministic and independent of rendering.

## Architecture

The client writes the player's source to `rustc`, targeting `wasm32-unknown-unknown` against a `no_std` firmware SDK. Wasmi executes the module. The guest talks to the host through a small C ABI using plain-old-data packets, and a headless `bevy_ecs` simulation applies the resulting commands. Bevy renders the state.

## Major components

- `rustbound_api`: the player-facing SDK.
- `rustbound_protocol`: packets shared by guest and host.
- `rustbound_compiler`: compiler subprocess and JSON diagnostics.
- `rustbound_runtime`: Wasmi instance, host functions and fuel metering.
- `rustbound_sim`: fixed 20 Hz headless simulation.
- `rustbound_client`: Bevy scene, editor and mission interface.

## Implementation decisions

- Each tick gives firmware 50,000 units of fuel, so an endless loop cannot stall the simulation.
- The simulation uses integer grid coordinates and forbids floating-point arithmetic, for repeatable results.
- Resources in transit are modelled as Rust values that must be moved, turning ownership into a game mechanic.

## Challenges

Mapping compiler diagnostics back into the in-game editor, and resuming firmware that ran out of fuel part-way through a tick.

## Trade-offs

An interpreter is slower than a JIT, which is acceptable at 20 ticks per second and keeps fuel metering and determinism simple.

## Testing and validation

The workspace contains integration tests for the protocol, compiler, runtime, simulation and client crates. The README documents 33 tests.

## Verified results

The repository's feature status file marks milestone 1 complete, with six missions from generator start-up to multi-machine sorting.

## Limitations

- A prototype, not a finished game.
- The guest memory cap and the compiler memory limit are declared in code but not yet enforced, so it should not run untrusted code from other people.
- The compiler watchdog reports a timeout but does not yet terminate the process.

## Future direction

Enforce the declared resource limits, then extend missions beyond milestone 1.
