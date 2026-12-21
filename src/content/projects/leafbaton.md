---
title: Leafbaton
order: 1.1
onResume: false
summary: A local-first Model Context Protocol server that preserves shared AI coding-agent project memory and handoffs in Markdown and Obsidian-compatible workspaces.
problem: Switching coding agents or restarting a session can lose decisions, verification evidence and the next action.
category: Developer tooling / MCP
language: Python
maturity: Released
version: v0.1.0a2
statusNote: early alpha
stack: [Python, Model Context Protocol, Markdown, Obsidian-compatible vaults]
features:
  - Durable per-project checkpoints
  - Stale-write protection
  - Reversible installer and lifecycle hooks
  - Local Markdown with no telemetry
repo: https://github.com/jyothiprajith1323/leafbaton
docs: https://jyothiprajith1323.github.io/leafbaton/
release: https://github.com/jyothiprajith1323/leafbaton/releases/tag/v0.1.0a2
diagram:
  - boundary: Coding agent
    trust: true
    steps: [Objectives and decisions, Verification and blockers]
  - boundary: Local MCP server
    steps: [Checkpoint validation, Stale-write protection]
  - boundary: Shared project memory
    steps: [Markdown workspace, Next action]
  - boundary: Next coding session
    trust: true
    steps: [Read checkpoint, Continue work]
diagramCaption: A simplified handoff from one coding session through the local MCP server to a Markdown checkpoint consumed by the next session. Based on the public README and guide.
---

## Overview

Leafbaton maintains one durable project state that can be shared across coding-agent sessions. The checkpoint records objectives, work completed, decisions, verification, blockers and next actions.

## Current status

Early alpha. Version 0.1.0a2 is published on GitHub, [PyPI](https://pypi.org/project/leafbaton/) and the [official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.jyothiprajith1323%2Fleafbaton/versions/0.1.0a2).

## Architecture and engineering decisions

- Local MCP tools and lifecycle hooks provide explicit handoffs.
- Plain Markdown remains readable and editable without Obsidian.
- Stale-write protection prevents an older session from replacing a newer checkpoint.
- Installer changes can be previewed, backed up and reversed; the service does not call models or require a network daemon.

## Testing and verification

The published README records real Claude Code and Codex CLI integration with scripted model responses and synthetic projects; Linux, macOS and Windows CI passes the test suite. Real agents were exercised only on Linux. This is not a claim of general real-model reliability.

## Known limitations

Other agent integrations have varying verification coverage. Antigravity was implemented from documentation but not verified with the real client. No production-grade or universal compatibility claim is made.

## Source evidence

See the [tagged alpha README](https://github.com/jyothiprajith1323/leafbaton/tree/v0.1.0a2), [agent documentation](https://github.com/jyothiprajith1323/leafbaton/blob/main/docs/guide/04-agents.md) and the [published release](https://github.com/jyothiprajith1323/leafbaton/releases/tag/v0.1.0a2).
