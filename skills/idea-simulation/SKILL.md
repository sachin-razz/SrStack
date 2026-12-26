---
name: idea-simulation
description: >-
  Simulate 2-3 competing candidate ideas from the console (or a standalone
  research/ script) against real entry points and edge cases, compare and
  iterate until one works end-to-end, then promote the winner before writing
  production code. Use when exploring how to design or implement a feature and
  you want evidence-backed comparison instead of locking onto the first guess.
---

# Idea Simulation

Compare multiple candidate approaches in a fast console or `research/` sandbox before committing to production code.

For a single-assumption feasibility or API/data probe, use [console spike](../console-spike/SKILL.md). For verifying a completed fix, use [evidence-first verification](../evidence-first-verification/SKILL.md).

## 5-Step Loop

1. **Define what "works" looks like.** State the target behavior, key edge cases, and pass/fail condition in 1–2 lines.
2. **Sketch 2–3 distinct candidate ideas.** Don't lock onto the first guess—list materially different ways the feature could work.
3. **Simulate each idea from the console.** Run tiny one-liners or disposable scratch scripts (e.g., `node -e`, `uv run python -c`, `cargo test --example`, or `/tmp` / `scratch/` / `research/` files) through the real library, binary, or API entry point. Keep inputs realistic and safe (local fixtures, scratch DB, loopback, or authorized read-only/sandbox target).
4. **Compare and iterate.** Capture actual output, errors, edge cases, and rough latency/size on the same input. Combine or refine the strongest candidate and re-run until the feature works end-to-end in the simulation.
5. **Promote the winner & clean up.**
   - Implement the minimal production version following the winning simulation's shape.
   - Record rejected candidates and why they failed in `plans/decisions.md` (or `plans/issue_and_new_features.md`) so nobody retries dead ends.
   - Delete disposable scratch files, temp DBs, and background processes.

## Output Format

- **Target behavior:** what had to work
- **Candidates simulated:** idea → command / script → real output & edge cases
- **Winner & why:** promoted approach (and what killed the others)
