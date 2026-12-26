---
name: rust-bench-audit
description: >-
  Audit or write honest Rust and WASM benchmarks: verify timing boundaries match
  claims, require warmup and black_box, track allocations on the same run, report
  tail percentiles, include correctness assertions, and separate measured numbers
  from aspirations. Use when reviewing benchmark code, writing perf examples, or
  validating speed, FPS, startup, or size claims.
---

# Rust Benchmark Audit

Treat every performance number as guilty until its timing boundaries, workload, environment, and correctness checks prove it.

## Audit Checklist

1. **Match timing boundaries to the claim.**
   - Separate CPU-only headless ticks from end-to-end GPU/browser frames. A native headless `step()` cannot substantiate a browser FPS claim.
   - Include mutation/input/commit cost inside the timed window when reporting edit or drag frame time.
   - For WASM/browser startups, measure raw localhost transfer separately from compressed/real-network loads. Check whether the static server sends `cache-control: no-store` before calling a run "warm HTTP cache."
2. **Prevent optimizer and cold-start distortion.**
   - Wrap inputs and outputs with `std::hint::black_box`.
   - Run explicit warmup iterations before recording samples.
   - Reset or rebuild state between iterations so later runs do not measure accumulated state.
   - Avoid mixing headless and GPU measurements inside one summary table.
3. **Report honest statistics.**
   - Prefer **median + p95/p99 + sample count (N)** over `best-of-N` or single-run timings.
   - Ensure reducers handle nested objects explicitly (do not pass objects to numeric `sort((a, b) => a - b)`).
4. **Track allocations accurately.**
   - When using a counting allocator, record the allocation count **for the same iteration** whose duration you report (or report min/median allocs), not whichever iteration ran last.
5. **Pair performance with correctness.**
   - Assert output invariants (`entity_count`, `quads`, checksum, or parity against a reference path) inside or alongside the benchmark so fast broken code cannot pass.
6. **Measure both raw and compressed sizes.**
   - For shipped binaries and WASM, measure **raw and brotli** bytes directly from the artifact on disk against an explicit budget.
7. **Prevent doc drift.**
   - Tag every stored number with **`date + commit SHA + hardware/OS + toolchain + exact command`**.
   - Distinguish **measured results** from **aspirations/budgets** and prior-session claims.

## Output Format for Reviews

Report findings in four concise sections:
1. **Timing boundaries & claim alignment** (exact file/line evidence).
2. **Measured vs. claimed numbers** (table with deltas).
3. **Prioritized issues** (`High` / `Medium` / `Low`).
4. **What was and was not verified** (commands run, environment, skipped items).
