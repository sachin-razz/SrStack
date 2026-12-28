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
6. **Stay inside the existing design system.** Build new screens, modals, and error states from tokens and patterns already in the project's design files; ask before importing outside references.
7. **Build real variants for open visual choices.** When a visual direction is undecided, build real side-by-side pages on shared data and logic (cheap to delete the losers) instead of asking the user to pick from text descriptions.
8. **Optional (multi-app only): copy-in recipe registry.** Only when sharing UI across multiple apps or external consumers, publish copy-into-project recipes (editable host-owned source) instead of locking consumers into opaque, pre-styled packages.
9. **Isolate failures & degrade gracefully.** Wrap independent widgets/routes in error boundaries so one crash or slow third-party script never blanks the whole page.
10. **Handle flaky networks & optimistic updates cleanly.** Show honest pending state, revert optimistic edits on failure without losing user input, and keep critical pages responsive on slow connections.
11. **Protect Core Web Vitals.** Avoid layout shift (reserve media/skeleton space), keep initial JS small, and measure LCP/CLS/INP with [benchmark audit](../bench-audit/SKILL.md) when claiming web performance.

## Anti-Patterns to Avoid

- Shipping rigid CSS inside a reusable SDK or core package.
- Forking a core component per product variant instead of passing data/composition.
- Bundling every rarely used heavy view into the initial startup path.
