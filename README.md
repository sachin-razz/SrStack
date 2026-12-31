# SrStack

Opinionated **agent skills** and markdown templates for high-rigor **software engineering** (any language, plus dedicated Rust companions) and multi-session AI-assisted development.

Every skill follows the `SKILL.md` progressive-disclosure format (compatible with Antigravity, Claude Code, Codex, and other agent harnesses).

## Skills

| Skill | Scope | What it does |
|---|---|---|
| [`srstack-mode`](skills/srstack-mode/SKILL.md) | Any | **Entry-point router:** directs each phase (bootstrap, design, plan, build, verify, adversarial diff check, handoff) to the right SrStack skill(s) without loading everything at once. |
| [`our-way`](skills/our-way/SKILL.md) | Any | **4-pillar ethos:** packages not copies (framework as bridge), data over code through one guarded pipeline, fix root causes with live proof (never delete fallbacks or guess), and track everything in `plans/` in tight verified loops. |
| [`simple-first`](skills/simple-first/SKILL.md) | Any | Stop over-precaution on simple work: ship the simplest version that meets the contract, collect real data, measure it, and add complexity only when evidence proves it is needed. |
| [`project-bootstrap`](skills/project-bootstrap/SKILL.md) | Any | Scaffold any new project (Rust, TS/JS, Python, Go, or mixed) with `plans/`, `leftovers.md`, `vendor/README.md`, `.github/pull_request_template.md`, and stack lint defaults. |
| [`core-architecture-principles`](skills/core-architecture-principles/SKILL.md) | Any | Apply the 7 core design principles, 4-question creed check, reuse-before-writing, host-as-bridge cores, single outbound egress/SSRF & secret hygiene, data-driven features with aliases, install-on-use subsystems, and headless SDK boundaries. |
| [`statechart`](skills/statechart/SKILL.md) | Any | Model multi-state workflows with separate uncompressed Mermaid diagrams, tagged-union states (no boolean soup), explicit guards/invalid transitions, suspendable state, and tested transitions. |
| [`ui-architecture`](skills/ui-architecture/SKILL.md) | Any | Separate headless behavior from host-owned styling/tokens, compose via opt-in parts, lazy-load heavy views, and optionally publish copy-in recipes for multi-app reuse (no CLI required). |
| [`product-psychology`](skills/product-psychology/SKILL.md) | Any | Design product flows, onboarding, dashboards, and UX around real human psychology: zero-friction start, tactile mental models, live personalization, undo over warnings, honest data/privacy, and real UI variants. |
| [`seo-and-shareability`](skills/seo-and-shareability/SKILL.md) | Any | Launch checklist for public web apps: `robots.txt`, `sitemap.xml`, JSON-LD, per-page OG images, prefilled try-it pages, and subtle attribution loops. |
| [`firmware-rules`](skills/firmware-rules/SKILL.md) | Any | Universal firmware-grade discipline: bounded memory, paged growth, buffer reuse, input budgets, recoverable errors, zero-alloc hot loops, anti-dogma profiling, and proof tests across Rust/Go/Python/JS/C/C++/Zig. |
| [`bench-audit`](skills/bench-audit/SKILL.md) | Any | Universal benchmark audit: timing boundaries matching claims, warmup, dead-code guards, allocation tracking, tail percentiles, correctness assertions, and drift-free measurement tags. |
| [`pr-and-vendor-hygiene`](skills/pr-and-vendor-hygiene/SKILL.md) | Any | Universal PR gate, small files, red-before-green regression tests, proof commands, full transitive license-tree probing, byte-identical vendoring, monthly upstream review, and fork renaming rules. |
| [`console-spike`](skills/console-spike/SKILL.md) | Any | Test a feature's implementation approach via a console one-liner or standalone `research/` file before coding; if an approach fails, disprove the *implementation* and suggest alternatives—not the idea. |
| [`idea-simulation`](skills/idea-simulation/SKILL.md) | Any | Simulate 2–3 competing candidate ideas from the console (or `research/`), compare and iterate until one works end-to-end, then promote the winner. |
| [`blast-radius`](skills/blast-radius/SKILL.md) | Any | Trace direct and multi-hop ripples (callers, external consumers, delayed/persisted state, failure cascades, UX defaults, config/moves/rules) scaled to risk, with rollback path. |
| [`clean-room-porting`](skills/clean-room-porting/SKILL.md) | Any | Port external code in-tree cleanly: license check first, read actual source, 1:1 parity before optimizing, structural/AST logic over regex patches. |
| [`wiring-audit`](skills/wiring-audit/SKILL.md) | Any | Verify new subsystems have real production callers (no dead modules or stubbed returns), inspect ground-truth output beyond "0 errors", and sanity-check LOC. |
| [`interrogate-diff`](skills/interrogate-diff/SKILL.md) | Any | Hostile self-review of a diff before commit/PR: scope, bounds, errors/OOM, hot-path cost, secrets/egress, unwired stubs, and missing regression tests. |
| [`evidence-first-verification`](skills/evidence-first-verification/SKILL.md) | Any | Verify facts against live files/docs/probes, test against realistic state, keep editable installs without gratuitous version bumps, and make selective task-scoped commits. |
| [`session-discipline`](skills/session-discipline/SKILL.md) | Any | One milestone per build session, separate Q&A from coding, capture mid-task ideas in `leftovers.md`/`ISSUES.md` without derailing, and end clean with passing tests. |
| [`leftovers-handoff`](skills/leftovers-handoff/SKILL.md) | Any | Cross-session continuity via a structured `leftovers.md` handoff log with exact state, owner queue, open decisions, transcript sweeps, and commit-tagged numbers. |
| [`plans-and-decisions-log`](skills/plans-and-decisions-log/SKILL.md) | Any | Plan-first rule, separate owner plans from agent execution logs, `plans/issue_and_new_features.md` tracker, `[IMPLEMENTED]`/`[PLANNED]`/`[REJECTED]` tags, and "measured and decided" ledger. |
| [`reflect`](skills/reflect/SKILL.md) | Any | Capture durable engineering lessons, OS/tool gotchas, and recurring review corrections into `brain/lessons.md` without duplicating handoff or decision logs. |
| [`meditate`](skills/meditate/SKILL.md) | Any | Audit `brain/` lessons against `.agents/skills/` and `AGENTS.md`: spot contradictions, promote recurring rules into checks/skills, and prune stale prose. |
| [`rust-firmware-rules`](skills/rust-firmware-rules/SKILL.md) | Rust | Rust companion to `firmware-rules`: `GlobalAlloc` test patterns and `unsafe_code = "deny"` guidance. |
| [`rust-bench-audit`](skills/rust-bench-audit/SKILL.md) | Rust | Rust/WASM companion to `bench-audit`: `std::hint::black_box`, `GlobalAlloc` timing/alloc pairing, and WASM raw/brotli checks. |
| [`rust-pr-and-vendor-hygiene`](skills/rust-pr-and-vendor-hygiene/SKILL.md) | Rust | Rust companion to `pr-and-vendor-hygiene`: root `Cargo.toml` workspace lints, release profile, `clippy`, and `cargo deny`. |

