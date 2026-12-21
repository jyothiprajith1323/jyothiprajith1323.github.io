---
title: Zolqari (formerly Codex Advisor)
order: 5
summary: A Codex skill and terminal companion with a local routing policy that matches declared model capabilities to a task, recommends reasoning effort, plans verification and bounds escalation.
problem: A variable rename and a deadlock need very different amounts of investigation, and that choice is usually made by habit.
category: AI developer tooling / workflow automation
language: Bash, Python
maturity: Released
version: v0.2.0
stack: [Python 3.11 standard library, Bash, TOML, Codex CLI]
features:
  - Offline task classification with risk signals
  - Model and reasoning-effort recommendations
  - Verification check for every plan
  - Bounded escalation after a repeated failure
repo: https://github.com/jyothiprajith1323/zolqari
docs: https://zolqari.pages.dev/
release: https://github.com/jyothiprajith1323/zolqari/releases/tag/v0.2.0
shots:
  - src: ../../assets/projects/codex-advisor-plan.png
    alt: Terminal output of codex-advisor plan for a repeated test failure, showing a debugging classification, high risk, high recommended effort, an escalate action, a verification step and execution none.
    caption: Output of the v0.1.0 terminal companion after a correction failed. Nothing is executed and the model is not changed.
diagram:
  - boundary: Input
    steps: [$advisor or terminal, User and project TOML]
  - boundary: Offline policy
    steps: [Classify task and risk, Match confirmed models, Evaluate escalation]
  - boundary: Output
    steps: [Recommendation, Verification check]
  - boundary: Codex session
    trust: true
    steps: [You apply it with /model, Optional read-only handoff]
diagramCaption: The policy reads configuration and the task text, then prints a recommendation. Applying it stays with the user, and a handoff needs explicit authorization. Simplified from docs/architecture.md and policy.py.
---

## Overview

Zolqari (formerly Codex Advisor) helps decide how much investigation a task needs before another model turn is spent on it. It ships as an installable `advisor` skill for Codex and as a `codex-advisor` command that runs the same policy without a conversation.

## Problem

Using the strongest model and highest effort for everything wastes budget. Using too little on a concurrency or security problem wastes turns on guesses.

## Current status

Released. Version 0.2.0 adds the Zolqari launcher, configurable Economy, Quality and Conservation policies, distribution archives, an experimental native plugin and a browser routing simulation. Version 0.1.0 was published under the Codex Advisor name; the screenshot above is a historical capture of that release. Zolqari is independent and not affiliated with OpenAI. See the [v0.2.0 release notes](https://github.com/jyothiprajith1323/zolqari/blob/v0.2.0/docs/release-v0.2.0.md) and the [interactive playground](https://zolqari.pages.dev/playground/).

## Technical objectives

- Classify a task and its risk offline, from its wording and observed failures.
- Recommend only models the user has confirmed they can use.
- State how the result should be verified.
- Stop escalating at a fixed ceiling.

## Architecture

The skill and the shell launcher share one Python policy. Configuration is layered from built-in defaults, a user TOML file and a project `.codex-advisor.toml`. The terminal program produces a plan and exits, even in automatic mode.

## Important components

- **`config.py`:** validates and layers TOML, and writes user controls atomically.
- **`policy.py`:** classifies risk, sets an effort floor, matches models and evaluates escalation.
- **`integration.py`:** detects the Codex CLI and verifies managed installations.
- **`main.py`:** the terminal commands.
- **`manage.py`:** staged install, update and removal that preserves unrelated files.

## Engineering decisions

- The model registry ships empty. A global model list cannot show what one account can select, so an unconfirmed fit leaves the current model in place.
- Capability and effort floors are applied before relative cost. Cost is an ordering number with no price or quota meaning.
- For failing tests, compiler errors and unmet acceptance checks, one evidenced correction comes first, and only the same failure on the same check prompts a read-only diagnosis. New architecture or security evidence can prompt one immediately. Escalations are capped at two.
- Conflicting requirements, missing permission or a quota limit stop the process instead of escalating.
- The original writer keeps write ownership; a consulted specialist stays read-only.

## Recommendations, not model switching

Codex Advisor does not change the active model, start a model turn, read subscription limits or measure savings. You apply a recommendation with Codex's own `/model`, and check usage with `/status` or `/usage`. Automatic mode only marks a read-only handoff as eligible when the session, role configuration and user authorization all allow it.

## Installation

```sh
git clone --branch v0.2.0 https://github.com/jyothiprajith1323/zolqari.git
cd zolqari
./bin/zolqari plan 'Rename a variable'
bash scripts/install.sh --global --skill-only --dry-run
bash scripts/install.sh --global --skill-only
```

This installs the skill in `~/.agents/skills/advisor`. Persistent guidance in instruction files is opt-in, and `scripts/uninstall.sh --global` removes what was installed. The checkout launcher is `bin/zolqari`; the installed companion remains `codex-advisor` for compatibility.

## Supported commands

In the Codex composer use `$advisor` followed by an operation; in a terminal use `codex-advisor`.

- `status`, `on`, `off`, `auto`: show or change the advisory mode.
- `plan <task>`, `explain <task>`: recommend a configuration and show why.
- `models`, `budget`: show the local registry and the escalation ceiling.
- `doctor`, `help`: diagnose the installation and list operations.
- `validate` (terminal): check the configuration.

## Compatibility

Requires Bash, Python 3.11 or newer and Codex CLI 0.177.4 or newer. The project records discovery, prompt activation and removal tests with Codex CLI 0.177.4 on WSL. Linux and macOS run the offline suite in CI. The native plugin remains experimental. WSL2 provides the local Codex integration evidence; offline CI covers Linux and macOS.

## Implementation challenges

Installing into instruction files that the user also edits needs ownership checks, backups and refusal to overwrite changed files. Delegation has to fail closed when the runtime cannot confirm a read-only role.

## Testing and validation

For the historical v0.1.0 release, 21 unit tests for the policy and installer lifecycle passed when run for this page on 13 December 2026, using synthetic Codex and model fixtures. The v0.2.0 release notes document the updated distribution; this portfolio has not independently rerun the new release's tests. CI also validates the skill, checks ten simulated routing scenarios, lints the shell scripts and scans history for secrets.

## Known limitations

- Classification uses English keyword matching; `--category` overrides it.
- Model availability is declared by the user and not verified.
- The companion cannot inspect account access or remaining limits.
- No generalizable token, cost or quality savings are claimed here.

## Future direction

The release notes list more tested Codex versions and platforms, stronger classification fixtures and an opt-in integration with supported model metadata.
