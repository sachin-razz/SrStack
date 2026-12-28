---
name: statechart
description: >-
  Use when designing, implementing, or reviewing any multi-state workflow,
  web app feature flow, DB/API status schema, lifecycle, probe, editor, retry
  loop, or protocol, including when the user shares a state diagram or asks an
  agent to follow one. Models it as a transition table plus tagged-union state
  machine with a Mermaid diagram, covers failure, cancel, timeout and cleanup
  paths, and verifies invariants with a bounded BFS script in research/, TLA+,
  or Lean.
---

# Statechart

Model a multi-state workflow explicitly before coding it, instead of piling up booleans (`isLoading && !hasError && isRetrying`).

**Quick flag test:** *if you're about to add a 2nd or 3rd `is*` / `has*` / `*_at` flag to track where something is in a process, stop and use `statechart`.* Skip it for pure CRUD tables, stateless calculations, or single-boolean toggles.

**The transition table is the source of truth.** The diagram is a view of it. A picture shows the happy path well and hides missing edges, so never implement from an image alone. If table, diagram, and code disagree, stop and report the mismatch.

## Workflow

### 1. Write the model in `plans/<subsystem>.md`

One file per subsystem or user journey. Include, in this order:

1. **Owner:** the enum and module path that implement it.
2. **States:** what each means, what data it holds, and whether it is terminal.
3. **Events:** who produces each one and what counts as evidence.
4. **Global rules:** transitions that apply to many states.
5. **Transition table.**
6. **Mermaid diagram** (`stateDiagram-v2` or `flowchart`), as text.
7. **Invariants.**

Archive old models rather than deleting them.

| From | Event `[guard]` | Evidence required | To | Effects |
| --- | --- | --- | --- | --- |
| `Idle` | `Start` | none | `Starting` | spawn child, start deadline |
| `Starting` | `Ready [run_id matches]` | listener owned by child | `Identified` | record listener identity |
| `Cleaning(reason)` | `CleanupDone` | child reaped, process group empty, sandbox removed | `Passed` or `Failed(reason)` | cancel timers |

### 2. Encode it

- One variant per state, carrying only the data valid in that state.
- A pure transition function: `step(state, event) -> (next_state, effects[])`. No I/O, no clock or random reads.
- Time enters as events. `step` asks for a timer; the driver sends back `DeadlineExpired`.
- Every effect reports its result as an event, including failure. No effect is assumed to have worked.
- Events carry a run or attempt ID, so results from an earlier attempt are rejected.
- Every `(state, event)` pair is a listed transition, an explicit ignore, or an explicit error. Avoid a catch-all branch that hides new states or events from the compiler.

### 3. Cover the paths that are not on the happy path

Walk every non-terminal state against this list. Write the answer down even when it is "cannot happen", with the reason.

- The effect fails.
- The deadline expires.
- The user or caller cancels.
- A child, peer, or dependency exits or disappears.
- A resource is replaced by a look-alike (same port, path, or name, different identity).
- The same event arrives twice, late, or out of order.
- The process crashes between doing an effect and recording it.

Also check:

- **Before the first state:** if setup fails after creating something, it still gets cleaned up.
- **Priority:** say which wins when two events race, such as success and cancel.
- **Evidence:** name the observer and the exact observation. "Handled" or "looks fine" is not evidence. Missing or ambiguous evidence is never success.
- **Stale proof:** if success depends on something proved earlier (identity, ownership, lease), check it again after the final action.
- **Cleanup:** success and failure both pass through it. It has its own bounded deadline, is safe to run twice, and keeps the original failure reason if cleanup also fails. If cleanup cannot be confirmed, end in a distinct state such as `CleanupFailed` and report what may be left behind.
- **Retries:** bounded, and each starts with fresh resources and a new attempt ID.

### 4. State the invariants

Start with these and add domain-specific ones:

- **No stuck states:** every wait has a deadline, and a terminal state is reachable from every state.
- **No false success:** the success state is reachable only with all required evidence.
- **Idempotency:** duplicate or late events never repeat an external effect or move the state.
- **Cancel and cleanup:** no terminal state is reached while locks, processes, timers, or temporary files are silently left over.
- **Rehydration parity (persisted workflows):** save, reload, and resume gives the same next transition. Persist pending effects with the state.

### 5. Verify

Pick by risk—do not reach for all three on a simple UI form. A simple UI flow needs only tests.

| Tool | Best for | Key output |
| --- | --- | --- |
| **Bounded BFS script in `research/`** | Quick finite check with zero extra installs | Shortest counterexample path over reachable `(state, event)` pairs |
| **TLA+ / TLC** | Concurrent/distributed races, message reordering, retries, liveness | Shortest counterexample trace (`S₀ → S₁ → ... → violation`) |
| **Lean 4** | **Unbounded** proofs (all `n` clients, all sequence lengths), impossible states, executable spec | Kernel-checked proof with **zero `sorry` / `admit`** |

