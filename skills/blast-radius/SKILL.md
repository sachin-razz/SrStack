---
name: blast-radius
description: >-
  Use on any change, fix, plan, or diff review where being wrong could silently
  break or shift behavior outside the edited lines — shared code or resources,
  un-greppable external consumers, delayed or persisted state, failure cascades,
  defaults/UX, or non-code config, moves, and rules. Trace direct and multi-hop
  ripples, scale depth to risk, prove safety assumptions by running real code,
  and separate confirmed risks from checked-and-cleared risks.
---

# Blast Radius

Before editing — or when auditing a plan or diff — ask one question:

> **If I am wrong about this change, what else could silently break or behave differently outside the lines right in front of me?**

Scale depth to risk: skip when nothing outside the edited file/test can break (fast path), write 2–3 lines for a single hidden ripple, and run the full steps below when ripples cross consumers, state, time, or trust boundaries.

## Steps

1. **Trace direct *and* implicit multi-hop ripples.**
   - Search callers, imports, dynamic/string lookups, CLI flags, config keys, tests, and docs across the repo and **sibling/staging consumers** that reuse shared core packages or wire protocols.
   - Check **un-greppable external consumers** (CLI stdout/exit codes, API JSON shape, webhooks, deep links, SEO URLs, MCP schemas, bookmarks) and **non-code changes** (file moves breaking cross-repo links, CI/lint/deny rules, toolchain bumps, agent skills/rules).
   - Check **delayed & amplifying effects** — caches, TTLs, cron/retention jobs, scheduled dates, rollback reading new-format state, retries/timeouts/fallbacks turning slowness into cascades, downstream side effects (telemetry, emails, broadcasts, billing/meters), and UX/default shifts that break user trust or muscle memory.
2. **Check tenant isolation, state & migrations.**
   - Verify changed queries, endpoints, and cache keys preserve the **tenant/resource scope guard** (no IDOR leak) and partition-key prefix.
   - Identify affected DB tables, columns, caches, serialized files, wire formats, and in-flight jobs. Plan a reversible migration (never overload columns or skip migrations silently), and **prove risky migrations on a scratch DB** before running on real state.
3. **Protect compatibility, caller migration & fallbacks.** Keep old public names as aliases when renaming or moving. Preserve working fallback behavior instead of deleting it to silence an error. For core migrations, **the overlap is the destination**: build in the core → switch the app path behind a flag → pin parity with tests → retire the old path (never delete the overlap instead). When replacing a symbol, run `node scripts/wiring-check.mjs --base <ref>` (or [wiring audit](../wiring-audit/SKILL.md)) to confirm old callers actually migrated and the replacement has real production callers.
4. **Prove core safety assumptions with real code.** Do not rely on prose reasoning alone—isolate each critical assumption (e.g., "old payload still parses", "feature flag off preserves behavior") and run a small test, probe, or command confirming it ([evidence-first verification](../evidence-first-verification/SKILL.md)).
5. **Define the verification set & rollback path.** Pick one check per affected boundary—plus one **neighboring behavior that must NOT change**—and state how to revert safely if the change fails after deploy.

## Output Format

- **Confirmed risks** (`file:line` + failure mode + mitigation)
- **Checked & cleared** (`file:line` + command/output that proved it safe)
- **State / contract impact:** migrations, wire format, aliases, multi-hop consumers
- **Must-not-break check & rollback plan:** 1–2 lines each
