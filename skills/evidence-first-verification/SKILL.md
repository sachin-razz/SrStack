---
name: evidence-first-verification
description: >-
  Diagnose and verify changes through fresh live console commands, focused
  regression checks, and copy-pasteable proof. Use when debugging, fixing a
  bug, or about to claim work is complete, fixed, passing, or ready to commit.
---

# Evidence-First Verification

**No claim without fresh verification evidence.** Every completed fix needs live console proof run **in the current turn** through the normal entry point. Give the user a copy-pasteable command (preferably one line) and the observed result. Match the evidence to the claim: compilation proves a build, and a mocked check proves only the behavior it exercises.

## Fresh-Output Gate

Before claiming anything is fixed, passing, clean, or done:

1. **Identify** the exact command that proves the claim.
2. **Run** the full command fresh in this turn (never rely on a prior run or memory).
3. **Read** the full output, exit code, and failure count—never trust a subagent's summary without inspecting the actual output/diff.
4. **Verify** the output directly confirms the claim—and on high-risk checks (or whenever a check could silently accept bad input or declare success too early), run one **negative control** that deserves to fail through the real entry point (see `srstack-mode`). If not, state the actual status with evidence.
5. **Stop on red flags:** hedging words (`should`, `probably`, `seems to`), partial checks treated as full passes, or committing/pushing without a fresh run.

## Reproduce and fix

1. Run the failing command against the smallest realistic input. Confirm it uses the intended binary, config, target, and data. Identify a nearby behavior to preserve.
2. If the cause is unclear, add targeted diagnostics at the suspected boundary and rerun that command. For restart failures, check the relevant cache, lock file, config, or serialized state. Use a disposable probe to compare candidates when the failure is hard to isolate.
3. Ask whether the first working fix is the right fix. **Fix the pattern, not just the first instance:** find sibling checks, parsers, or callers with the same fault, and validate all bounds before writing disk artifacts. Check the dependency one layer up or down when the cause appears external. Compare a viable alternate path with retries or timeouts when a dependency may be unavailable. Preserve working behavior while resolving the cause.
4. Rerun the reproduction and the nearby regression check. For a bug with an uncovered failure mode, write the focused regression **through the public interface** (CLI, HTTP route, rendered UI/browser flow, public API, or real pipes/IO) rather than private helpers, derive expected values from the contract, and show it failing before the fix and passing after it. Assert the error type callers branch on—and the exact message when it is part of the user/CLI contract. When the original red run is unavailable, say so and report the evidence actually collected.

## Choose the proof

- **Keep tests deterministic (gate new `sleep()` / silence checks).** Scan the diff for newly added fixed `sleep()` calls or silence-window timeouts (`"no reply in 40 ms == blocked"`). Synchronize on real signals, events, barriers, or kernel state instead; when no barrier exists (e.g., OS exit/signal races), record the timing assumption explicitly and run the repro back-to-back 10–20× instead of guessing from one run. Script repeatable checks deterministically rather than relying on a one-time manual look.
- Use a local process, realistic fixture, scratch database, or loopback service by default. If the relevant behavior requires a live external target and the task authorizes it, use the smallest safe target that exercises that behavior. Keep automated regression tests isolated from external services.
- For websites and apps, verify the real rendered page/flow (console/network errors, empty/loading/error states, and responsive layout when UI changed).
- For docs, configuration, and skills, run the relevant validator, render, or read-only smoke check. State what the check covers. For a measured performance claim, use [benchmark audit](../bench-audit/SKILL.md).
- For editable local packages, confirm the test imports the edited source. Refresh the local install when needed and reserve version changes for release work.
- **Cite vendor facts & copy spec vectors.** Record external API facts (scopes, limits, formats, prices, deprecation dates) with `source_url` and `checked_at` verified from official docs—flag undocumented behavior explicitly instead of guessing. Copy test vectors verbatim from specs/RFCs, never memory.
- Report the exact command and outcome. If credentials, tooling, or a target make a check impossible, identify the blocker and the closest evidence obtained. Leave the unavailable behavior unverified.
