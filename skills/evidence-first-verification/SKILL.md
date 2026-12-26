---
name: evidence-first-verification
description: Diagnose and verify changes through real console commands, using focused regression checks and copy-pasteable proof.
---

# Evidence-First Verification

Every completed fix needs live console proof. Run the smallest command that exercises the behavior through its normal entry point. Give the user a copy-pasteable command, preferably one line, and the observed result. Match the evidence to the claim. Compilation proves a build, and a mocked check proves only the behavior it exercises.

## Reproduce and fix

1. Run the failing command against the smallest realistic input. Confirm it uses the intended binary, config, target, and data. Identify a nearby behavior to preserve.
2. If the cause is unclear, add targeted diagnostics at the suspected boundary and rerun that command. For restart failures, check the relevant cache, lock file, config, or serialized state. Use a disposable probe to compare candidates when the failure is hard to isolate.
3. Ask whether the first working fix is the right fix. Check the dependency one layer up or down when the cause appears external. Compare a viable alternate path with retries or timeouts when a dependency may be unavailable. Preserve working behavior while resolving the cause.
4. Rerun the reproduction and the nearby regression check. For a bug with an uncovered failure mode, show the focused regression failing before the fix and passing after it. When the original red run is unavailable, say so and report the evidence actually collected.

## Choose the proof

- Use a local process, realistic fixture, scratch database, or loopback service by default. If the relevant behavior requires a live external target and the task authorizes it, use the smallest safe target that exercises that behavior. Keep automated regression tests isolated from external services.
- For docs, configuration, and skills, run the relevant validator, render, or read-only smoke check. State what the check covers. For a measured performance claim, use [benchmark audit](../bench-audit/SKILL.md).
- For editable local packages, confirm the test imports the edited source. Refresh the local install when needed and reserve version changes for release work.
- Report the exact command and outcome. If credentials, tooling, or a target make a check impossible, identify the blocker and the closest evidence obtained. Leave the unavailable behavior unverified.
