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
- **Kani (optional, for high-stakes Rust kernels/decoders):** run bounded model checking directly on real Rust functions (`#[kani::proof]`) to prove absence of panics, integer overflows, out-of-bounds indexing, and safety invariants for all inputs up to a bound—no separate model language needed. Report the exact `cargo kani` command and result; never claim proven if Kani was not run.
- Use [evidence-first verification](../evidence-first-verification/SKILL.md) for the regression and console evidence. For a quantified performance claim, use [Rust benchmark audit](../rust-bench-audit/SKILL.md).
