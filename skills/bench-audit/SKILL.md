---
name: bench-audit
description: >-
  Audit or design honest benchmarks in any language (Rust, JS/TS, Python, Go,
  C/C++, WASM): verify timing boundaries match claims, require warmup and
  dead-code guards, track allocations on the same run, report tail percentiles,
  include correctness assertions, and prevent doc drift. Use when reviewing
  benchmark code or validating speed, FPS, startup, latency, or size claims.
---

# Benchmark Audit (Any Language)

Treat every performance number as guilty until its timing boundaries, workload, environment, and correctness checks prove it. For Rust-specific notes (`black_box`, `GlobalAlloc`), see [`rust-bench-audit`](../rust-bench-audit/SKILL.md).

## Audit Checklist

0. **Confirm it should exist first.** Before optimizing or benchmarking, verify the requirement has a real owner ([core architecture principles](../core-architecture-principles/SKILL.md)) and survived load-bearing deletion ([interrogate diff](../interrogate-diff/SKILL.md))—never tune dead or speculative code.
1. **Match timing boundaries to the claim.**
   - Separate CPU-only headless ticks from end-to-end GPU/browser/network latency. A local microbenchmark cannot substantiate an end-to-end FPS or user-perceived latency claim.
   - Include mutation/input/commit cost inside the timed window when reporting edit, drag, or request time.
   - Check whether local servers send `cache-control: no-store` before calling a repeat load "warm HTTP cache."
2. **Prevent optimizer and cold-start distortion.**
   - Prevent dead-code elimination by consuming/returning outputs (e.g., Rust `black_box`, Go package-level sink, JS/Python return assertion).
   - Run explicit warmup iterations before recording samples.
   - Reset or rebuild state between iterations so later runs do not measure accumulated state.
   - Avoid mixing headless and GPU/IO runs inside one summary table.
3. **Report honest statistics.**
   - Prefer **median + range + p95/p99 + sample count (N)** over `best-of-N` or single-run timings. Alternate baseline and candidate across at least 3 samples each; if the delta falls inside normal variation, report it as **inconclusive**.
   - Handle nested/object metrics explicitly in reducers (never pass objects to a numeric comparator).
4. **Track allocations accurately.**
   - Record allocation counts **for the same iteration** whose duration you report (or report min/median allocs), not whichever iteration happened to run last.
5. **Pair performance with correctness.**
   - Assert output invariants (counts, checksums, parity against a reference path) inside or alongside the benchmark so fast broken code cannot pass.
6. **Measure both raw and compressed sizes.**
   - For shipped binaries, bundles, or WASM, measure **raw and compressed (e.g., brotli/gzip)** bytes directly from the artifact on disk against an explicit budget.
7. **Prevent doc drift.**
   - Tag every stored number with **`date + commit SHA + hardware/OS + runtime/compiler + exact command`**.
   - Distinguish **measured results** from **aspirations/budgets** and prior-session claims.

## Output Format for Reviews

1. **Timing boundaries & claim alignment** (exact file/line evidence).
2. **Measured vs. claimed numbers** (table with deltas).
3. **Prioritized issues** (`High` / `Medium` / `Low`).
4. **What was and was not verified** (commands run, environment, skipped items).
