---
name: core-architecture-principles
description: >-
  Apply the 7 core architecture principles, the 4-question creed check,
  data-driven feature design, install-on-use subsystems, and headless SDK
  boundaries. Use when designing a new crate, package, API, engine subsystem,
  or multi-tenant service.
---

# Core Architecture Principles

Check every new crate, package, or subsystem against these principles before writing code.

## The 7 Design Principles

1. **The core is sacred.** Core engines and libraries import zero frameworks, ORMs, or cloud SDKs. Frameworks are thin adapters at the edge.
2. **Opaque boundaries.** Sessions, tenants, accounts, and clients are opaque strings or numbers. Never bake a specific `User` or `Workspace` model into the core.
3. **Resilience is ambient.** Retries, backoff, size limits, validation, and integrity checks live in the shared pipeline every call traverses—no feature can opt out by forgetting.
4. **Typed objects for shapes we own; plain data for shapes others own.** Use strict types internally; keep wire protocols, registries, and third-party payloads as plain data validated at the boundary.
5. **Design for suspension (nothing sleeps).** Paused sessions and runs save their frame (`resume_at` or event key) and free the worker—never hold a worker open with `sleep()`. Use leases with fencing tokens when coordinating single-owner state across machines.
6. **Shard by the natural partition key.** Prefix every session, cache, and persistence key with the opaque tenant ID.
7. **Fast feedback.** Core logic must run and test in memory (no Docker, database, or browser required). Integration/browser checks are extra coverage, never the only coverage.

## 4-Question Creed Check

Answer before creating any new crate or package:

1. Does the core run in memory without the framework? *(Target: Yes.)*
2. Does embedding it in a host app break a schema? *(Target: No.)*
3. Does it survive a peer or server disconnecting or sending garbage? *(Target: Yes.)*
4. Does it pull a heavy dependency for ~100 lines of data or logic? *(Target: No.)*

## Modularity Patterns

- **Reuse before writing:** inspect existing core packages, definitions, and shared utilities before building new code.
- **Host-as-bridge:** keep business/domain logic in framework-free core packages (Rust crates, pure-Python packages, or plain TS modules with zero ORM/web-framework imports); keep Django/web/API models, views, and adapters strictly at the edge.
- **Decouple at the service layer, not the schema:** keep ForeignKeys, indexes, and tenant isolation intact; achieve portability in pure service classes instead of loosening schemas with dynamic resolvers or `GenericForeignKey`s.
- **Ports, not leftovers:** when extracting a pluggable module, move every feature and turn host model imports into ports; a host without a port disables the feature cleanly rather than failing.
- **Cost as a first-class constraint:** gate paid/streaming APIs (e.g., cheap local filter before a metered call), prefer cheaper models when quality holds, verify billed usage live, and present cost vs. latency trade-offs side by side.
- **Single outbound egress & secret hygiene:** route every outbound HTTP/WebSocket call through one shared egress layer (SSRF guard, circuit breaker, timeouts, credential injection) and seal secrets encrypted at rest (e.g., AEAD / AES-GCM). Pass tokens in headers—never URLs—judge credential health passively from real traffic (not polling/probes), and guard token refreshes with per-credential plus distributed locks. Never scatter raw outbound calls across feature code.
- **Product features as data & aliases:** describe providers, connectors, operations, kinds, slots, and rules as validated declarative configs instead of per-vendor functions. Validate definition tables **in tests (not at import)** with a **planted-defect test** proving each check fires. Keep settings (API versions, features, per-call options) on the credential or request—not global constants or views. When renaming or moving public symbols, keep old names as aliases.
- **Real parsers/AST over brittle regex:** for structured syntax, expressions, or templates, use a proper parser/AST instead of growing regex chains; migrate callers onto the parser before removing the old regex.
- **Install-on-use subsystems:** avoid runtime branches inside `step()`/`tick()` that pin unused code into binaries or WASM; register optional subsystems only when the host explicitly enables them.
- **Local-first DB parity:** run the exact same SQL migrations against an embedded local database (e.g., PGlite/SQLite) in dev and the production database (e.g., Postgres) in prod so local work and tests need zero external setup.
- **Headless SDKs:** keep SDKs free of CSS and opinionated class names; leave styling to the host application.
