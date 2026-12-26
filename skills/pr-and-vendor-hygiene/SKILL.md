---
name: pr-and-vendor-hygiene
description: >-
  Enforce clean repository, PR, dependency, and vendoring hygiene in any
  language. Use when handling commits or PRs, adding dependencies, or
  vendoring and patching third-party code.
---

# PR and Vendor Hygiene (Any Language)

Keep repositories small, auditable, legally clean, and safe to fork or vendor. For Rust `Cargo.toml` lints and `cargo deny` defaults, see [`rust-pr-and-vendor-hygiene`](../rust-pr-and-vendor-hygiene/SKILL.md).

## Coding & PR Discipline

- **Git and PR scope.** Follow the repository and user’s branch policy. For authorized commits, inspect status and the staged diff and include only task-scoped changes. Reuse the active PR for the same line of work when the task authorizes an update. Push, tag, or update external PRs only with applicable authorization. Public release of privately owned code or packages requires explicit owner approval.
- **Review revisions.** Diff successive versions and call out material removals and their reasons.
- **Committed schema migrations, never `db:push`:** generate the migration, read the SQL (drops, type changes, `NOT NULL` without default), then run migrate; prove risky migrations on a scratch DB first.
- **Safe local git & Python tooling:** in scripts or test fixtures that run `git commit`, pass `-c commit.gpgsign=false -c tag.gpgsign=false -c gpg.program=false` (and `GIT_TERMINAL_PROMPT=0`) so Pinentry never spams passphrase dialogs. For Python, use `uv run --with <pkg>` or `uv venv`—never global `pip install`.
- **Port real code, never guess patterns:** when porting a library or upstream feature, read and port the actual implementation—do not infer behavior from filenames or "recreate the pattern."
- **No emojis in code, docs, or deliverables:** keep engineering output plain and professional.
- **Small files:** keep source files readable whole (target **< 250 lines** where practical).
- **Verification.** Use [evidence-first verification](../evidence-first-verification/SKILL.md) for regression evidence and the PR proof command.
- **Compatibility.** Record intentional breaking changes in the item’s implementation notes.
- **Full license-tree probe:** inspect the *entire transitive dependency tree* before adding any dependency—accept permissive licenses (MIT, Apache-2.0, BSD-2/3-Clause, Zlib); escalate anything else before adopting.
- **PR gates.** Run the repository’s required checks. For PRs, the baseline is formatting, strict lint or type checking, tests, and dependency license checks where applicable.
- **PR template:** link the plan section, include a one-line verification command, and confirm no unintended hot-path allocations/regressions and permissive licenses on new dependencies.

## Vendoring Ledger (`vendor/README.md`)

When vendoring a third-party library or crate:

1. Commit the upstream source **byte-identical** in its first commit.
2. Keep upstream's test suite/fixtures as your trim guard.
3. Log every local patch in `vendor/README.md` with:
   - **Date & commit SHA**
   - **What changed & why**
   - **Guard test / fixture count**
   - **Measured size, allocation, or speed delta**
4. **Monthly vendor review:** diff each vendored dependency against upstream monthly, cherry-pick intentionally, and record the review in `vendor/README.md`.
5. **Rename misleading forks:** once a vendored dependency diverges from upstream compatibility or wire format, rename it (retaining upstream's license and copyright notice) so its name never implies compatibility it lacks.