When using **Lean 4**:

1. **Model `State` and `Event` as `inductive` types** and define `def step (s : State) (e : Event) : State` (or `Option State` for rejected invalid moves) as a pure computable function.
2. **Test traces with `#eval`** so the same `step` function drives both simulation and proofs (zero spec-to-simulator drift).
3. **Define `inductive Reachable : State → Prop`** (`init` + `next` constructors) and prove invariants by induction—impossible states (`¬ Reachable badState`), idempotency (`step (step s e) e = step s e`), monotonicity (e.g., epoch/fence never decreases), and termination/bounded retries via a decreasing measure.
4. **No fake proofs:** forbid `sorry`, `admit`, and unreviewed axioms. Run `lean <file>.lean` or `lake build` fresh and report exit code plus `#print axioms <theorem>` for critical theorems.
5. **Lean-first → Rust + Kani (optional pipeline for critical cores):** prove the pure design in Lean 4 first, implement the bounded, safe production version under [firmware rules](../firmware-rules/SKILL.md) / [Rust firmware rules](../rust-firmware-rules/SKILL.md), replay Lean `#eval` traces through Rust to prevent drift, and run **Kani** (`#[kani::proof]`) on the real Rust code to catch panics, overflows, and out-of-bounds indexing. (Only add **Aeneas** later if the stabilized core warrants direct MIR-to-Lean proof.)

Additional rules:

- A BFS should call the real `step` function where it can. A separate copy of the rules can drift.
- Reachability shows that an exit exists, not that it will be taken. For guaranteed progress, check liveness in TLC and state the fairness assumptions.
- Report the command run and its output. If nothing ran, say the model was only sketched.

### 6. Test and audit

- One test for every table row, including each failure edge.
- One test showing that rejected events leave state and effects unchanged.
- Turn each counterexample into a failing test first, then fix the model, then the code ([evidence-first verification](../evidence-first-verification/SKILL.md)).
- Check that no state, event, or effect is missing from the table, diagram, or code ([wiring audit](../wiring-audit/SKILL.md)).

## When an agent implements from a statechart

- Read the table and global rules before writing code.
- List gaps and ambiguities first. Ask about any that change behavior; do not invent a transition silently.
- Implement only listed transitions. A needed new one is added to the model first.
- Finish with a map from each table row to its code and test, marking any row not covered. For each row, ask: *“Where does the driver make this decision, and does the test force the race at that boundary?”*

## Reviewing a diagram someone else drew

Rebuild the table from it, run step 3 against every state, and report missing edges, uneven failure labels, and vague evidence. Check that labels are readable and that each edge's source is unambiguous; split a crowded chart or move shared failures into global rules.

## Web Apps & Schemas

For web and backend workflows (checkout/payments, auth/invites/OAuth, background jobs/webhooks, AI agent/streaming runs, uploads/sync/offline, approvals/wizards, WebSockets/media, interactive editors), map the transition table directly across all three layers—keep **static CRUD tables** with no lifecycle as plain typed schemas instead:

- **DB schema:** store an explicit `status` enum/constraint instead of nullable boolean soup (`is_paid`, `is_failed`, `cancelled_at`). Add DB `CHECK` constraints so state-specific columns (e.g., `failure_reason`, `paid_at`) are required in that state and forbidden in others.
- **API & concurrency:** enforce transitions server-side with compare-and-swap (`UPDATE ... WHERE id = ? AND status = ?`) and idempotency keys so double-clicks, refreshes, and duplicate webhooks cannot corrupt state or repeat effects. Return explicit `409 Conflict` (or idempotent replay) on disallowed moves.
- **Client UI:** drive buttons, spinners, error banners, and editable fields directly from the current state variant (TypeScript discriminated union / Zod schema)—never scattered `isLoading && !hasError && canSubmit` checks. Pair with [UI architecture](../ui-architecture/SKILL.md) and [product psychology](../product-psychology/SKILL.md).

## Larger systems

- **Orthogonal / parallel sub-states:** split independent concerns into separate sub-machines (e.g., `interaction`, `sync`, `persistence`) instead of one flat combinatorial enum; declare only explicit cross-machine guards.
- **Leases, epochs & fencing tokens:** model `lease_expired` and stale-epoch transitions so a slow/paused worker waking up late can never overwrite a newer owner's state.
- **Differential trace testing:** fuzz the model and the implementation with the same event sequences and shrink any mismatch to the shortest failing trace.
- Keep model bounds small, for example `2` clients, `2` keys, `1` retry.

## Pairing

- Use [console spike](../console-spike/SKILL.md) to probe a single risky transition or API behavior against the chart before coding.
- Use [idea simulation](../idea-simulation/SKILL.md) to run the same sequence of valid, duplicate, and invalid events across 2–3 competing implementations and promote the winner.
