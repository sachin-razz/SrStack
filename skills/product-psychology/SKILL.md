---
name: product-psychology
description: >-
  Use when designing, reviewing, or reshaping product flows, onboarding,
  dashboards, or UX: apply real human psychology (zero-friction start, tactile
  mental models, live personalization, honest feedback, privacy by
  construction, and real-variant comparison).
---

# Product Psychology

Design products around how people actually think, feel, and behave—not how engineers wish they would.

## Core Principles

1. **Zero-friction start.** Let users create and experience value before forcing sign-up (e.g., private edit links or guest sessions instead of an upfront account wall).
2. **Minimize cognitive load.** Show only the decision needed right now (progressive disclosure, sensible defaults, chunking). Cut competing choices on critical screens (Hick's Law) and group related controls visually.
3. **Tactile, familiar mental models.** Anchor abstract software to real-world objects and familiar patterns (Jakob's Law). Solve blank-canvas paralysis with one concrete starting example, sample copy, or template.
4. **Show instant personalization.** Live previews using the user's *own* input (e.g., recipient name, title, or data) create immediate ownership and clarity before they commit.
5. **Personal touch & reciprocity.** Where products serve relationships or collaboration, small human details (voice, timing, shared state, easy reply on the same link) turn one-way tools into memorable loops.
6. **Fast, honest feedback & undo over warnings.** Make system state obvious immediately (loading, saved, failed, retrying). Prefer **keyboard-first actions + undo** over nagging `confirm()` dialogs, and write errors that say *what happened* and *how to fix it*.
7. **Honest data & privacy by construction.**
   - Show what users actually did—never invent testimonials, fake metrics, or misleading empty states. Say *why* a state is empty, and make every metric point at a **next action**.
   - Keep private user content, names in URLs, passwords, and edit tokens out of analytics and list views.
8. **Respect attention (anti-dopamine rigor).** Every notification, badge, or prompt must earn its interruption. Batch non-urgent updates and let users finish deep work without distraction.

## Comparing Visual Directions

When a design direction is open, **build 2–3 real working pages/variants** on shared data and logic behind a switcher so the owner chooses by seeing real UI—not text descriptions or ASCII previews. Keep shared logic clean so losing variants are cheap to delete.

## Normal-User Walkthrough (Check Before Shipping)

Walk through the flow as a tired first-time user with zero context (and check real UX/dropoff signals where analytics exist):
1. Within 5 seconds, is it obvious **what this is** and **what to click first**?
2. Where would they **hesitate, misread, or abandon**?
3. If something fails, can they **recover without losing work**?
4. Does every number and empty state tell the truth and suggest a **next action**?

For separating UI behavior from styling/tokens, pair with [UI architecture](../ui-architecture/SKILL.md).
