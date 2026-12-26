---
name: console-spike
description: >-
  Test a new feature, API, or implementation approach from the console via a
  small probe or standalone research/ file before writing production code. If
  one implementation fails, disprove that approach and propose alternative ways
  to make the feature work—never dismiss the feature or idea itself.
---

# Console Spike

Test a **feature's implementation approach**, API behavior, or assumption from the console—or a small standalone file in `research/`—before touching production models, UI, migrations, or glue code.

When one implementation doesn't work, **disprove that implementation—not the feature or idea**—and surface alternative implementation paths to make the feature work.

To compare **2–3 competing approaches** iteratively, use [idea simulation](../idea-simulation/SKILL.md). For verifying a completed fix, use [evidence-first verification](../evidence-first-verification/SKILL.md).

## Loop

1. **State one testable implementation question.** Write the approach, target behavior, and pass/fail condition in 1–2 lines.
2. **Pick the smallest live probe.**
   - **Quick check:** a console one-liner (`node -e`, `uv run python -c`, `curl`, etc.).
   - **Standalone feature test:** one small file in `research/` (e.g., `research/<feature>.{py,mjs,rs,sh}`) that runs independently without touching production glue.
3. **Keep inputs realistic and safe.** Test with local fixtures, scratch DB, loopback, or an authorized read-only/sandbox target.
4. **Capture real output.** Check errors, edge cases, payload shapes, and rough latency/size.
5. **Decide, record, and clean up.**
   - **Works:** implement the minimal production version following the probe's shape.
   - **Implementation fails:** record why *that approach* failed in `plans/decisions.md` (or `plans/issue_and_new_features.md`), then propose **different implementation ideas** to achieve the same feature (and hand off to [idea simulation](../idea-simulation/SKILL.md) if comparing multiple).
   - Delete throwaway temp files, temp DBs, and background processes (keep a `research/` file only if it stays useful as a reproducible reference).

## Output Format

- **Feature / question:** what had to work
- **Command / file:** copy-pasteable probe or `research/<file>`
- **Observed result:** real output
- **Outcome:** approach works **or** approach disproved (why) + alternative implementation ideas
