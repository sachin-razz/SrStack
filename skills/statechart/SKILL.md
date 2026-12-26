---
name: statechart
description: >-
  Use when designing a multi-state workflow, lifecycle, editor, retry loop, or
  protocol: model it as an explicit tagged-union state machine with a separate,
  uncompressed Mermaid diagram before coding, eliminating boolean soup and
  invalid transitions. Verify critical invariants via TLA+ (shortest
  counterexample path), Lean, or a bounded BFS script in research/.
---

# Statechart

Before coding any multi-state workflow (interactions, async jobs, retries, circuit breakers, sync/payment lifecycles), model it explicitly instead of piling up booleans (`isLoading && !hasError && isRetrying`).

## Workflow

1. **Draw a separate, uncompressed Mermaid diagram in `plans/`.** One `stateDiagram-v2` or `flowchart` per subsystem or user journey—never compress unrelated flows into one giant diagram, and archive rather than delete old diagrams when updating. Link the **owning enum/module path** directly under the diagram to catch diagram-to-code drift.
2. **Replace boolean soup with a tagged union / enum.** Give each state its own variant carrying **only** the data valid in that state (e.g., `Pending { target, start }`, `Panning { last }`, `Selecting { anchor, additive }`). Express transitions as a **pure, deterministic tick** (`step(state, event) → (next_state, effects[])`, zero IO or clock reads) so the same table/function drives production code, tests, and—when possible—generates the Mermaid diagram (no drift).
3. **List every transition, guard, and invalid move.**
   - `State + Event [Guard] → NextState + SideEffect`
   - Explicitly reject or no-op impossible transitions instead of letting them corrupt state.
   - Include resilience states where relevant (`RetryWait`, `CircuitOpen`, `Failed`, `Closed`).
4. **Design for suspension.** Keep state values plain and serializable so sessions, jobs, or workers can suspend, persist, and rehydrate cleanly.
5. **Check the 4 standard invariants.**
   - **No stuck states:** every non-terminal state has an exit, retry cap, or timeout.
   - **Idempotency:** duplicate or late events never double-charge, double-send, or corrupt state.
   - **Cancel & cleanup:** aborting mid-flight releases locks, timers, and temporary resources.
   - **Rehydration parity:** suspend → serialize → reload → resume produces the same next transition.
6. **Formal check (optional — for high-stakes concurrency, protocols, or invariants).**
   - **TLA+ / TLC:** specify states, `Init`, `Next`, and invariants (safety + liveness). Run TLC when available; if an invariant fails, **draw the shortest counterexample path** as a Mermaid trace (`S₀ → S₁ → ... → violation`), fix the model first, then mirror the fix in code.
   - **Lean:** prove key invariants or impossible transitions mathematically when deterministic logic warrants proof beyond bounded model checking.
   - **No TLC/Lean installed?** Write a small bounded **BFS state-explorer script in `research/`** over the finite `(state, event)` graph to check invariants and print the **shortest failing path** from the console.
   - Report whether TLC/Lean/BFS actually ran (with command + output) or was only sketched. Never claim a model is verified without running the checker.
7. **Turn counterexamples into regression tests & verify wiring.**
   - Convert every violating trace (`S₀ → S₁ → ... → violation`) into a **failing regression test** first (red-before-green), then verify it passes after the fix ([evidence-first verification](../evidence-first-verification/SKILL.md)).
   - Confirm no state or event is orphaned or missing from the diagram ([wiring audit](../wiring-audit/SKILL.md)).

## Formal Verification Guide (TLA+ vs. Lean 4 vs. BFS)

Pick the tool that matches the question—do not reach for all three on a simple UI form:

| Tool | Best for | Key output |
|---|---|---|
| **Bounded BFS (`research/`)** | Quick finite check with zero extra installs | Shortest counterexample path over reachable `(state, event)` pairs |
| **TLA+ / TLC** | Concurrent/distributed races, message reordering, retries | Shortest counterexample trace (`S₀ → S₁ → ... → violation`) |
| **Lean 4** | **Unbounded** proofs (all `n` clients, all sequence lengths), impossible states, executable spec | Kernel-checked proof with **zero `sorry` / `admit`** |

When using **Lean 4**:
1. **Model `State` and `Event` as `inductive` types** and define `def step (s : State) (e : Event) : State` (or `Option State` for rejected invalid moves) as a pure computable function.
2. **Test traces with `#eval`** so the same `step` function drives both simulation and proofs (zero spec-to-simulator drift).
3. **Define `inductive Reachable : State → Prop`** (`init` + `next` constructors) and prove invariants by induction—proving impossible states (`¬ Reachable badState`), idempotency (`step (step s e) e = step s e`), monotonicity (e.g., epoch/fence never decreases), and termination/bounded retries via a decreasing measure.
4. **No fake proofs:** forbid `sorry`, `admit`, and unreviewed axioms. Run `lean <file>.lean` or `lake build` fresh and report exit code (plus `#print axioms <theorem>` for critical theorems).
5. **Lean-first → Rust + Kani (optional pipeline for critical cores):** prove the pure design in Lean 4 first, implement the fast, bounded, safe production version under [firmware rules](../firmware-rules/SKILL.md) / [Rust firmware rules](../rust-firmware-rules/SKILL.md), replay Lean `#eval` traces through Rust to prevent drift, and run **Kani** (`#[kani::proof]`) on the real Rust code to catch panics, overflows, and out-of-bounds indexing. (Only add **Aeneas** later if the stabilized core warrants direct MIR-to-Lean proof.)

## Complex Systems

- **Orthogonal / parallel sub-states:** split independent concerns into separate sub-machines (e.g., `interaction`, `sync`, `persistence`) instead of one flat combinatorial enum; declare only explicit cross-machine guards.
- **Races & partial failures:** include duplicate deliveries, out-of-order events, retry arriving *after* cancel, and crash *between* write and ACK as explicit events in TLC/BFS.
- **Leases, epochs & fencing tokens:** model `lease_expired` and stale-epoch transitions so a slow/paused worker waking up late can never overwrite a newer owner's state.
- **Differential trace testing:** feed the same random/adversarial event sequences through both the model/BFS oracle and the real implementation, shrinking any mismatch to the shortest failing trace. Keep model bounds small so checks finish fast (e.g., `2` clients, `2` keys, `1` retry).

## Pairing

- Use [console spike](../console-spike/SKILL.md) to probe a single risky transition or API behavior against the chart before coding.
- Use [idea simulation](../idea-simulation/SKILL.md) to run the same sequence of valid, duplicate, and invalid events across 2–3 competing implementations and promote the winner.
