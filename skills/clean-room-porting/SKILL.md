---
name: clean-room-porting
description: >-
  Port third-party libraries or reference implementations in-tree cleanly: check
  licenses first, read real source (never guess), achieve 1:1 parity before
  optimizing or redesigning, and prefer structural/AST logic over regex
  band-aids. Use when porting, reimplementing, or vendoring an external library
  or upstream feature.
---

# Clean-Room Porting

Port real behavior accurately first, then optimize. For vendoring upstream code directly without rewriting it, use [PR and vendor hygiene](../pr-and-vendor-hygiene/SKILL.md).

## Workflow

1. **Check license & IP boundaries *before* porting.** Inspect the upstream license and entire transitive tree first. Verify clean-room boundaries when isolating implementations across projects.
2. **Read the actual source.** Study the real implementation line-by-line (formulas, edge cases, error paths)—never infer behavior from filenames, abstracts, or memory.
3. **Phase 1 — 1:1 parity first.** Port full behavior and upstream test fixtures before making architectural changes or optimizations. Track parity as a concrete countdown (e.g., failing fixtures `N → 0`).
4. **Phase 2 — upgrade second.** Only after parity passes, apply structural improvements, simplifications, or firmware optimizations—measuring before and after with [benchmark audit](../bench-audit/SKILL.md).
5. **Structural logic over regex band-aids.** Prefer ASTs, parsers, or proper algorithms over fragile regex patches and magic constants.
6. **Verify wiring and output.** Run [wiring audit](../wiring-audit/SKILL.md) to confirm the ported subsystem is actually called by production code and matches reference outputs.
