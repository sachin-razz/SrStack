---
name: wiring-audit
description: >-
  Use when finishing a milestone, porting a module, or auditing a repo for
  false-positive parity: check real production callers, stubbed returns,
  ground-truth output beyond "0 errors", and an 8-dimension parity audit.
---

# Wiring Audit

Code that compiles, returns HTTP 200, and passes happy-path tests can still have **false-positive parity** or **zero production callers**. Audit wiring and real behavior before calling a subsystem done.

## Core Checklist

0. **Run the scanner first (optional quick pass):**
   ```sh
   node scripts/wiring-check.mjs --base main --strict
   ```
   Flags newly added Rust/Python/JS/TS/Go symbols with `0` production callers (separating test/example refs) and obvious stub lines.

1. **Trace real production callers.** Search every new module, codec, guard, or helper across the codebase. Distinguish:
   - Called from a real production entry point
   - Called only from tests/examples
   - **Dead / 0 callers** (unwired)
2. **Hunt stubs and bluffed returns.** Flag hardcoded success values (`return {"status": "ok"}`, `{"success": True}`, `Ok(())` no-ops), swallowed exceptions, placeholder branches, and skipped fallback paths.
3. **Verify ground-truth output, not just syntactic pass.** "0 lint errors", "AST valid", or "200 OK" does not prove correctness. Inspect real raw output on realistic and broken/edge-case inputs against expected results.
4. **Report exact evidence.** List every subsystem with: `path` → `production caller(s)` → `stub/risk?` → `raw output check`.

## Deep Parity Audit (Ports & APIs — 8 Dimensions)

When auditing a port or major service against a reference implementation, score each function across these 8 dimensions:

1. **AST statement & branch depth.** Compare executable statement count (excluding blanks/comments/docstrings) and branching factor (`if`/`for`/`while`/`try`/`match`). Sharp drop (e.g., ref `>= 4` branches → port `<= 1`) signals **eliminated edge cases**.
2. **Effective LOC ratio (`R_loc = loc_port / loc_ref`).** On non-trivial logic (`loc_ref > 25`), `R_loc < 0.25` is a **hint to inspect** for missing edge cases—not an automatic defect if a concise port covers the full contract and side effects.
3. **Downstream side effects.** Verify every required external effect beyond the local DB write: telemetry/analytics, outbound messaging/email, real-time broadcasts/WebSockets, cache/session invalidation, and billing/meters.
4. **Multi-tenant authorization guards.** Every handler accepting a tenant/resource ID must run an explicit read/write auth check (flag missing guards as **IDOR / tenant-leak hazard**).
5. **Transaction & atomicity boundaries.** Multi-table mutations or cascading updates/deletes must be wrapped in a transaction (flag missing ones as **partial-write hazard**).
6. **Error & fault envelope parity.** Preserve domain/status error codes (`400`/`401`/`403`/`404`/`500`) instead of returning generic `500`s or silently swallowing exceptions.
7. **Dead & orphaned functions.** Flag functions never imported, routed, or registered in dispatch tables.
8. **Streaming / generator contract.** Do not buffer SSE/NDJSON/streaming responses into a single blocking string when the upstream contract streams.

## Severity Tiers

- **CRITICAL:** hollow dummy-success endpoints, missing auth guard on mutating/scoped handlers (IDOR), missing transaction on multi-table writes.
- **MAJOR:** bypassed downstream side effects, swallowed errors, or eliminated edge cases verified against the reference (use `R_loc < 0.25` only as a triage hint).
- **MINOR:** missing edge-case validation, orphaned utility functions.

For verifying a single fix end-to-end, use [evidence-first verification](../evidence-first-verification/SKILL.md).
