---
name: console-spike
description: >-
  Simulate multiple candidate ideas from the console against the real entry
  point to find what makes a feature actually work before writing production
  code. Use when exploring how to implement a feature, testing feasibility,
  comparing competing approaches, or validating edge cases in a fast throwaway
  loop.
---

# Console Spike

Use the console as a fast sandbox to **simulate multiple ideas** until you have a proven approach that makes the feature work—before touching production models, UI, migrations, or glue code.

For verifying a completed fix or regression, use [evidence-first verification](../evidence-first-verification/SKILL.md).

## Simulation Loop

1. **Define what "works" looks like.** State the target behavior, key edge cases, and pass/fail condition in 1–2 lines.
2. **Sketch 2–3 distinct candidate ideas.** Don't lock onto the first guess—list materially different ways the feature could work.
3. **Simulate each idea from the console.** Run tiny one-liners or disposable scratch scripts (e.g., `node -e`, `uv run python -c`, `cargo test --example`, or `/tmp` / `scratch/` files) through the real library, binary, or API entry point. Keep inputs realistic and safe (local fixtures, scratch DB, loopback, or authorized read-only/sandbox target).
4. **Compare and iterate.** Capture actual output, errors, edge cases, and rough latency/size on the same input. Combine or refine the strongest candidate and re-run until the feature works end-to-end in the simulation.
5. **Promote the winner & clean up.**
   - Implement the minimal production version following the winning simulation's shape.
   - Record rejected candidates and why they failed in `plans/decisions.md` (or `plans/issue_and_new_features.md`) so nobody retries dead ends.
   - Delete disposable scratch files, temp DBs, and background processes.

## Output Format

- **Target behavior:** what had to work
- **Candidates simulated:** short list (idea → command → real result)
- **Winner & why:** the approach promoted to implementation (and what killed the others)
