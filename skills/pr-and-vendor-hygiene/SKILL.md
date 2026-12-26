---
name: pr-and-vendor-hygiene
description: >-
  Enforce clean repository, PR, dependency, and vendoring hygiene in any
  language: small readable files, domain-agnostic cores, red-before-green
  regression tests, proof commands, full transitive license-tree probing, and
  byte-identical vendoring with dated patch ledgers. Use when opening/reviewing
  PRs, adding dependencies, or vendoring and patching third-party code.
---

# PR and Vendor Hygiene (Any Language)

Keep repositories small, auditable, legally clean, and safe to fork or vendor. For Rust `Cargo.toml` lints and `cargo deny` defaults, see [`rust-pr-and-vendor-hygiene`](../rust-pr-and-vendor-hygiene/SKILL.md).

## Coding & PR Discipline

- **One running PR per line of work:** branch before editing (never commit straight to `main`) and keep pushing commits to the existing open PR instead of opening a new PR per commit.
- **Announce removals, not just additions:** when revising a plan or PR on review feedback, explicitly list what was dropped and why—diff successive versions instead of answering from memory.
- **Committed schema migrations, never `db:push`:** generate the migration, read the SQL (drops, type changes, `NOT NULL` without default), then run migrate; prove risky migrations on a scratch DB first.
- **Safe local git & Python tooling:** in scripts or test fixtures that run `git commit`, pass `-c commit.gpgsign=false -c tag.gpgsign=false -c gpg.program=false` (and `GIT_TERMINAL_PROMPT=0`) so Pinentry never spams passphrase dialogs. For Python, use `uv run --with <pkg>` or `uv venv`—never global `pip install`.
- **Port real code, never guess patterns:** when porting a library or upstream feature, read and port the actual implementation—do not infer behavior from filenames or "recreate the pattern."
- **Never publish privately owned code/packages:** do not push proprietary packages to PyPI/npm or publish repos publicly without explicit owner approval.
- **No emojis in code, docs, or deliverables:** keep engineering output plain and professional.
- **Small files:** keep source files readable whole (target **< 250 lines** where practical).
- **Domain-agnostic core:** keep product/UI/domain vocabulary out of low-level engine or library packages.
- **Red-before-green regression tests:** prove every bug fix's regression test fails before the fix and passes after.
- **Copy-pasteable proof command:** every shipped item includes a single console command that demonstrates it working.
- **Explicit breaking-change ledger:** breaking API changes are allowed when justified, provided every break is listed in the item's implementation notes.
- **Full license-tree probe:** inspect the *entire transitive dependency tree* before adding any dependency—accept permissive licenses (MIT, Apache-2.0, BSD-2/3-Clause, Zlib); escalate anything else before adopting.
- **CI gates:** run format, strict lint/typecheck, tests, and license checks on every PR.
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
