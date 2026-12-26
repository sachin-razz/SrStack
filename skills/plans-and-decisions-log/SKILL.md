---
name: plans-and-decisions-log
description: >-
  Separate owner architecture plans from agent implementation notes, tag every
  section with explicit status ([IMPLEMENTED], [IN PROGRESS], [PLANNED],
  [REJECTED]), and maintain a "measured and decided" ledger so rejected ideas
  are not re-proposed. Use when writing plans, recording shipped work, or
  documenting architectural trade-offs.
---

# Plans and Decisions Log

Keep plans honest and stop future sessions from confusing aspirations with shipped code or re-proposing rejected ideas.

## Ownership Separation

- **Plan-first rule:** write a short section in the plan before building non-trivial architectural changes so design, trade-offs, and verification criteria are agreed upfront. Keep plan `.md` files free of speculative code blocks unless asked—treat any snippets as examples, not copy-paste spec.
- **Archive, don't delete:** when a plan grows large or sections become completed/obsolete, move them into `plans/archive/` with a link instead of deleting lines or letting one file balloon indefinitely.
- **Owner plan files** (e.g., `plans/architecture.md`, `plans/roadmap.md`): treat as read-only unless explicitly asked to edit or commit them.
- **Agent execution log** (e.g., `plans/implemented-log.md`): record what was actually built, measured, and verified, with commit SHAs, dates, and a copy-pasteable verification command.

## Explicit Status Tags

Prefix every feature or module section heading with one status tag:

- **`[IMPLEMENTED]`** — exists in the repo today, with test/file evidence.
- **`[IN PROGRESS]`** — partially built; state what is done and what remains.
- **`[PLANNED]`** — design only; **never** refer to unbuilt crates, modules, or scripts in present tense as if they exist.
- **`[REJECTED]`** — evaluated and declined.

## Primary Issue & Feature Tracker (`plans/issue_and_new_features.md`)

Track active issues and new features in `plans/issue_and_new_features.md` grouped by status (`open` · `in progress` · `done`). Use numbered entries that record:
- **Where it was found** (file/line, test, or probe)
- **What it blocks** (downstream tasks or users)
- **Agreed priority** (`P0` / `P1` / `P2`)
- **Decisions** made along the way
- **Probe / test results** proving reproduction or resolution

## "Measured and Decided" Ledger

Maintain a short section titled **Measured and decided (do not re-propose)** so future sessions skip dead ends:

| Idea | Decision | Evidence / Measurement | Date |
|---|---|---|---|
| Example: `opt-level = "z"` | Rejected | -70 KB download, +25% slower doc load | YYYY-MM-DD |

## Reference-Architecture Mining

When exploring external systems before designing a subsystem, capture a compact synthesis matrix:
- **Source system** -> **Mechanism** -> **Why it fits / does not fit** -> **Target crate/module**.
Keep only mechanisms you actually adopt or explicitly reject.
