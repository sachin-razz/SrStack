---
name: our-way
description: >-
  Apply the four-pillar SrStack operating ethos ("Our Way"): packages not copies
  (framework as thin bridge), data over code through one guarded pipeline, fix
  root causes with live proof (never delete fallbacks or guess), and track
  everything in plans/ while shipping in tight verified loops. Use as a quick
  alignment check before designing, refactoring, debugging, or shipping changes.
---

# Our Way

Four rules that keep a codebase modular, secure, honest, and easy to evolve across any language.

## 1. Packages, not copies — the framework is only the bridge
- Keep reusable logic in framework-free core packages (pure Python, Rust crates, or plain TS modules) with zero ORM or web-framework imports.
- The host app owns only DB models, migrations, HTTP views/routes, and thin bridges/ports into those cores.
- Details: [`core-architecture-principles`](../core-architecture-principles/SKILL.md).

## 2. Data over code, through one pipeline
- Add new providers, connectors, voices, personas, or payment rails as declarative rows/configs—never per-vendor `if`/`elif` trees or ad-hoc HTTP clients.
- Route every external call through one shared egress pipeline (SSRF guard, circuit breaker, timeouts, credential injection), with secrets sealed at rest and tokens never leaked to users.

## 3. Fix the cause with proof, never delete or guess
- Ground every claim in actual code, docs, or a live probe/console command—never memory.
- Fix root causes instead of deleting fallback behavior.
- Write tests that fail against the bug before passing after the fix, and keep old public names as aliases when renaming or moving so nothing breaks.
- Details: [`evidence-first-verification`](../evidence-first-verification/SKILL.md).

## 4. Track everything in `plans/` and ship in tight loops
- Record decisions, probes, and open gaps in `plans/issue_and_new_features.md` (`open` · `in progress` · `done`).
- Verify with realistic DB records and unit/integration tests after every change.
- Update local editable packages without unnecessary version bumps, and commit cleanly (task-scoped files only).
- Details: [`plans-and-decisions-log`](../plans-and-decisions-log/SKILL.md) · [`session-discipline`](../session-discipline/SKILL.md).
