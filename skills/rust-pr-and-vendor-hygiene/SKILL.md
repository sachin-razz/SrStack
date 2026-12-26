---
name: rust-pr-and-vendor-hygiene
description: Use when setting up or checking Cargo workspace lints, release defaults, domain boundaries, sans-IO crates, and Rust PR gates.
---

# Rust PR and Vendor Hygiene

Use [PR and vendor hygiene](../pr-and-vendor-hygiene/SKILL.md) for Git, PR, licensing, and vendoring policy. Apply Cargo details here when setting up a workspace or running its Rust PR checks.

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

## Architecture & Boundary Guards

- **Sans-IO core crate vs. thin async shell:** keep protocol, room, and state logic in a sans-IO crate (`bytes in → actions out`, no async runtime/sockets) so it is deterministic and testable in memory; wrap it in a thin Tokio/web server crate.
- **Automated domain-boundary test:** enforce "no domain vocabulary in core crates" with a small integration test that scans `crates/**/*.rs` against a banned-words list and fails CI if product terms leak in.

## Cargo gates

For a Rust PR, use the project's equivalents of:

```sh
cargo fmt --all -- --check
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
cargo deny check licenses sources
```

Use the workspace's existing flags and target matrix. The console reproduction and focused regression checks come from [evidence-first verification](../evidence-first-verification/SKILL.md). When adding a dependency, use Cargo's resolved graph for the shared transitive license check.
