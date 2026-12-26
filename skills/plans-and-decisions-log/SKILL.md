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

- **Plan-first rule:** write a short section in the plan before building non-trivial architectural changes so design, trade-offs, and verification criteria are agreed upfront.
- **Owner plan files** (e.g., `plans/architecture.md`, `plans/roadmap.md`): treat as read-only unless explicitly asked to edit or commit them.
- **Agent execution log** (e.g., `plans/implemented-log.md`): record what was actually built, measured, and verified, with commit SHAs, dates, and a copy-pasteable verification command.

## Explicit Status Tags

Prefix every feature or module section heading with one status tag:

- **`[IMPLEMENTED]`** — exists in the repo today, with test/file evidence.
- **`[IN PROGRESS]`** — partially built; state what is done and what remains.
- **`[PLANNED]`** — design only; **never** refer to unbuilt crates, modules, or scripts in present tense as if they exist.
- **`[REJECTED]`** — evaluated and declined.

## "Measured and Decided" Ledger

Maintain a short section titled **Measured and decided (do not re-propose)** so future sessions skip dead ends:

| Idea | Decision | Evidence / Measurement | Date |
|---|---|---|---|
| Example: `opt-level = "z"` | Rejected | -70 KB download, +25% slower doc load | YYYY-MM-DD |

## Reference-Architecture Mining

When exploring external systems before designing a subsystem, capture a compact synthesis matrix:
- **Source system** -> **Mechanism** -> **Why it fits / does not fit** -> **Target crate/module**.
Keep only mechanisms you actually adopt or explicitly reject.
