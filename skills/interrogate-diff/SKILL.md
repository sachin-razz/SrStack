---
name: interrogate-diff
description: >-
  Use when reviewing a non-trivial diff before committing or opening a PR:
  actively try to break bounds, error/OOM/cleanup paths, hot-path allocations,
  egress/SSRF/secret leaks, unwired stubs, missing regression tests, and
  out-of-scope edits.
---

# Interrogate Diff

Switch hats from author to hostile reviewer. **Try to break your own diff** before committing or opening a PR.

## Attack Checklist

1. **Scope & removals.** Are all edits strictly tied to the task? Did any line, fallback, or working behavior get deleted silently? Call out every intentional removal and its reason.
2. **Untrusted input & bounds.** What happens with empty, huge, truncated, duplicate, malformed, or hostile inputs? Are allocations and work bounded?
3. **Errors, OOM & cleanup.** Any swallowed exceptions, `unwrap()`/`expect()`, panics, leaked temp files, orphaned child processes, or unclosed connections?
4. **Hot-path cost.** Any accidental heap allocations, O(n²) loops, N+1 queries, or blocking calls inside render/tick/request loops?
5. **Secrets, egress & safety.** Any plaintext API keys/tokens in diffs, prompts, or logs? Any raw outbound URL calls bypassing the shared egress/SSRF guard? On web/API diffs, check auth/tenant isolation, XSS, CSRF, and safe error responses.
6. **Wiring & stubs.** Does every new helper/module have a real production caller ([wiring audit](../wiring-audit/SKILL.md))? Any placeholder returns?
7. **Tests & proof.** Does a focused regression test fail without the fix and pass with it? Do you have live console proof ([evidence-first verification](../evidence-first-verification/SKILL.md))? For critical behavior, test in a disposable copy by planting one plausible mistake at a time (e.g., drop the last item, reverse a comparison)—a real assertion must fail; a setup crash doesn't count.
8. **Load-bearing deletion ("delete the part").** For every new helper, wrapper, branch, config flag, or guard, ask: *if I remove it and rerun the checks, what breaks?*
   - **A real test fails** -> load-bearing; keep it.
   - **Nothing fails** -> either **delete it** (dead/speculative code) or **add the missing failure test** (real invariant), never leave it unproved.
   - *Guardrail:* never delete an untested bounds, cleanup, or security/SSRF guard just because happy-path tests stay green.
9. **Boringly clear, reviewable diff.** Prefer the obvious, flat implementation a human can verify in one read—strip clever indirection, premature generalization, and cosmetic churn that obscure the real behavior change.
10. **Size budget & domain cohesion.** Use the nearest comparable feature as a size budget—if new production code is materially larger, name the extra behavior earning those lines and trim duplicated paths. Also flag unrelated domains piling into an existing module/directory instead of giving them their own home.
11. **Spec promises, concurrency & black-box honesty.**
    - **1-to-1 clause check:** map every requirement sentence in the spec/contract to the exact assertion or mechanism enforcing it; flag dropped, softened, or re-scoped promises (e.g., smaller input scale, unhidden state, missing refusal check).
    - **Combined means simultaneous:** when a spec asks for combined/concurrent behavior under load, verify defenses run together in one live process—do not pass off sequential per-mode sub-tests as combined coverage.
    - **No white-box backdoors:** verify contracts through external observable behavior; flag tests/graders that depend on cooperating side-files, raw pointers, self-reported counts, or hidden mode switches unless part of the public contract.

## Output Format

List only real findings sorted by severity (`High` / `Medium` / `Low`) with `file:line`, failure mode, and exact fix—or state explicitly what was checked and remained clean.
