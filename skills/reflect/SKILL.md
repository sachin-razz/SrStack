---
name: reflect
description: >-
  Use when capturing durable engineering lessons, OS/tool gotchas, and recurring
  review or user corrections into brain/lessons.md after a debugging win,
  mistake, or milestone—without duplicating leftovers.md, plans/decisions.md,
  or plans/implemented-log.md.
---

# Reflect

At the end of a session, after a tricky bug, or right after a user correction, capture **only** reusable lessons worth remembering across future sessions into `brain/lessons.md`.

## Ownership Gate (Route to the Right File First)

Do **not** write everything to `brain/`. Put each item in its single owner:

- Active state, next step, open queue -> `leftovers.md` ([leftovers handoff](../leftovers-handoff/SKILL.md))
- Architectural trade-off / rejected approach -> `plans/decisions.md` ([plans and decisions](../plans-and-decisions-log/SKILL.md))
- Shipped milestone + commit SHA + verify command -> `plans/implemented-log.md`
- **Reusable lesson, OS/tool quirk, or repeated mistake/correction** -> **`brain/lessons.md`**

## Workflow

1. Scan the session for:
   - Bugs or false passes/fails caught by live proof or review.
   - Tool/OS surprises (e.g., debugger, kernel, compiler, test harness quirks).
   - Corrections the user had to give more than once or that would hurt if repeated.
2. Skip one-off typos, routine progress, and anything already enforced by a compiler lint or passing regression test (unless the *lesson* is still easy to repeat elsewhere).
3. Append concise entries (1–4 lines each) to `brain/lessons.md` using the template:
   - **Trigger / Mistake**
   - **Evidence** (exact command, error output, file, or commit SHA — never unverified guesses)
   - **Rule / Fix** (concrete, actionable)
   - **Status:** `active`
4. Keep `brain/README.md` index accurate if you add a new topic file under `brain/`.
5. Do not edit skills during `reflect`—leave skill audits, rule promotion, and pruning to [`meditate`](../meditate/SKILL.md).

## Output

Report the exact entries added (or `nothing durable to record`) and confirm zero overlap with `leftovers.md`, `plans/decisions.md`, and `plans/implemented-log.md`.
