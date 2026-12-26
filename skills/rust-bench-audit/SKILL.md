---
name: rust-bench-audit
description: Use when writing or auditing Rust and WASM benchmarks to avoid distorting timing, optimizer behavior, or allocation counts.
---

# Rust Benchmark Audit

Use [benchmark audit](../bench-audit/SKILL.md) for workload, sample quality, correctness, and reporting. Apply these Rust and WASM details:

- Use `std::hint::black_box` or an observable consumer for inputs and results where the optimizer could eliminate work. Keep unrelated setup outside the measured interval.
- Record counting-allocator results with their matching sample. Verify the counter covers the allocator used by the benchmark.
- A native headless tick measures that Rust path. For WASM startup, separate raw loopback transfer and initialization from compressed or real-network loads. Confirm the cache headers before reporting a warm-load result.
- Measure bytes from the shipped artifact. For a compressed-size claim, record the compressor and settings used by distribution, such as Brotli for WASM.
