---
name: srstack-mode
description: >-
  Entry-point router for the SrStack engineering system. Activate when starting
  a new project, planning a feature, writing or optimizing hot paths/decoders,
  auditing benchmarks, reviewing a diff, verifying changes, or handing off a
  session. Routes the agent to the exact SrStack skill(s) needed without loading
  all of them at once.
---

# SrStack Mode (Router)

Route each phase of work to the matching `SrStack` skill. Load only the skills the current task actually triggers.

## Routing Table

| Task / Trigger | Load Skill |
|---|---|
| Quick alignment check on our 4 core engineering pillars | [`our-way`](../our-way/SKILL.md) |
| Starting or initializing a new repo (any language) | [`project-bootstrap`](../project-bootstrap/SKILL.md) |
| Designing a new crate, package, service, or API boundary | [`core-architecture-principles`](../core-architecture-principles/SKILL.md) |
| Designing or building UI components, apps, design systems, or SDKs | [`ui-architecture`](../ui-architecture/SKILL.md) |
| Planning features, logging shipped work, or tracking `P0`/`P1`/`P2` issues | [`plans-and-decisions-log`](../plans-and-decisions-log/SKILL.md) |
| Writing/optimizing decoders, codecs, parsers, or hot loops (any language) | [`firmware-rules`](../firmware-rules/SKILL.md) (Rust: [`rust-firmware-rules`](../rust-firmware-rules/SKILL.md)) |
| Reviewing or writing speed, FPS, startup, or binary-size benchmarks (any language) | [`bench-audit`](../bench-audit/SKILL.md) (Rust: [`rust-bench-audit`](../rust-bench-audit/SKILL.md)) |
| Debugging, verifying fixes, editable installs, or committing cleanly | [`evidence-first-verification`](../evidence-first-verification/SKILL.md) |
| Opening a PR, setting up lints/CI, checking licenses, or vendoring deps (any language) | [`pr-and-vendor-hygiene`](../pr-and-vendor-hygiene/SKILL.md) (Rust: [`rust-pr-and-vendor-hygiene`](../rust-pr-and-vendor-hygiene/SKILL.md)) |
| Starting, focusing, or closing a build session (one milestone, capture ideas) | [`session-discipline`](../session-discipline/SKILL.md) |
| Ending a long session, compacting context, or resuming work | [`leftovers-handoff`](../leftovers-handoff/SKILL.md) |

## Default Lifecycle Flow

1. **Orient:** read `leftovers.md`, `plans/issue_and_new_features.md` (if present), and recent `git log` commits to understand real repo state; otherwise offer [`project-bootstrap`](../project-bootstrap/SKILL.md).
2. **Design (plan-first):** apply [`core-architecture-principles`](../core-architecture-principles/SKILL.md) and write the plan/decision entry before coding non-trivial changes.
3. **Build:** apply [`firmware-rules`](../firmware-rules/SKILL.md) (Rust: [`rust-firmware-rules`](../rust-firmware-rules/SKILL.md)) on decoders/hot paths and reuse existing core code before writing new code.
4. **Verify:** run [`evidence-first-verification`](../evidence-first-verification/SKILL.md) (and [`bench-audit`](../bench-audit/SKILL.md), Rust: [`rust-bench-audit`](../rust-bench-audit/SKILL.md), if making any performance or size claim).
5. **Adversarial diff check:** before finalizing a non-trivial diff, try to break your own change—check untrusted-input bounds, error/OOM paths, hot-path allocations, outbound egress/SSRF/secret handling, missing regression tests, and unrelated edits outside task scope.
6. **Hand off:** make selective task-scoped commits (leave push/tags to the owner unless asked) and update `leftovers.md` and `plans/issue_and_new_features.md`.
