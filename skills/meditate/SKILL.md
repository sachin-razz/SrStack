---
name: meditate
description: >-
  Use when auditing brain/ lessons against .agents/skills/ and AGENTS.md: spot
  contradictions, promote recurring rules into automated checks or minimal skill
  updates, prune stale/duplicate prose, and keep the instruction stack lean and
  honest.
---

# Meditate

Periodically (after several `reflect` entries accumulate, or when rules feel bloated or contradictory), audit `brain/` against `.agents/skills/` and repo instructions so the stack gets **sharper and smaller**—never larger by default.

## Workflow

1. **Map what exists (no edits yet).** Read `brain/README.md`, `brain/lessons.md`, `plans/decisions.md`, and the relevant `.agents/skills/*/SKILL.md` files. Note duplicates, contradictions, and stale entries.
2. **Enforce before prose (`rules into checks`).** For each `active` lesson in `brain/lessons.md`, pick the strongest, lightest home in priority order:
   1. **Type, lint, or regression test** — verify a realistic violation fails that normal check, then mark the lesson `enforced-by-check:<path>` (and trim any redundant prose reminder).
   2. **Single existing skill edit** — only if judgement/timing matters before commands run and no check can catch it. Update the owning skill with 1–2 lines; mark `promoted-to-skill:<name>`.
   3. **Keep in `brain/lessons.md`** — if it is repo-specific context or too rare to belong in a shared skill.
   4. **Prune** — if obsolete, superseded by `plans/decisions.md`, or contradicted by live repo behavior.
3. **Detect contradictions & bloat.** Flag:
   - Two skills giving conflicting instructions.
   - Rules in `brain/` that duplicate `leftovers.md`, `plans/decisions.md`, or `plans/implemented-log.md`.
   - Unread/overgrown skill prose that can be cut without losing a real check.
4. **Apply only verified, minimal edits.** Never delete safety, security, or approval rules without explicit owner confirmation. Keep edits to `SrStack` skills clean and reviewable ([interrogate diff](../interrogate-diff/SKILL.md)).
5. **Respect ownership.** Do not rewrite `leftovers.md`, `plans/decisions.md`, or `plans/implemented-log.md` during `meditate` unless specifically asked—only update `brain/` and the targeted skill rule(s).

## Output

Return a compact table of actions:

| Item | Action (`check` / `promote` / `keep` / `prune` / `conflict`) | Target | Evidence |
| :--- | :--- | :--- | :--- |

Then note net lines added vs. removed across skills and `brain/`.
