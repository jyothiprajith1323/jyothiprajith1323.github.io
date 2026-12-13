---
title: Rustbound
order: 3
summary: An industrial systems simulation where players write real Rust programs, compiled to WebAssembly, to control simulated machinery.
problem: Programming games often teach an invented scripting language, so what players learn does not transfer.
category: Systems simulation / educational game
language: Rust
maturity: Prototype
statusNote: milestone 1
stack: [Rust, Bevy, Wasmi, WebAssembly, zerocopy]
repo: https://github.com/jyothiprajith1323/Rustbound
docs: https://jyothiprajith1323.github.io/Rustbound/
diagram:
  - boundary: Compiler process
    trust: true
    steps: [Player Rust code, rustc, WebAssembly module]
  - boundary: Wasm sandbox
    trust: true
    steps: [Wasmi runtime, Host functions]
  - boundary: Game process
    steps: [Simulation core, Bevy visualization]
diagramCaption: Player code is compiled by a separate rustc process into a WebAssembly module, which runs in Wasmi and reaches the simulation only through host functions. Derived from the workspace crates.
---

## Overview

Players program mining and logistics machinery in genuine Rust, so they meet real compiler diagnostics, ownership errors and move semantics.

## Problem

Invented scripting languages do not transfer. Running real Rust does, but then the game has to run player-written programs repeatably without being harmed by them.

## Current status

Prototype. The feature status file marks milestone 1 complete, with six missions from generator start-up to multi-machine sorting.

## Technical objectives

- Compile player code with the real `rustc`.
- Execute it with a bounded instruction budget.
- Keep the simulation deterministic and independent of rendering.

## Architecture

The client hands the player's source to `rustc`, targeting `wasm32-unknown-unknown` against a `no_std` firmware SDK. Wasmi executes the module. The guest talks to the host through a small C ABI using plain-old-data packets, and a headless `bevy_ecs` simulation applies the resulting commands. Bevy renders the state.

## Important components

- `rustbound_api`: the player-facing SDK.
- `rustbound_protocol`: packets shared by guest and host.
- `rustbound_compiler`: compiler subprocess and JSON diagnostics.
- `rustbound_runtime`: Wasmi instance, host functions and fuel metering.
- `rustbound_sim`: fixed 20 Hz headless simulation.
- `rustbound_client`: Bevy scene, editor and mission interface.

## Engineering decisions

- Each tick gives firmware 50,000 units of fuel, so an endless loop cannot stall the simulation.
- The simulation uses integer grid coordinates and forbids floating-point arithmetic, for repeatable results.
- Resources in transit are Rust values that must be moved, turning ownership into a game mechanic.

## Implementation challenges

Mapping compiler diagnostics back into the in-game editor, and resuming firmware that ran out of fuel part-way through a tick.

## Testing and validation

The workspace has integration tests for the protocol, compiler, runtime, simulation and client crates. The README documents 33 tests.

## Known limitations

- A prototype, not a finished game.
- The guest memory cap and the compiler memory limit are declared in code but not enforced, so it should not run untrusted code from other people.
- The compiler watchdog reports a timeout but does not terminate the process.
- An interpreter is slower than a JIT, which is acceptable at 20 ticks per second.

## Future direction

Enforce the declared resource limits, then extend missions beyond milestone 1.
