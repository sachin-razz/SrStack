---
name: blast-radius
description: >-
  Trace callers, downstream packages, persisted state/migrations, fallback
  paths, and public aliases before editing, renaming, deleting, or migrating a
  shared symbol, schema, or API. Use whenever a change crosses module or
  contract boundaries.
---

# Blast Radius

Map what can break **before** touching shared code, schemas, or contracts.

## Steps

1. **Find all references.** Search callers, imports, dynamic/string lookups, CLI flags, config keys, tests, and docs across the repo and sibling consumers.
2. **Check persisted state & migrations.** Identify affected DB tables, columns, caches, serialized files, wire formats, and in-flight jobs. Plan a reversible migration (never overload columns or skip migrations silently).
3. **Protect compatibility & fallbacks.** Keep old public names as aliases when renaming or moving. Preserve working fallback behavior instead of deleting it to silence an error.
4. **Define the verification set.** Pick one test/command per affected boundary—plus one **neighboring behavior that must NOT change**—before editing.
5. **Confirm rollback path.** State how to revert safely if the change fails after deploy.

## Output Format

- **Direct callers & consumers:** exact paths
- **State / contract impact:** migrations, wire format, aliases
- **Must-not-break check:** neighboring behavior to verify
- **Rollback plan:** 1–2 lines
