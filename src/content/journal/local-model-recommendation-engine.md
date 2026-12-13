---
title: Designing a local model recommendation engine
description: How Codex Advisor classifies a task, picks an effort level, chooses among declared models and decides when to stop, without calling a model.
publishedAt: 2026-12-13
category: Engineering Deep Dives
tags: [codex, python, developer-tooling]
relatedProjects: [codex-advisor]
diagram:
  - boundary: Input
    steps: [Task text, Observed event, TOML settings]
  - boundary: Policy
    steps: [Classify, Set effort floor, Match model, Decide next action]
  - boundary: Output
    steps: [Recommendation, Verification check]
diagramCaption: One pure decision function takes the task, what has been observed and the settings, and returns a plan. It executes nothing.
toConfirm:
  - The motivation in the introduction matches why the project was built.
  - Whether keyword matching is a permanent choice or a first version.
  - Publication date and title.
---

Choosing how much reasoning to spend on a task is a decision, and it is usually made by habit. Codex Advisor writes that decision down as a small offline program. All claims here refer to commit `73ba215`; the policy is in `skills/advisor/scripts/policy.py`.

## Classification by rules

The task text is matched against one regular expression per category. The first match in this order sets the category: security, architecture, debugging, verification, complex, moderate, routine, trivial. Text that matches nothing is routine.

A score then adjusts for size:

| Contribution                                                                              | Points |
| ----------------------------------------------------------------------------------------- | ------ |
| trivial                                                                                   | 0      |
| routine                                                                                   | 1      |
| moderate, verification                                                                    | 2      |
| any other category                                                                        | 4      |
| each extra component word (frontend, backend, database, client, server, worker, api, cli) | 1      |
| objective longer than 2,000 characters                                                    | 1      |

Security, architecture, debugging and complex work are high risk and always count as complex. Otherwise a score of 4 is complex and 2 is moderate, and both thresholds are configurable.

The effect of components is visible in one command. "Unit test" alone is routine, but two components raise it to moderate:

```sh
codex-advisor plan 'Fix the failing unit test in the api client'
```

```text
category routine, complexity moderate, risk medium, score 2, effort medium, action start
```

The output above is condensed from the JSON the command prints.

Rules are easy to inspect and test, and need no network. The cost is that they read words, not meaning, and only in English. `--category` lets the caller overrule them.

## A registry that starts empty

The tool does not ship a list of models. A published model name says nothing about what a particular account can select, so users declare their own models with a capability from 1 to 3, a relative cost from 1 to 100, supported efforts and an availability.

Matching filters first and ranks second:

1. Keep models marked `confirmed` with enough capability, tool support and context.
2. Keep those that support an effort at or above the required floor.
3. Pick the lowest relative cost, then the lowest effort, then a category match.

If nothing qualifies, the current model is kept and only an effort level is suggested. The cost number orders candidates and has no price or quota meaning.

## Bounded escalation

What happened last matters as much as what the task says. The caller reports it with `--event`:

| Observation                                                | Action                              |
| ---------------------------------------------------------- | ----------------------------------- |
| first test, compiler, implementation or acceptance failure | correct once, rerun the same check  |
| still failing after a correction, different cause          | stop and establish the cause        |
| same failure after a correction                            | escalate to one read-only diagnosis |
| new architecture or security evidence                      | escalate without a prior correction |
| conflicting requirements, environment, permission or quota | stop                                |

`max_escalations` accepts 0 to 2, so the chain cannot grow without limit. The rule about "same failure" is the important one: a different error means the correction changed something, and spending more effort before understanding it is a guess.

## Verification is part of the answer

Every plan includes the check that would show the work is done. A trivial change asks for the diff and the smallest relevant check. A debugging task asks for a reproduction, one falsifiable hypothesis and a rerun of the same check.

## Recommendation is not switching

The result carries `"execution": "none"`. The program does not change the active model, start a model turn or read account limits. A person applies the suggestion with Codex's `/model` command. The skill may mark a read-only handoff as eligible only in automatic mode, when the running session exposes delegation and a matching role is configured, and it still requires authorization.

## Privacy

The policy imports only the Python standard library and makes no network calls. According to the project's README it sends no telemetry and stores no task history; optional diagnostics print category, risk and action to standard error.

## What is not known

There is no measurement showing that following these recommendations saves tokens or improves results. The repository has unit tests and ten simulated routing scenarios, which show that the policy does what it says, not that the policy is optimal.

## References

- [Policy source](https://github.com/jyothiprajith1323/codex-advisor/blob/73ba215/skills/advisor/scripts/policy.py)
- [Architecture notes](https://github.com/jyothiprajith1323/codex-advisor/blob/73ba215/docs/architecture.md)
- [Configuration](https://github.com/jyothiprajith1323/codex-advisor/blob/73ba215/docs/configuration.md)
