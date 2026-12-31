---
name: srstack-mode
description: >-
  Entry-point router that picks SrStack's fast or full workflow and loads only
  the specialist skills needed. Use when starting a project, planning or
  building a feature, fixing a bug, porting code, auditing benchmarks/wiring,
  reviewing a diff, or handing off a session.
---

# SrStack Mode

Follow the user's scope and the repository's requirements first. Use this router to select a workflow and the skills needed for it. In your reply, name each skill you read this session and the specific decision it changed.

## Choose a path

**Fast path.** Use for a localized, reversible fix with an observable outcome and a small regression surface. Examples include correcting a CLI label, fixing a broken button handler or layout glitch, or restoring an existing validation branch.

1. Read the touched code and the closest test or caller. Reproduce the problem with the smallest real console command and identify one neighboring behavior to preserve.
2. Make the smallest fix that addresses the cause. Compare plausible alternatives when they differ materially. Use the existing regression coverage, or add a focused test when it would catch a case the suite misses.
3. Follow [evidence-first verification](../evidence-first-verification/SKILL.md). Rerun the reproduction and the relevant regression check, then give the user the shortest copy-pasteable proof command and its result.

The fast path skips milestone planning, broad audits, and handoff updates unless the user or repository requires them. Add a negative-control case only when the change could silently accept bad input or declare success too early. Either path still runs applicable repository gates.

**Full path.** Use for a milestone, a cross-component change, a change to persisted state or migration behavior, a public contract or security boundary, concurrency or process cleanup, a dependency change, or a measured performance claim. Switch to it if a small fix reveals one of those risks or the console evidence shows a wider blast radius. Carry forward the evidence already collected.

1. Read the current handoff, relevant tracker item, and recent history. Record any material design decision in the appropriate existing plan or decision log before changing implementation.
2. Load the relevant specialists below. Keep the change within the active milestone.
3. Prove the behavior through the real entry point. **Before you trust a PASS, build one case that deserves to fail but could fool the check:**
   > What bad behavior could still produce the expected output? Name one way it could happen one layer outside the thing you’re measuring. Run the smallest fixture that does it through the real entry point. Before tightening a guard, use the contract to decide which states are valid. Vary the signal and what it represents independently, and take the expected outcomes from the contract.

   Timebox finding it to 10 minutes and reuse that fixture for red-before-green and load-bearing deletion checks; if no credible case is found, record which assumption remains untested. Review affected failure paths and invariants, especially bounds, cleanup, compatibility, secrets, and unrelated edits.
4. Follow the repository's closeout workflow. Update the implementation record, issue tracker, or handoff when each has new information, and list any unprompted taste or design decisions made along with the other options considered.

The live console proof applies to both paths. A real local process, file, database fixture, browser flow, or relevant inspection command can supply the evidence. Report an unavailable check explicitly and keep claims within what the completed checks actually show.

## Skill ownership

| Need | Skill |
|---|---|
| Quick alignment check on our 4 core engineering pillars | [Our way](../our-way/SKILL.md) |
| Over-cautious / speculative design: ship simple first, collect data, measure before hardening | [Simple first](../simple-first/SKILL.md) |
| Initialize a new repository | [Project bootstrap](../project-bootstrap/SKILL.md) |
| Boundaries, line framing, parsing, core APIs, or state — *validate/normalize at the edge; extend the existing owner before adding a second path* | [Core architecture principles](../core-architecture-principles/SKILL.md) |
| Multi-state workflows, web app flows, DB/API status schemas, or adding a 2nd/3rd `is*`/`has*`/`*_at` flag | [Statechart](../statechart/SKILL.md) |
| Design or build UI or UI SDKs | [UI architecture](../ui-architecture/SKILL.md) |
| Design product flows, onboarding, trust, or UX around human psychology | [Product psychology](../product-psychology/SKILL.md) |
| Ship SEO, OG images, shareable links, or prefilled try-it pages | [SEO and shareability](../seo-and-shareability/SKILL.md) |
| Plan, record a design decision, or update delivery status | [Plans and decisions log](../plans-and-decisions-log/SKILL.md) |
| Parsers, memory, errors, or hot loops — *bound inputs, reuse buffers, no panics (Rust: read the `rust-` companion for `Result`/alloc/`unsafe`/Kani)* | [Firmware rules](../firmware-rules/SKILL.md), plus [Rust firmware rules](../rust-firmware-rules/SKILL.md) |
| Measure speed, FPS, startup, allocations, or size — *warmup, tail percentiles, raw+compressed (Rust/WASM: read the `rust-` companion for `black_box`/allocs)* | [Benchmark audit](../bench-audit/SKILL.md), plus [Rust benchmark audit](../rust-bench-audit/SKILL.md) |
| Test a feature's implementation approach before building (propose alternatives if it fails) | [Console spike](../console-spike/SKILL.md) |
| Simulate and compare 2–3 competing ideas before building | [Idea simulation](../idea-simulation/SKILL.md) |
| Any change, fix, plan, or diff review where a mistake could ripple outside the edited lines (callers, external contracts, delayed state, failure cascades, UX defaults, config/moves/rules) — scale depth to risk | [Blast radius](../blast-radius/SKILL.md) |
| Port an external library or feature in-tree (license first, 1:1 parity then upgrade) | [Clean-room porting](../clean-room-porting/SKILL.md) |
| Check if new subsystems have real callers, no stubs, and ground-truth output | [Wiring audit](../wiring-audit/SKILL.md) |
| Adversarially try to break your own diff before commit or PR | [Interrogate diff](../interrogate-diff/SKILL.md) |
| Diagnose, reproduce, and verify behavior | [Evidence-first verification](../evidence-first-verification/SKILL.md) |
| Format, lint, repo gates, commits/PRs, deps, or vendoring — *Rust: read the `rust-` companion for `cargo fmt`/`clippy`/`test`/`deny` even when not committing* | [PR and vendor hygiene](../pr-and-vendor-hygiene/SKILL.md), plus [Rust PR and vendor hygiene](../rust-pr-and-vendor-hygiene/SKILL.md) |
| Keep scope, clean up resources, or resume a session | [Session discipline](../session-discipline/SKILL.md) |
| Write or read the resume point for substantial work | [Leftovers handoff](../leftovers-handoff/SKILL.md) |
| Capture durable lessons and gotchas after a win, mistake, or milestone | [Reflect](../reflect/SKILL.md) |
| Audit lessons against skills/rules, resolve contradictions, and prune stale prose | [Meditate](../meditate/SKILL.md) |

The general skills own shared rules. The Rust skills add language-specific checks and link back to the shared rule when needed. Reuse context already loaded in the session.
