---
name: simple-first
description: >-
  Use when a task is turning over-cautious, bloated, or full of speculative
  guards, retries, caches, flags, or abstractions: ship the simplest version
  that meets the contract, collect real data and measurements, and add
  complexity only when observed evidence proves it is needed.
---

# Simple First

Stop over-precaution from ruining simple work. **Start simple, collect data, measure it, and harden only what real evidence justifies.**

## Loop

1. **Build the simplest version that meets the contract.** Strip speculative edge-case branches, fallback chains, extra config flags, caches, retries, and wrapper layers nobody asked for.
2. **Collect real data on the live path.** Record the smallest signal that answers whether the simple version is enough (error counts, failure reasons, latency, payload size, or real user behavior).
3. **Measure before hardening.** Use real output—not guesses—to decide if anything needs tightening ([evidence-first verification](../evidence-first-verification/SKILL.md), [benchmark audit](../bench-audit/SKILL.md)).
4. **Add complexity only for proved problems.** When a real failure or bottleneck shows up, add the smallest targeted fix for that exact case—and keep `plans/decisions.md` honest about what earned its complexity.

## What Stays Mandatory vs. What Waits for Data

| Always keep (never defer) | Wait for measured data |
|---|---|
| Auth, permissions & tenant isolation | Speculative retry/backoff/fallback layers |
| Untrusted-input bounds & schema validation | Premature caching, batching, or micro-optimization |
| Secret/token hygiene & SSRF/egress safety | Extra config flags or plugin hooks for "maybe later" |
| Reversible migrations & no silent data loss | Defensive branches for hypothetical states |
| Resource cleanup (temp files, processes, ports) | Heavy abstraction layers for a single caller |

When in doubt about a guard that already exists, use the **owner check** ([core architecture principles](../core-architecture-principles/SKILL.md)) and **load-bearing deletion** ([interrogate diff](../interrogate-diff/SKILL.md)).
