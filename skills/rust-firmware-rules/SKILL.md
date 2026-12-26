---
name: rust-firmware-rules
description: >-
  Apply firmware-grade Rust engineering discipline: bounded memory, buffer reuse,
  untrusted-input budgets, no panics on decoders, zero-alloc hot paths, and
  tracking-allocator proof tests. Use when designing, writing, reviewing, or
  optimizing Rust decoders, codecs, parsers, engines, render/tick loops, or
  memory-sensitive hot paths.
---

# Rust Firmware Rules

Build hot paths and decoders like firmware: every rule below is either backed by a profile or a test, or it is a wish.

## Core Rules

1. **Bounded memory.** Use small inline storage before heap allocation and enforce hard caps on windows, caches, and histories. Size `with_capacity(N)` only from **your own** constants, never from a length read out of untrusted input.
2. **Reuse buffers.** Keep long-lived encoders, scratch buffers, and output vectors alive and `.clear()`/`.reset()` them between calls. Use bump/reset arenas only for scratch that dies together (per frame or per decode)—never for mixed-lifetime domain objects.
3. **Budgets on untrusted input.** Cap initial container reservations (e.g., `<= 64` entries) and grow as items actually decode. Enforce a per-input-byte work budget so crafted bytes cannot trigger LZ/decompression or allocation bombs.
4. **Errors, never panics.** Return `Result` on all decoder, parser, and boundary paths. Avoid `unwrap()`/`expect()` and unchecked indexing on untrusted data. Prefer recoverable allocation errors over `handle_alloc_error` aborts or `.expect("capacity overflow")`.
5. **Paged growth over geometric doubling.** For large arenas/SoA columns (especially under 32-bit/WASM address limits), prefer fixed-size pages plus a small page table so growth copies nothing and avoids 3× transient memory spikes.
6. **Simple first, hash-DoS-safe past threshold.** Use a linear scan over a flat buffer for tiny collections (e.g., `<= 32` keys); switch to a keyed hash index past the threshold to prevent quadratic collision attacks.
7. **Bounded work per tick.** Slice heavy background work (decoding, indexing, CRDT/state integration) into fixed per-frame chunks rather than blocking a single frame.
8. **Zero allocations per frame.** Hot render, drag, pan, and input-move loops mutate numbers in pre-allocated buffers. Prove it with a counting-allocator test.
9. **Cull before you optimize.** Algorithmic wins (spatial culling, sweep-and-prune, typed records instead of key lookups, view-first loading) beat micro-tuning by orders of magnitude.
10. **Measure first, prove it.** Profile, fix the single top hotspot, measure again, and keep the regression test.

## Anti-Dogma Checks

Apply classic systems/game-engine advice only when profiles confirm it:

- Modern allocator fast paths are typically ~20–100 instructions, not thousands; measure allocation **count** and profile before building custom allocators.
- Enable SIMD flags (e.g., `+simd128`) only when profiles show arithmetic loops are hot. Hash maps, string compares, and tree inserts rarely benefit.
- Keep safe Rust (`unsafe_code = "deny"`) unless a profile explicitly flags bounds checks; never reach for `get_unchecked` blindly.

## Proof Tests

Use a scoped `#[allow(unsafe_code)]` integration test with a custom `GlobalAlloc` wrapper:

- **Hostile input test:** feed a truncated header claiming millions of items and assert `open()` returns `Err(...)` and the **largest single allocation** stays below a tight cap (e.g., `< 1 MiB`).
- **Hot-path zero-alloc test:** warm up the engine/state, toggle an atomic counter around a single frame/tick, and assert `allocs == 0`.

## Completion Criteria

- Untrusted decoder paths return `Result` with bounded initial reservations and per-byte work budgets.
- Hot paths reuse buffers and either pass a zero-alloc test or explicitly document the remaining allocation site.
- At least one regression test fails without the fix.
