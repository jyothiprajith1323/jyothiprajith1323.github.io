---
title: Why automatic model switching is not always the right approach
description: The case for a tool that recommends a model and leaves the switch to a person.
publishedAt: 2026-12-13
category: Architecture Decisions
tags: [codex, developer-tooling, design]
relatedProjects: [codex-advisor]
toConfirm:
  - Every argument marked as opinion is one you hold.
  - Whether a future opt-in integration would change the position.
  - Publication date and title.
---

A tool that can tell a task is hard could, in principle, move to a stronger model by itself. Codex Advisor does not. This separates what the project documents from the argument for it.

## What is documented

At commit `73ba215` the README says the companion cannot inspect account access, change the active model, start a model turn or measure subscription savings. The person applies a suggestion with `/model`. The decision record in `docs/architecture.md` says an earlier local implementation could start a second Codex process, force provider settings and save task checkpoints, and that a portable package would inherit the account, permission and trust assumptions of that approach.

## Opinion: why that boundary is useful

**Entitlement is unknown.** A model identifier does not show that a particular account can use it. Switching on an assumption fails at the worst moment.

**Authorization is the user's.** A different model can change cost, data handling and speed. A keyword match is not consent.

**Context belongs to the session.** Starting another process to get a different model loses or copies conversation state, and each copy is a new place for private code to be.

**Escalation should follow evidence.** Asking for more effort after the same check fails twice is defensible. Asking because a task mentions a word is weaker, and that is what a classifier mostly sees.

**A person can disagree.** A recommendation with its reason can be ignored. A switch that already happened cannot.

## The cost of this choice

It adds a manual step, and a step people can skip gets skipped. If supported metadata and explicit consent made availability knowable, automating the switch could be reasonable. The release notes list an opted-in integration as possible future work.

## What it does allow

In automatic mode the skill may mark a read-only handoff as eligible, only when delegation is exposed in the session, a matching role is configured and the user or governing instructions authorize it. The original writer keeps the changes.

## References

- [README](https://github.com/jyothiprajith1323/codex-advisor/blob/73ba215/README.md)
- [Decision record](https://github.com/jyothiprajith1323/codex-advisor/blob/73ba215/docs/architecture.md)
- [Handoff protocol](https://github.com/jyothiprajith1323/codex-advisor/blob/73ba215/skills/advisor/references/handoff.md)
