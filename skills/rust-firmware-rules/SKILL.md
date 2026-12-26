---
name: rust-firmware-rules
description: Apply safe Rust error and allocation practices to parsers, hot loops, and other resource-sensitive code.
---

# Rust Firmware Rules

Use [firmware rules](../firmware-rules/SKILL.md) for shared memory, work, and input budgets. Apply the Rust details here at the affected boundary.

- Return `Result` from fallible parsers and boundary operations. Handle input errors without `unwrap()`, `expect()`, or unchecked indexing. Use fallible reservation when allocation failure belongs to the recoverable contract.
- Size allocations from trusted bounds, reuse scratch storage with `.clear()` or a scoped arena, and keep `unsafe_code = "deny"` where the workspace requires it.
- When the change affects a promised allocation bound or allocation-free tick, use a scoped counting-allocator test where repository rules allow it. Keep any required `#[allow(unsafe_code)]` inside the test harness and report any allocation site the proof excludes.
  - For hostile input, assert a typed error and a cap on the largest allocation. A truncated header declaring millions of entries is a useful case.
  - For the hot path, warm the inputs, measure one tick, and assert its allocation budget.
- Use [evidence-first verification](../evidence-first-verification/SKILL.md) for the regression and console evidence. For a quantified performance claim, use [Rust benchmark audit](../rust-bench-audit/SKILL.md).
