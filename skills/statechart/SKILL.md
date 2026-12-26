---
name: statechart
description: >-
  Use when designing a multi-state workflow, lifecycle, editor, retry loop, or
  protocol: model it as an explicit tagged-union state machine with a separate,
  uncompressed Mermaid diagram before coding, eliminating boolean soup and
  invalid transitions. Optionally verify critical invariants with a TLA+ model
  (reporting the shortest counterexample path) or Lean proof.
---

# Statechart

Before coding any multi-state workflow (interactions, async jobs, retries, circuit breakers, sync/payment lifecycles), model it explicitly instead of piling up booleans (`isLoading && !hasError && isRetrying`).

## Workflow

1. **Draw a separate, uncompressed Mermaid diagram in `plans/`.** One `stateDiagram-v2` or `flowchart` per subsystem or user journey—never compress unrelated flows into one giant diagram, and archive rather than delete old diagrams when updating.
2. **Replace boolean soup with a tagged union / enum.** Give each state its own variant carrying **only** the data valid in that state (e.g., `Pending { target, start }`, `Panning { last }`, `Selecting { anchor, additive }`).
3. **List every transition, guard, and invalid move.**
   - `State + Event [Guard] → NextState + SideEffect`
   - Explicitly reject or no-op impossible transitions instead of letting them corrupt state.
   - Include resilience states where relevant (`RetryWait`, `CircuitOpen`, `Failed`, `Closed`).
4. **Design for suspension.** Keep state values plain and serializable so sessions, jobs, or workers can suspend, persist, and rehydrate cleanly.
5. **Formal check (optional — for high-stakes concurrency, protocols, or invariants).**
   - **TLA+ / TLC:** specify states, `Init`, `Next`, and invariants (safety + liveness). Run TLC when available; if an invariant fails, **capture and draw the shortest counterexample path** as a Mermaid sequence/state trace (`S₀ → S₁ → ... → violation`), fix the model first, then mirror the fix in code.
   - **Lean:** prove key invariants or impossible transitions mathematically when deterministic logic warrants proof beyond bounded model checking.
   - Report whether TLC/Lean was actually executed (with command + output) or only sketched. Never claim a model is verified without running the checker.
6. **Prove transitions and wiring.**
   - Test both **valid** transitions and **invalid/duplicate** events through the real state-machine entry point ([evidence-first verification](../evidence-first-verification/SKILL.md)).
   - Confirm no state or event is orphaned/dead ([wiring audit](../wiring-audit/SKILL.md)).

## Pairing

- Use [console spike](../console-spike/SKILL.md) to probe a single risky transition or API behavior against the chart before coding.
- Use [idea simulation](../idea-simulation/SKILL.md) to run the same sequence of valid, duplicate, and invalid events across 2–3 competing implementations and promote the winner.
