---
name: leftovers-handoff
description: >-
  Maintain a single leftovers.md handoff file for multi-session AI-assisted
  development so a new session resumes in one read without losing constraints,
  in-progress state, decisions, or dropped items. Use when starting a handoff,
  ending a long session, compacting context, or auditing dropped tasks across
  transcripts.
---

# Leftovers Handoff (`leftovers.md`)

Keep one `leftovers.md` at the repository root as the live handoff between sessions. Update it when substantial work changes the resume point or the repository requests an update. Routine fixes with no follow-up can close with their verification result in the response. Keep durable design decisions and delivery records in [plans and decisions](../plans-and-decisions-log/SKILL.md).

## Required Sections

```markdown
# <Project> leftovers (as of YYYY-MM-DD, commit `<short-sha>`)

## 0. Where things stand
- **Repo & workflow:** branch/PR rules, files never to auto-stage, commit rules.
- **Hard rules:** lint gates, max file size, license policy, domain boundaries.
- **What exists:** concise bullet list of implemented modules/features.
- **Numbers now:** every metric tagged with commit, command, date, and hardware.
- **Next-session prompt:** 1-2 line starter prompt pointing to section 1.

## 1. In progress
- Exact last commit/state and ordered next steps.

## 2. Approved queue
- Backlog in the owner's priority order.

## 3. Asked for earlier and not finished
- Items easy to drop across context compactions.

## 4. Waiting on owner decision
- Open forks blocked on human input, with concise options.

## 5. Big plans not started yet
- Major upcoming work parked until approved.

## 6. Housekeeping
- Periodic reviews, doc drift, cleanup tasks.

## 7. Transcript sweep (YYYY-MM-DD)
- Dropped requirements recovered after reviewing prior session notes/logs.
```

## Update Rules

- **Verify before recording.** Confirm file paths, commit SHAs, and artifact sizes on disk before writing them into `## 0`.
- **Link durable evidence.** Point to the existing verification or benchmark record for measurements. Keep the handoff focused on the number and context needed to resume.
- **Prune completed work.** Move finished items to git history / implementation notes rather than letting `leftovers.md` accumulate sediment.
- **Run a transcript sweep** after long multi-session pushes to catch forgotten requests and move them into `## 3` or `## 4`.
