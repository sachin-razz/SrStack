---
name: clean-room-porting
description: >-
  Port third-party libraries or reference implementations in-tree cleanly: check
  licenses first, read real source (never guess), achieve 1:1 parity before
  optimizing or redesigning, strip framework bloat into pure data/functions, and
  prefer structural/AST logic over regex band-aids. Use when porting,
  reimplementing, or extracting an external library or upstream feature.
---

# Clean-Room Porting

Port real behavior accurately first, then optimize. For vendoring upstream code directly without rewriting it, use [PR and vendor hygiene](../pr-and-vendor-hygiene/SKILL.md).

## Workflow

1. **Check license & IP boundaries *before* porting.** Inspect the upstream license and entire transitive tree first. Verify clean-room boundaries when isolating implementations across projects.
2. **Read the actual source.** Clone upstream into a local reference folder (kept **out of git commits** and excluded from routine inspections), and study the real implementation line-by-line (formulas, edge cases, error paths)—never infer behavior from filenames, abstracts, or memory.
3. **Strip framework bloat into pure data + functions.** Reduce class hierarchies, views, and DB models into minimal core specs (e.g., for providers: metadata, endpoints, default scopes, and a pure normalizer function) behind a thin host interface/protocol.
4. **Phase 1 — 1:1 parity first.** Port full behavior and upstream test fixtures before making architectural changes or optimizations. Track parity as a concrete countdown (e.g., differential diffs `N → 0`).
   - **For heavy native/complex stacks, use a 3-stage Strangler Fig port:**
     1. *Oracle:* run upstream temporarily for differential testing.
     2. *Rewrite:* port every subsystem in-tree.
     3. *Decommission:* unlink upstream once differential tests hit `0` diffs across the suite.
5. **Phase 2 — upgrade second.** Only after parity passes, apply structural improvements, simplifications, or firmware optimizations—measuring before and after with [benchmark audit](../bench-audit/SKILL.md).
6. **Structural logic over regex band-aids.** Prefer ASTs, parsers, or proper algorithms over fragile regex patches and magic constants.
7. **Extract safely & isolate.** Use **move + re-export alias + facade** when extracting modules into standalone packages, and isolate large ports in a staging repo/project before consolidating into the main codebase.
8. **Verify wiring and output.** Run [wiring audit](../wiring-audit/SKILL.md) to confirm the ported subsystem is actually called by production code, check ported LOC as a sanity gauge, and confirm parity against reference outputs.
