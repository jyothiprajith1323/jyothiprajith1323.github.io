---
title: ReconAI
order: 4
onResume: false
summary: A Python prototype for public-source intelligence in authorized security research, with a CLI and a Streamlit front end, NLP analysis and report export.
problem: Collecting public information about a domain means running several tools and combining their output by hand.
category: Cybersecurity / OSINT
language: Python
maturity: Prototype
statusNote: lookup modules stubbed
stack: [Python, Streamlit, spaCy, OpenAI API]
repo: https://github.com/prajith1323/ReconAI
diagram:
  - boundary: Front end
    steps: [CLI or Streamlit]
  - boundary: Lookup stage (placeholder data)
    steps: [WHOIS, Subdomains, Social, Shodan]
  - boundary: Analysis
    steps: [spaCy entities, Optional OpenAI summary]
  - boundary: Output
    steps: [PDF or Markdown report]
diagramCaption: The pipeline as implemented. The four lookup modules return placeholder data; analysis and report export are real code. Derived from reconai.py and modules.
---

## Overview

A modular pipeline for an OSINT workflow: collect, analyze, report. Intended for authorized security research only.

## Problem

Collecting public information about a domain means running separate tools and combining their output by hand.

## Current status

Prototype. The pipeline, both front ends, analysis and report export exist. The lookups do not yet query anything.

## Technical objectives

Keep each source behind one function, so it can be replaced without touching the pipeline.

## Architecture

A command-line entry point and a Streamlit dashboard call one module per source, pass the combined results to an analysis step and hand the output to a report generator.

## Important components

- **Implemented:** command-line entry point, Streamlit dashboard, spaCy named-entity recognition, optional OpenAI request, PDF and Markdown report generation.
- **Stubbed:** WHOIS, subdomain enumeration, social profile and Shodan lookups.

## Engineering decisions

Each source is its own module with a single entry function.

## Implementation challenges

Turning free-form model output into structured results is fragile; the current parsing only looks for a threat-level phrase.

## Testing and validation

The repository has unit tests per module that check the shape of returned data. They do not verify real lookups.

## Known limitations

- The four lookups return placeholder data and perform no real queries.
- The OpenAI step sends collected data to a third party and needs an API key.

## Future direction

Replace placeholders with real, rate-limited, authorized data sources.
