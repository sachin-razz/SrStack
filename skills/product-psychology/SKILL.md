---
name: product-psychology
description: >-
  Use when designing, reviewing, or reshaping product flows, onboarding,
  pricing, notifications, or UX: apply evidence-based human psychology
  (cognitive load, mental models, habit loops, motivation, trust) without dark
  patterns.
---

# Product Psychology

Design products around how people actually think, decide, and stick with tools—not how engineers wish they would. Optimize for **clarity, trust, and genuine user progress**, never manipulation.

## Core Principles

1. **Minimize cognitive load.** Show only the decision needed right now (progressive disclosure, sensible defaults, chunking). Cut competing choices on critical screens (Hick's Law) and group related controls visually.
2. **Match existing mental models.** Prefer familiar patterns over clever novelty (Jakob's Law). Solve blank-canvas paralysis with one concrete starting example or template.
3. **Give fast, honest feedback.** Make system state obvious immediately (loading, saved, failed, retrying). Prefer **reversible actions + undo** over nagging confirmation modals, and write errors that say *what happened* and *how to fix it*.
4. **Build ethical habit & mastery loops.**
   - Clear trigger → lowest-friction core action → **real value reward** → small investment that improves future use.
   - Show honest progress (early win, clear next step, visible momentum) to build competence and autonomy—never fake streaks or artificial urgency.
5. **Design for trust & loss aversion.** Be explicit about cost, limits, permissions, and data deletion before the user commits. Never surprise users with hidden charges, silent data loss, or bait-and-switch defaults.
6. **Respect attention (anti-dopamine rigor).** Every notification, badge, or prompt must earn its interruption. Batch non-urgent updates and let users finish deep work without distraction.

## Ethical Red Lines (Never Ship)

- Fake scarcity, countdowns, or social proof.
- Confirm-shaming, guilt-trip copy, or hidden cancel/export paths.
- Infinite-scroll or variable-reward traps that exploit compulsion instead of delivering value.

## Normal-User Walkthrough (Check Before Shipping)

Walk through the flow as a tired first-time user with zero context:
1. Within 5 seconds, is it obvious **what this is** and **what to click first**?
2. Where would they **hesitate, misread, or abandon**?
3. If something fails, can they **recover without losing work**?
4. Does the product respect their **time, attention, and money**?

For separating UI behavior from styling/tokens, pair with [UI architecture](../ui-architecture/SKILL.md).
