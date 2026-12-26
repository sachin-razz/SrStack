---
name: session-discipline
description: >-
  Enforce focused build sessions: one milestone per session, separate Q&A from
  coding sessions, capture mid-task ideas in leftovers.md/ISSUES.md without
  derailing, and end every session clean with passing tests and no leaked
  secrets. Use when starting, running, or closing an implementation session.
---

# Session Discipline

Keep implementation sessions tight, single-goal, and clean from start to handoff.

## Rules

1. **One milestone per build session.** Pick one concrete deliverable from your tracker (`ISSUES.md` or `plans/issue_and_new_features.md`), finish it, verify it, and commit before starting the next. Stay on the active milestone—no mid-implementation pivots.
2. **Separate Q&A from build sessions.** Keep architecture exploration, brainstorming, and deep research out of active coding sessions. During Q&A, planning, or review, stay read-only—do not edit code without explicit permission.
3. **Capture, don't derail.** When a new idea, port, or optimization appears mid-task, drop a one-line entry into `leftovers.md` or `ISSUES.md` and return immediately to the active milestone.
4. **End every session clean.** Commit or stash working changes, run the project test suite (e.g., `cargo test`, `pytest`, `pnpm test`), close leaked ports and background shells, and update the **Where we stopped / Next step** section in `leftovers.md`.
5. **Protect scope and secrets.** Never commit secrets or unrequested changes outside the task scope.
6. **Protect the live dev server and browser.** Never kill a port with bare `lsof -ti tcp:<port> | xargs kill`—always filter with `-sTCP:LISTEN` so open browser tabs are not killed. Do not stop a running dev server for production builds; build into a separate directory (e.g., `NEXT_DIST_DIR=.next-build`) or ask first.
7. **Search transcripts before re-designing.** If the user says they already explained a requirement or vision, grep prior session transcripts for their own words before proposing a new design.

## Companion Skills (During the Build)

- **Before optimizing:** measure before/after numbers (latency, byte sizes, pass/catch rates) using [`bench-audit`](../bench-audit/SKILL.md).
- **On hot paths & untrusted IPC/wire input:** apply [`firmware-rules`](../firmware-rules/SKILL.md) (Rust: explicit errors with `thiserror`/`anyhow`, no panics, zero unnecessary allocations in per-turn loops).
- **With every bug fix or invariant:** add a regression test that fails without the fix ([`pr-and-vendor-hygiene`](../pr-and-vendor-hygiene/SKILL.md)).
