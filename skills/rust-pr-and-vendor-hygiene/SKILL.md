---
name: rust-pr-and-vendor-hygiene
description: >-
  Enforce clean Rust workspace hygiene: strict lints, small readable files,
  regression tests that fail without the fix, compact PR gates, permissive
  license checks, and byte-identical vendoring with a dated patch ledger. Use
  when bootstrapping a Rust workspace, opening/reviewing PRs, or vendoring and
  patching third-party crates.
---

# Rust PR and Vendor Hygiene

Keep Rust repositories small, auditable, legally clean, and safe to fork or vendor.

## Workspace Baseline

Add to root `Cargo.toml`:

```toml
[workspace.lints.rust]
unsafe_code = "deny"
missing_docs = "warn"

[workspace.lints.clippy]
all = { level = "warn", priority = -1 }

[profile.release]
opt-level = 3
lto = true
codegen-units = 1
panic = "abort"
strip = true
```

## Coding & PR Discipline

- **Small files:** keep source files readable whole (target **< 250 lines** where practical).
- **Domain-agnostic core:** keep product/UI/domain vocabulary out of low-level engine or library crates.
- **Red-before-green regression tests:** prove every bug fix's regression test fails before the fix and passes after.
- **Copy-pasteable proof command:** every shipped item includes a single console command that demonstrates it working.
- **Explicit breaking-change ledger:** breaking API changes are allowed when justified, provided every break is listed in the item's implementation notes.
- **Full license-tree probe:** inspect the *entire transitive dependency tree* before adding any new dependency—accept MIT, Apache-2.0, BSD-2/3-Clause, or Zlib; escalate anything else before adopting.
- **CI gates:** run `cargo fmt --all -- --check`, `cargo clippy --workspace --all-targets -- -D warnings`, `cargo test --workspace`, and `cargo deny check licenses sources`.
- **PR template:** link the plan section, include a one-line verification command, and confirm no heap allocations were added to hot paths and all new dependencies are permissive (MIT, Apache-2.0, BSD-2/3-Clause, Zlib).

## Vendoring Ledger (`vendor/README.md`)

When vendoring a third-party crate:

1. Commit the upstream source **byte-identical** in its first commit.
2. Keep upstream's test suite/fixtures as your trim guard.
3. Log every local patch in `vendor/README.md` with:
   - **Date & commit SHA**
   - **What changed & why**
   - **Guard test / fixture count**
   - **Measured size, allocation, or speed delta**
4. **Monthly vendor review:** diff each vendored crate against upstream monthly, cherry-pick intentionally, and record the review in `vendor/README.md`.
5. **Rename misleading forks:** once a vendored crate diverges from upstream compatibility or format, rename the crate (retaining upstream's license and copyright notice) so its name never implies compatibility it lacks.
