---
name: our-way
description: >-
  Apply the four-pillar SrStack operating ethos ("Our Way"): packages not copies
  (framework as thin bridge), data over code through a guarded integration
  pipeline, fix root causes with mandatory live console proof, and record
  material work while shipping in tight verified loops. Use as a quick
  alignment check before designing, refactoring, debugging, or shipping changes.
---

# Our Way

Four rules that keep a codebase modular, secure, honest, and easy to evolve across any language.

## 1. Packages, not copies — the framework is only the bridge
- Keep reusable logic in framework-free core packages (pure Python, Rust crates, or plain TS modules) with zero ORM or web-framework imports.
- The host app owns only DB models, migrations, HTTP views/routes, and thin bridges/ports into those cores.
- Details: [`core-architecture-principles`](../core-architecture-principles/SKILL.md).

## 2. Data over code, through one pipeline
- Add new providers, connectors, integrations, channels, or backends as declarative rows/configs—never per-vendor `if`/`elif` trees or ad-hoc HTTP clients.
- Route outbound service integrations through a shared egress pipeline. Apply SSRF protection, timeouts, circuit breakers, and credential injection where relevant. Seal secrets at rest and keep tokens out of user-facing output.

## 3. Fix the cause with proof, never delete or guess
- **Every fix requires live console proof before it can be called complete.** Run the smallest command that exercises the affected behavior through its normal entry point. Share the copy-pasteable command and its observed result.
- Fix the root cause and preserve working fallback behavior and public compatibility. Use [evidence-first verification](../evidence-first-verification/SKILL.md) for reproduction, red-before-green checks, and reporting unavailable proof.

## 4. Record material work and ship in tight loops
- Use [SrStack Mode](../srstack-mode/SKILL.md) to choose the fast path for small fixes or the full path for higher-risk work and milestones.
- Record material decisions, milestone evidence, and open gaps in the relevant plan or tracker. Use [plans and decisions](../plans-and-decisions-log/SKILL.md) for those records and [session discipline](../session-discipline/SKILL.md) for scope and closeout.
