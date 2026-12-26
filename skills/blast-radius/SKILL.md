---
name: blast-radius
description: >-
  Use when changing, renaming, deleting, or migrating a shared symbol, schema,
  API, or contract: trace direct and implicit multi-hop breakages, check state
  and aliases, prove core safety assumptions by running real code, and separate
  confirmed risks from checked-and-cleared risks.
---

# Blast Radius

Map what can break **before** touching shared code, schemas, or contracts—and **prove** the safety assumptions instead of writing a convincing guess.

## Steps

1. **Trace direct *and* implicit multi-hop references.**
   - Search callers, imports, dynamic/string lookups, CLI flags, config keys, tests, and docs across the repo and **sibling/staging consumers** that reuse shared core packages or wire protocols.
   - Go beyond symbol grep: check implicit breakages several hops downstream—API JSON shape changes, DB column mismatches, wire-format shifts, feature flags, caches, background jobs, and **downstream side effects** (telemetry, outbound emails/webhooks, real-time broadcasts, cache invalidation, billing/meters).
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
