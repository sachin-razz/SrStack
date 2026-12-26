---
name: wiring-audit
description: >-
  Audit whether newly built subsystems are actually wired into production
  callers, check for stubbed/bluffed returns, verify ground-truth output beyond
  "0 errors", and use LOC counts as a sanity gauge. Use after finishing a
  milestone, porting a module, or auditing a repo for dead or half-wired code.
---

# Wiring Audit

Code that compiles and passes happy-path tests can still have **zero production callers**. Audit wiring and real output before calling a subsystem done.

## Checklist

1. **Trace real production callers.** Search every new module, codec, guard, or helper across the codebase. Distinguish:
   - Called from a real production entry point
   - Called only from tests/examples
   - **Dead / 0 callers** (unwired)
2. **Hunt stubs and bluffed returns.** Flag hardcoded success values (`return {"success": True}` / `Ok(())` no-ops), swallowed exceptions, placeholder branches, and skipped fallback paths.
3. **Verify ground-truth output, not just syntactic pass.** "0 lint errors", "AST valid", or "200 OK" does not prove correctness. Inspect real raw output on realistic and broken/edge-case inputs against expected results.
4. **Use LOC as a sanity gauge (not a goal).** Compare implemented LOC and file coverage against the task scope or reference implementation to spot unexpectedly shallow stubs or missing subsystems.
5. **Report exact evidence.** List every subsystem with: `path` → `production caller(s)` → `stub/risk?` → `raw output check`.

For verifying a single fix end-to-end, use [evidence-first verification](../evidence-first-verification/SKILL.md).