## Templates

- [`templates/`](templates/) — minimal starters for `leftovers.md`, `plans/{architecture,implemented-log,issue_and_new_features,decisions}.md`, and `vendor/README.md`.
- [`.github/pull_request_template.md`](.github/pull_request_template.md) — compact verification gate.

## Install & Scaffold

With `npx` (zero dependencies, straight from GitHub):

```bash
# Install skills project-local (./.agents/skills; skips existing folders)
npx github:sachin-razz/SrStack

# Install for Claude Code (./.claude/skills or ~/.claude/skills)
npx github:sachin-razz/SrStack --claude
npx github:sachin-razz/SrStack --claude --global

# Install skills globally (~/.agents/skills)
npx github:sachin-razz/SrStack --global

# Overwrite existing skill folders explicitly
npx github:sachin-razz/SrStack --force

# Scaffold plans/, leftovers.md, vendor/README.md, and PR template (never overwrites)
npx github:sachin-razz/SrStack init

# List or pick specific skills (add --with-deps to follow linked skills)
npx github:sachin-razz/SrStack --list
npx github:sachin-razz/SrStack --skill srstack-mode,project-bootstrap --with-deps
```

Or copy manually:

```bash
# Project-local (checked into git for your team)
mkdir -p .agents/skills
cp -r skills/* .agents/skills/

# Global (available across all projects)
mkdir -p ~/.agents/skills
cp -r skills/* ~/.agents/skills/
```

## Scripts & Hooks

- [`scripts/wiring-check.mjs`](scripts/wiring-check.mjs) — finds newly added Rust/Python/JS/TS/Go symbols in a git diff with `0` production callers (separating test/example refs) and flags obvious stubs (`--base <ref>`, `--staged`, `--strict`).
- [`scripts/check.mjs`](scripts/check.mjs) — validates frontmatter, `name` match, duplicates, `README.md` coverage, and relative links (`npm run check`).
- [`hooks/session-start.sh`](hooks/session-start.sh) + [`hooks/hooks.json`](hooks/hooks.json) — optional `SessionStart` hook that prints a compact reminder to route through `srstack-mode` (add to your Claude Code / Codex / Antigravity hook config manually).

## License

[MIT](LICENSE)
