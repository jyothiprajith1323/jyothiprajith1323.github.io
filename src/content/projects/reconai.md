---
title: ReconAI
order: 4
summary: A Python prototype for public-source intelligence in authorized security research, with a CLI and Streamlit front end, NLP analysis and report export.
category: Cybersecurity / OSINT
language: Python
status: Prototype, lookup modules stubbed
repo: https://github.com/prajith1323/ReconAI
flow:
  - Target (CLI or Streamlit)
  - Lookup modules (placeholder data)
  - spaCy entities, optional OpenAI summary
  - PDF or Markdown report
flowCaption: Pipeline as implemented; the lookup stage returns placeholder data.
---

## Problem

Collecting public information about a domain means running several separate tools and combining their output by hand.

## Motivation

To learn how an OSINT workflow fits together, for authorized security research only.

## Engineering objectives

A modular pipeline: collect, analyze, report.

## Architecture

A command-line entry point and a Streamlit dashboard call one module per source, pass the combined results to an analysis step and hand the output to a report generator.

## Major components

- WHOIS, subdomain, social profile and Shodan modules.
- Analysis with spaCy named-entity recognition and an optional OpenAI request.
- PDF and Markdown report generation.

## Implementation decisions

Each source is its own module with a single entry function, so a real implementation can replace a placeholder without touching the pipeline.

## Challenges

Turning free-form model output into structured results is fragile; the current parsing only looks for a threat-level phrase.

## Trade-offs

An external model is quick to integrate but sends collected data to a third party and needs an API key.

## Testing and validation

The repository has unit tests per module that check the shape of returned data.

## Verified results

The pipeline structure, both front ends, the analysis step and report export are present.

## Limitations

The WHOIS, subdomain, social and Shodan lookups currently return placeholder data and perform no real queries.

## Future direction

Replace placeholders with real, rate-limited, authorized data sources.
