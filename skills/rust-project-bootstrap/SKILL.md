---
name: rust-project-bootstrap
description: >-
  Bootstrap a new project with the standard SrStack layout: plans/ directory
  (architecture, implemented log, decisions), leftovers.md handoff file,
  .github/pull_request_template.md, vendor/README.md ledger, and Rust workspace
  lint defaults. Use whenever starting or initializing a new repository or Rust
  workspace.
---

# Rust Project Bootstrap

Whenever creating a new project, scaffold the documentation and governance layout up front alongside the code so continuity, decisions, and hygiene work from commit #1.

## Directory Layout to Create

```text
<project>/
├── leftovers.md
├── plans/
│   ├── architecture.md          # Owner plan (read-only for agents unless asked)
│   ├── implemented-log.md       # Agent execution log ([IMPLEMENTED] / [IN PROGRESS])
│   └── decisions.md             # "Measured and decided (do not re-propose)" ledger
├── vendor/
│   └── README.md                # Byte-identical vendoring & patch changelog
└── .github/
    └── pull_request_template.md # 3-item Rust verification gate
```

## Steps

1. **Create `plans/`:**
   - `plans/architecture.md` — short header marking it owner-owned.
   - `plans/implemented-log.md` — header explaining `[IMPLEMENTED]` / `[IN PROGRESS]` / `[PLANNED]` / `[REJECTED]` tags and the rule that every shipped item includes a copy-pasteable verification command.
   - `plans/decisions.md` — Markdown table: `| Idea | Decision | Evidence / Measurement | Date |`.
2. **Create `leftovers.md`:** use the `## 0`–`## 7` structure from [`leftovers-handoff`](../leftovers-handoff/SKILL.md), pre-filled with the project's branch/PR rules, hard lint rules, and empty queue sections.
3. **Create `.github/pull_request_template.md`:** link the plan section, include a one-line verification command, and check `cargo test` + `cargo clippy --all-targets -- -D warnings`, zero added hot-path allocations, and permissive licenses.
4. **Create `vendor/README.md`:** placeholder header explaining the byte-identical first commit rule, fixture guard, dated patch entries, and monthly upstream review schedule.
5. **For Rust workspaces, configure `Cargo.toml`:** add the `[workspace.lints.rust]`, `[workspace.lints.clippy]`, and `[profile.release]` blocks from [`rust-pr-and-vendor-hygiene`](../rust-pr-and-vendor-hygiene/SKILL.md).
6. **Verify:** list the created files, confirm `git status` is clean of secrets/temp files, and run one copy-pasteable check command (e.g., `ls -la plans vendor .github leftovers.md` and `cargo check` for Rust projects).

## Completion Criteria

- `leftovers.md`, `plans/{architecture,implemented-log,decisions}.md`, `vendor/README.md`, and `.github/pull_request_template.md` all exist and are non-empty.
- Rust `Cargo.toml` enables `unsafe_code = "deny"` and `clippy::all` warnings.
