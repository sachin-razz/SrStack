---
name: firmware-rules
description: >-
  Apply firmware-grade engineering discipline in any language (Rust, C/C++, Zig,
  Go, Python, JS/TS): bounded memory, buffer reuse, untrusted-input budgets,
  recoverable errors, paged growth, zero-alloc hot paths, and anti-dogma
  profiling. Use when designing, writing, reviewing, or optimizing decoders,
  parsers, codecs, render/tick loops, or latency-sensitive hot paths.
---

# Firmware Rules (Any Language)

Apply these rules where the task touches resource bounds or a hot path. Use the existing workload or a focused test to check the affected invariant. For Rust-specific `GlobalAlloc` test patterns and `unsafe` rules, see [`rust-firmware-rules`](../rust-firmware-rules/SKILL.md).

## Core Rules

1. **Bounded memory.** Use small inline/stack storage before heap allocation and enforce hard caps on windows, caches, and histories. Pre-size containers only from **your own** constants, never from a length read out of untrusted input.
2. **Reuse buffers.** Keep long-lived encoders, scratch buffers, and output slices alive and reset/clear them between calls. Use reset arenas only for scratch that dies together (per frame or per request)—never for mixed-lifetime domain objects.
3. **Budgets on untrusted input.** Cap initial container reservations (e.g., `<= 64` entries) and grow as items actually decode. Enforce a per-input-byte work budget so crafted bytes cannot trigger decompression or allocation bombs.
4. **Recoverable errors, never crashes.** Return structured errors on damaged/hostile bytes and handle OOM gracefully rather than panicking, aborting, or letting uncaught exceptions tear down the process.
5. **Paged growth over geometric doubling.** For large contiguous buffers or columnar stores (especially under 32-bit/WASM limits), prefer fixed-size pages plus a small page table so growth copies nothing and avoids 3× transient memory spikes.
6. **Simple first, hash-DoS-safe past threshold.** Use a linear scan over a flat buffer for tiny collections (e.g., `<= 32` keys); switch to a keyed/randomized hash map past the threshold to avoid quadratic collision attacks.
7. **Bounded work per tick.** Slice heavy background work (decoding, indexing, state integration) into fixed per-frame or per-tick chunks instead of stalling one frame/request.
8. **Allocation-free hot ticks.** When the path promises zero allocations, mutate existing buffers in place and verify the promise with an allocation counter.
9. **Delete before you optimize.** Never optimize code that shouldn't exist—verify the requirement's real owner ([core architecture principles](../core-architecture-principles/SKILL.md)) and cut unproved parts ([interrogate diff](../interrogate-diff/SKILL.md)) first. Then prefer algorithmic wins (spatial culling, sweep-and-prune, typed records instead of key lookups, view-first loading) over micro-tuning.
10. **Measure before optimizing.** Profile the actual path, fix the biggest measured cost, and repeat the measurement using [benchmark audit](../bench-audit/SKILL.md).

## Anti-Dogma Checks

- Modern allocator fast paths are cheap; measure allocation **count** and profile before building custom allocators.
- Enable SIMD/vectorization only when profiles show arithmetic loops are hot. Hash maps, string compares, and tree inserts rarely benefit.
- Keep safe defaults (no unsafe/unchecked indexing) unless a profile explicitly flags bounds checks.

## Proof Tests by Ecosystem

- **Rust:** custom `GlobalAlloc` counting test ([`rust-firmware-rules`](../rust-firmware-rules/SKILL.md)).
- **Go:** `testing.AllocsPerRun` asserting `0` allocs on hot paths.
- **Python:** `tracemalloc` snapshot delta across warm iterations / hostile inputs.
- **JS/TS:** `--expose-gc` + `process.memoryUsage()` or DevTools allocation profiling on warm loops.
- **C/C++/Zig:** wrapped allocator or arena high-water mark assertions.
