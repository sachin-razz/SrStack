# SrStack

Opinionated, battle-tested **agent skills** and markdown templates for high-rigor **Rust** engineering and multi-session AI-assisted development.

Every skill follows the `SKILL.md` progressive-disclosure format (compatible with Antigravity, Claude Code, Codex, and other agent harnesses).

## Skills

| Skill | What it does |
|---|---|
| [`srstack-mode`](skills/srstack-mode/SKILL.md) | **Entry-point router:** directs each phase (bootstrap, design, plan, build, verify, adversarial diff check, handoff) to the right SrStack skill(s) without loading everything at once. |
| [`project-bootstrap`](skills/project-bootstrap/SKILL.md) | Scaffold any new project (Rust, TS/JS, Python, Go, or mixed) with `plans/`, `leftovers.md`, `vendor/README.md`, `.github/pull_request_template.md`, and stack lint defaults. |
| [`core-architecture-principles`](skills/core-architecture-principles/SKILL.md) | Apply the 7 core design principles, 4-question creed check, reuse-before-writing, host-as-bridge cores, single outbound egress/SSRF & secret hygiene, data-driven features with aliases, install-on-use subsystems, and headless SDK boundaries. |
| [`evidence-first-verification`](skills/evidence-first-verification/SKILL.md) | Verify facts against live files/docs/probes, test against realistic state, keep editable installs without gratuitous version bumps, and make selective task-scoped commits. |
| [`rust-firmware-rules`](skills/rust-firmware-rules/SKILL.md) | Firmware-style discipline for Rust: bounded memory, paged growth, buffer reuse, input budgets, error-not-panic decoders, thresholded data structures, `GlobalAlloc` tests, and anti-dogma profiling guardrails. |
| [`rust-bench-audit`](skills/rust-bench-audit/SKILL.md) | Audit or design honest Rust/WASM benchmarks: timing boundaries matching the claim, warmup, `black_box`, allocation tracking, tail percentiles, correctness assertions, and drift-free measurement tags. |
| [`leftovers-handoff`](skills/leftovers-handoff/SKILL.md) | Cross-session continuity via a structured `leftovers.md` handoff log with exact state, owner queue, open decisions, transcript sweeps, and commit-tagged numbers. |
| [`plans-and-decisions-log`](skills/plans-and-decisions-log/SKILL.md) | Plan-first rule, separate owner plans from agent execution logs, tag sections `[IMPLEMENTED]` / `[PLANNED]` / `[REJECTED]`, and maintain a "measured and decided" ledger so rejected ideas are not re-proposed. |
| [`rust-pr-and-vendor-hygiene`](skills/rust-pr-and-vendor-hygiene/SKILL.md) | Workspace lint defaults, compact PR verification gate, full license-tree probing, proof commands, byte-identical vendoring, monthly upstream review, and fork renaming rules. |

## Templates

- [`.github/pull_request_template.md`](.github/pull_request_template.md) — compact 3-item PR gate for Rust repositories.

## Install

Copy any skill folder into your project or global skills directory:

```bash
# Project-local (checked into git for your team)
mkdir -p .agents/skills
cp -r skills/* .agents/skills/

# Global (available across all projects)
mkdir -p ~/.agents/skills
cp -r skills/* ~/.agents/skills/
```

## License

[MIT](LICENSE)
