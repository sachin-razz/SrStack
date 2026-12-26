---
name: console-spike
description: >-
  Prove or disprove a new feature, API, or idea from the console via a small
  disposable simulation, probe, or standalone research/ file before writing
  production code. Use when testing feasibility, checking real API/data
  behavior, or validating assumptions before implementing.
---

# Console Spike

Prove or disprove a single feature, API behavior, or assumption from the console—or a small standalone file in `research/`—before touching production models, UI, migrations, or glue code.

To compare **2–3 competing approaches** iteratively, use [idea simulation](../idea-simulation/SKILL.md). For verifying a completed fix, use [evidence-first verification](../evidence-first-verification/SKILL.md).

## Loop

1. **State one testable question.** Write the hypothesis and pass/fail condition in 1–2 lines.
2. **Pick the smallest live probe.**
   - **Quick check:** a console one-liner (`node -e`, `uv run python -c`, `curl`, etc.).
   - **Standalone feature test:** one small file in `research/` (e.g., `research/<feature>.{py,mjs,rs,sh}`) that runs independently without touching production glue.
3. **Keep inputs realistic and safe.** Test with local fixtures, scratch DB, loopback, or an authorized read-only/sandbox target.
4. **Capture real output.** Check errors, edge cases, payload shapes, and rough latency/size.
5. **Decide, record, and clean up.**
   - **Go:** implement the minimal production version following the probe's shape.
   - **No-go / pivot:** record the finding in `plans/decisions.md` (or `plans/issue_and_new_features.md`) so nobody repeats the dead end.
   - Delete throwaway temp files, temp DBs, and background processes (keep a `research/` file only if it stays useful as a reproducible reference).

## Output Format

- **Question:** what had to be proved
- **Command / file:** copy-pasteable probe or `research/<file>`
- **Observed result:** real output
- **Decision:** go, pivot, or reject (and why)
