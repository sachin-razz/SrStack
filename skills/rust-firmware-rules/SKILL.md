---
name: rust-firmware-rules
description: Use when writing or optimizing safe Rust parsers, decoders, hot loops, and allocation-sensitive code.
---

# Rust Firmware Rules

Use [firmware rules](../firmware-rules/SKILL.md) for shared memory, work, and input budgets. Apply the Rust details here at the affected boundary.

- Return `Result` from fallible parsers and boundary operations. Handle input errors without `unwrap()`, `expect()`, or unchecked indexing. Use fallible reservation when allocation failure belongs to the recoverable contract.
- Size allocations from trusted bounds, reuse scratch storage with `.clear()` or a scoped arena, and keep `unsafe_code = "deny"` at the workspace root. Quarantine any genuinely required `unsafe` (e.g., aligned storage or zero-copy byte casts) into tiny, single-purpose, documented modules plus test-only allocator harnesses.
- **Code-size & hash-DoS primitives (especially for WASM):**
  - Consider a compact shared sort when `std` sort monomorphization bloats binary size across many `Copy` types.
  - Use a fast runtime-seeded hasher (hash-DoS-safe even on WASM where default keys can be fixed).
  - Use small inline strings (e.g., 16 B inline) for short keys/labels to skip heap allocations.
  - Measure `wasm-opt -O3` (with explicit feature flags) before adopting `opt-level = "s"`/`"z"`, which can slow hot paths dramatically.
- When the change affects a promised allocation bound or allocation-free tick, use a scoped counting-allocator test where repository rules allow it. Keep any required `#[allow(unsafe_code)]` inside the test harness and report any allocation site the proof excludes.
  - For hostile input, assert a typed error and a cap on the largest allocation. A truncated header declaring millions of entries is a useful case.
  - For the hot path, warm the inputs, measure one tick, and assert its allocation budget.
## 3-Tool Verification Ladder (Rust)

Pick the lightest tool that proves the risk—do not claim a tool proved anything unless you ran it fresh:

1. **Kani** — start here for real Rust functions (zero new language): bounded checks for panics, integer overflows, out-of-bounds indexing, and invariants (`#[kani::proof]`, `cargo kani`).
2. **Verus** — step up for unbounded proofs **inside `.rs` files** on low-level systems code, storage, concurrent data structures, hypervisors, or protocols (SMT-automated via Z3).
3. **Aeneas + Lean 4** — step up for **clean Rust + full Lean 4 / Mathlib power** on a pure critical core (crypto, codec, complex algorithm, or state machine; see [statechart](../statechart/SKILL.md)).

Use [evidence-first verification](../evidence-first-verification/SKILL.md) for the regression and console evidence. For a quantified performance claim, use [Rust benchmark audit](../rust-bench-audit/SKILL.md).
