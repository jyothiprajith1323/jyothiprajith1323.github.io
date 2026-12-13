---
title: Designing a deterministic simulation runtime
description: Fixed ticks, integer state, ordered systems and a separate renderer in Rustbound, with the gaps.
publishedAt: 2026-12-13
category: Engineering Deep Dives
tags: [rust, simulation, ecs, bevy]
relatedProjects: [rustbound]
toConfirm:
  - Whether replay or multiplayer is a goal that requires stronger determinism.
  - Whether the snapshot ring buffer is meant to be connected to the game.
  - Publication date and title.
---

A program that controls machines is only debuggable if the same inputs give the same result. Paths refer to commit `09c7f53`.

## Fixed timestep

The simulation advances in 50 ms steps. The client accumulates frame time and calls `step_simulation` once for each whole step (`rustbound_client/src/main.rs`), so the frame rate changes how often it draws, not how far a step moves.

```rust title="rustbound_client/src/main.rs"
game.sim_timer += time.delta_secs();
while game.sim_timer >= 0.05 {
    game.sim_timer -= 0.05;
    game.session.step_simulation();
    // mission completion check omitted
}
```

The accumulator itself is floating point. It affects when steps happen, not what a step computes.

## Ordered systems and integer state

`rustbound_sim` chains three `bevy_ecs` systems in a fixed order: firmware, drill cooling, conveyor movement. The crate documents that floating-point arithmetic is forbidden in the core, and positions are integers.

Within the firmware system, telemetry for all machines is collected first and commands are applied after every program has run, so one program does not see another's effect in the same tick.

## Where ordering is implicit

Telemetry is kept in a `BTreeMap`, ordered by machine id. Firmware execution and command application follow the ECS query iteration order, which the code does not sort. If two commands compete, the result depends on that order.

## Rendering separation

The simulation is a library without a renderer, so tests run it headless. One test steps 100 entities for 1,000 ticks and requires it to finish within 1.5 seconds; that is a regression guard, not a benchmark.

## Rewind

`snapshot.rs` provides a ring buffer of 60 snapshots. At this commit the client does not use it.

## Testing reproducibility

The tests check behaviour after a number of ticks. No test runs the same scenario twice and compares complete state, which would be the direct check of determinism.

## References

- [`rustbound_sim` at `09c7f53`](https://github.com/jyothiprajith1323/Rustbound/tree/09c7f53/crates/rustbound_sim)
