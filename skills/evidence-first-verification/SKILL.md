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

1. **Verify against live sources.** Check actual files, docs, runtime output, or small targeted probes before asserting behavior or causes. Never guess.
2. **Test against realistic state.** Run unit and integration suites against real database records or faithful fixtures (e.g., `cargo test`, `uv run pytest`, `uv run python manage.py test`, `unittest`, or `node --test`) rather than mocking away the layer you changed.
3. **Editable installs without gratuitous bumps.** When iterating on local multi-package workspaces (e.g., Python `uv`), refresh editable installs (`uv pip install --no-deps -e ...`) without bumping package versions unless a release tag is explicitly requested.
4. **Selective, clean commits.** Stage and commit **only** task-scoped files. Leave pushing branches and tags to the owner unless explicitly asked.

## Completion Criteria

- Exact verification commands run and their results (pass/fail counts, errors) are reported verbatim.
- Any unverified paths or skipped checks are explicitly listed.
- `git status` / `git diff --cached` confirms only task-scoped files are committed.
