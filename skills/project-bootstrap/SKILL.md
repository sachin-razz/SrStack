---
name: project-bootstrap
description: >-
  Bootstrap any new project (Rust, TypeScript/JS, Python, Go, or mixed) with the
  standard SrStack layout: plans/ directory (architecture, implemented log,
  decisions), leftovers.md handoff file, vendor/README.md ledger,
  .github/pull_request_template.md, and language-appropriate lint/test gates. Use
  whenever starting or initializing a new repository.
---

# Project Bootstrap

Whenever creating a new project in any language, scaffold the documentation and governance layout up front alongside the code so continuity, decisions, and hygiene work from commit #1.

## Directory Layout to Create

```text
<project>/
├── leftovers.md
├── plans/
│   ├── architecture.md            # Owner plan (read-only for agents unless asked)
│   ├── implemented-log.md         # Agent execution log ([IMPLEMENTED] / [IN PROGRESS])
│   ├── issue_and_new_features.md  # Primary issue & feature tracker (open · in progress · done)
│   └── decisions.md               # "Measured and decided (do not re-propose)" ledger
├── vendor/
│   └── README.md                # Byte-identical vendoring & patch changelog
└── .github/
    └── pull_request_template.md # Compact verification gate
```

## Steps

0. **Optional initializer.** If the task calls for the upstream SrStack initializer, inspect its available version and intended writes before running `npx github:sachin-razz/SrStack init`. The local scaffold below works independently.

1. **Create `plans/`:**
   - `plans/architecture.md` — short header marking it owner-owned.
   - `plans/implemented-log.md` — header explaining `[IMPLEMENTED]` / `[IN PROGRESS]` / `[PLANNED]` / `[REJECTED]` tags and the rule that every shipped item includes a copy-pasteable verification command.
   - `plans/issue_and_new_features.md` — primary tracker (`open · in progress · done`) with numbered entries recording where each issue was found, what it blocks, priority (`P0`/`P1`/`P2`), decisions, and probe/test results.
   - `plans/decisions.md` — Markdown table: `| Idea | Decision | Evidence / Measurement | Date |`.
2. **Create `leftovers.md`:** use the `## 0`–`## 7` structure from [`leftovers-handoff`](../leftovers-handoff/SKILL.md), pre-filled with the project's branch/PR rules, hard rules, and empty queue sections.
3. **Create `.github/pull_request_template.md`:** link the plan section, include a one-line verification command, and tailor the 3 checklist items to the stack (tests/lint pass, no unintended hot-path allocations/regressions, permissive license check on new dependencies).
4. **Create `vendor/README.md`.** Link the ledger format in [PR and vendor hygiene](../pr-and-vendor-hygiene/SKILL.md).
5. **Apply stack defaults:**
   - **Rust:** add `[workspace.lints.rust]`, `[workspace.lints.clippy]`, and `[profile.release]` blocks from [`rust-pr-and-vendor-hygiene`](../rust-pr-and-vendor-hygiene/SKILL.md).
   - **TypeScript/JS, Python, Go, or other:** enable strict typechecking/linting in the project's native config (`tsconfig.json`, `pyproject.toml`, `golangci-lint`, etc.) and wire format + lint + test + license-check commands into CI and the PR template.
6. **Verify.** Check the scaffold and run the smallest build or test command that exercises the initialized project. Report the command and result using [evidence-first verification](../evidence-first-verification/SKILL.md).

## Completion Criteria

- `leftovers.md`, `plans/{architecture,implemented-log,issue_and_new_features,decisions}.md`, `vendor/README.md`, and `.github/pull_request_template.md` all exist and are non-empty.
- Stack-appropriate strict linting and test commands are documented in `leftovers.md` (`## 0`) and `.github/pull_request_template.md`.
