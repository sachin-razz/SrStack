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
2. **Opaque boundaries.** Rooms, tenants, accounts, and clients are opaque strings or numbers. Never bake a specific `User` or `Workspace` model into the core.
3. **Resilience is ambient.** Retries, backoff, size limits, validation, and integrity checks live in the shared pipeline every call traverses—no feature can opt out by forgetting.
4. **Typed objects for shapes we own; plain data for shapes others own.** Use strict types internally; keep wire protocols, registries, and third-party payloads as plain data validated at the boundary.
5. **Design for suspension.** Sessions and rooms serialize, unload, and rehydrate cleanly; nothing holds a worker open while waiting. Use leases with fencing tokens when coordinating single-owner state across machines.
6. **Shard by the natural partition key.** Prefix every room, cache, and persistence key with the opaque tenant ID.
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
- **Single outbound egress & secret hygiene:** route every outbound HTTP/WebSocket call through one shared egress layer (SSRF guard, circuit breaker, timeouts, credential injection) and seal secrets encrypted at rest (e.g., AEAD / AES-GCM). Never scatter raw outbound calls across feature code.
- **Product features as data & aliases:** describe providers, connectors, operations, kinds, slots, and rules as validated declarative configs instead of per-vendor functions. When renaming or moving public symbols, keep old names as aliases.
- **Install-on-use subsystems:** avoid runtime branches inside `step()`/`tick()` that pin unused code into binaries or WASM; register optional subsystems only when the host explicitly enables them.
- **Headless SDKs:** keep SDKs free of CSS and opinionated class names; leave styling to the host application.
