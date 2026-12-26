---
name: console-spike
description: >-
  Prove or disprove a new feature, API, or idea from the console via a small
  simulation, probe, or standalone research/ file before writing production
  code. Use when testing feasibility, comparing candidate approaches, checking
  real API/data behavior, or validating assumptions before implementing.
---

# Console Spike

Use the console—or a small standalone file in `research/`—to **prove or disprove** a new feature, API, or idea and **simulate multiple candidate approaches** until you find what actually works, before touching production models, UI, migrations, or glue code.

For verifying a completed fix or regression, use [evidence-first verification](../evidence-first-verification/SKILL.md).

## Simulation Loop

1. **State the target & pass/fail condition.** Write what had to work (behavior, edge cases, API/data expectation) in 1–2 lines.
2. **Pick the right probe shape.**
   - **Quick feasibility / single assumption:** a console one-liner (`node -e`, `uv run python -c`, `curl`, etc.).
   - **Feature simulation or multi-idea test:** one small **standalone file in `research/`** (e.g., `research/<feature>.py`, `research/<feature>.mjs`, `research/<feature>.rs`, or `research/<feature>.sh`) that runs independently without importing or modifying production glue.
3. **Simulate 1 or more candidate ideas.** When exploring how to build a feature, sketch 2–3 distinct approaches and run each through the real library, binary, or API entry point on the same realistic, safe inputs (local fixtures, scratch DB, loopback, or authorized read-only/sandbox target).
4. **Compare and iterate.** Capture real output, errors, edge cases, and rough timing/size. Combine or refine the strongest candidate and re-run the `research/` file until it works end-to-end.
5. **Promote, record, and clean up.**
   - **Go:** implement the minimal production version following the winning simulation's shape.
   - **No-go / pivot:** record rejected candidates and why they failed in `plans/decisions.md` (or `plans/issue_and_new_features.md`) so nobody retries dead ends.
   - Clean up throwaway temp files, temp DBs, and background processes (keep a `research/` file only if it stays useful as a reproducible reference).

## Output Format

- **Target / question:** what had to be proved or made to work
- **Probe / candidates:** idea → command or `research/<file>` → real output
- **Decision / winner:** go, pivot, or reject (and why)
