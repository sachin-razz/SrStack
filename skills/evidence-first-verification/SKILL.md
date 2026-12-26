---
name: evidence-first-verification
description: >-
  Debug and verify changes against live files, docs, probes, real database
  records, and project test suites—never guesses. Use when diagnosing bugs,
  validating edits, installing editable local packages, or preparing selective
  task-scoped commits.
---

# Evidence-First Verification

Verify every claim, root cause, and fix against live evidence before reporting done.

## Practices

1. **Verify against live sources.** Check actual files, vendor docs, runtime output, or small targeted probes before asserting behavior, scopes, endpoints, versions, or pricing. Never guess from memory; flag anything unconfirmed.
2. **Check the measurement instrument first.** Before trusting a metric or regression report, verify the harness and baseline (resolved config/data paths, regex boundaries, pre-repair labels).
3. **Identify the counter-example before fixing.** Before writing a fix, pick the input that must *not* change and test against it first so fixing one bug does not regress ten others.
4. **Debug via minimal console probes.** Add targeted trace output and rerun the one failing command instead of reasoning in the abstract; hand back a copy-pasteable one-liner proving the fix. For restart bugs, check stale persistent state (caches, lock files, config, serialized state) before suspecting code.
5. **Stress-test in a scratchpad first.** For tricky or risky logic, prototype and stress-test it in a disposable scratch script before wiring it into main files.
6. **Don't stop at the first working fix.** Probe one layer deeper before calling a failure "external / unfixable" or wrapping a dead dependency in retries; compare plausible root-cause fixes and verify the chosen one live.
7. **Fix the root cause—never delete to silence a bug.** Check usage and impact before removing any code, import, test, or feature. Do not drop working functionality to make an error disappear.
8. **Test against realistic state, offline, with small fixtures.** Run unit and integration suites against real database records or faithful fixtures (`cargo test`, `uv run pytest`, `uv run python manage.py test`, `unittest`, or `node --test`). Use the smallest real sample that exercises the path (save bandwidth and RAM). Never let tests or probes hit external networks—use `127.0.0.1` loopback fakes or the discard port (`127.0.0.1:9`), not real hosts or `.invalid` DNS lookups.
9. **Editable installs without gratuitous bumps.** When iterating on local multi-package workspaces (e.g., Python `uv`), refresh editable installs (`uv pip install --no-deps -e ...`) without bumping package versions unless a release tag is explicitly requested.
10. **Selective, clean commits.** Stage and commit **only** task-scoped files. Leave pushing branches and tags to the owner unless explicitly asked.

## Completion Criteria

- Exact verification commands run and their results (pass/fail counts, errors) are reported verbatim.
- Any unverified paths or skipped checks are explicitly listed.
- `git status` / `git diff --cached` confirms only task-scoped files are committed.
