---
name: console-spike
description: >-
  Prove or disprove a new feature, API, or idea from the console via a small
  disposable simulation or probe before writing production code. Use when
  testing feasibility, comparing candidate approaches, checking real API/data
  behavior, or validating assumptions before implementing.
---

# Console Spike

Simulate the idea from the console **before** building the feature. Kill bad assumptions in minutes instead of discovering them after wiring UI, models, and migrations.

For verifying a completed fix or regression, use [evidence-first verification](../evidence-first-verification/SKILL.md).

## Loop

1. **State one testable question.** Write the hypothesis and pass/fail condition in one line (e.g., *"Can endpoint X return paged cursor Y in a single call?"*).
2. **Run the smallest live probe.** Use a one-liner or disposable scratch script (e.g., `node -e`, `uv run python -c`, `cargo test --example`, or a temp file under `/tmp` / `scratch/`) through the real library, binary, or API entry point—no premature abstractions, models, or UI.
3. **Keep inputs realistic and safe.** Test with the smallest realistic fixture, scratch database, or loopback target by default. If an authorized live external target is required, keep calls read-only or strictly scoped to a sandbox target.
4. **Compare candidates when uncertain.** Run both options on the same input and capture actual output, errors, edge cases, and rough timing/size.
5. **Decide, record, and clean up.**
   - **Go:** keep the working probe's shape and build the minimal real implementation.
   - **No-go / pivot:** log the result in `plans/decisions.md` (so nobody re-proposes it) or `plans/issue_and_new_features.md` before moving on.
   - Remove disposable scratch files, temp DBs, and background processes.

## Output Format

Report:
- **Question:** what was tested
- **Command:** copy-pasteable console probe
- **Observed result:** real output (truncated cleanly if large)
- **Decision:** go / pivot / reject + why
