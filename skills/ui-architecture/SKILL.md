---
name: ui-architecture
description: >-
  Structure UI and frontend code cleanly in any app or SDK: separate headless
  behavior from styling, keep tokens and themes in the host app, compose via
  small opt-in parts, lazy-load heavy views, and (optionally) use a copy-in
  recipe registry when sharing UI across multiple apps. Use when designing or
  building UI components, apps, design systems, or frontend SDKs.
---

# UI Architecture (Any App or SDK)

Keep UI logic, domain flavor, and visual styling cleanly separated so components stay composable, themeable, and easy to evolve—whether you are building a single app, a desktop shell, or a reusable SDK.

## Core Principles

1. **Headless behavior first.** Separate state, keyboard/accessibility behavior, and positioning from visual appearance. Keep core/logic packages free of CSS and opinionated class names (emit only essential layout/projection transforms when needed).
2. **Host-owned styling & tokens.** Define colors, spacing, typography, and theme tokens at the app boundary (e.g., CSS custom properties or utility classes). Avoid hard-coding visual themes inside reusable logic.
3. **Composable, opt-in parts.** Build small primitives that compose via slots/children and opt-in features instead of monolithic components with dozens of boolean props.
4. **Domain-agnostic primitives, flavored views.** Keep low-level primitives free of product-specific labels and workflows; apply product copy, icons, and styling in app-level views and templates.
5. **Lazy-load heavy views.** Code-split complex editors, charts, or node types on demand with clean fallback/empty states so initial load stays fast.
6. **Optional (multi-app only): copy-in recipe registry.** Only when sharing UI across multiple apps or external consumers, publish copy-into-project recipes (editable host-owned source) instead of locking consumers into opaque, pre-styled packages.

## Anti-Patterns to Avoid

- Shipping rigid CSS inside a reusable SDK or core package.
- Forking a core component per product variant instead of passing data/composition.
- Bundling every rarely used heavy view into the initial startup path.
