---
name: privacy-first-analytics
description: >-
  Use when designing or auditing product analytics, event tracking, or admin
  dashboards: keep events first-party, anonymous, flat, and bounded; exclude
  private user content and tokens; surface struggle signals and actionable
  metrics.
---

# Privacy-First Analytics

Measure how people actually use the product without collecting private content or turning analytics into a surveillance dump.

## Rules

1. **First-party & bounded schemas.** Keep event payloads flat with hard caps (e.g., max `24` keys, string values truncated to `120` chars) so tracking can never bloat storage or accept nested junk.
2. **Privacy by construction.** Never log private user content, free-text inputs, personal names in URLs, passwords, or edit/session tokens. Separate aggregate counts and metadata from content list views.
3. **Honest numbers & empty states.** Show only real recorded data (never invented benchmarks or filler metrics). Explain *why* a chart or table is empty.
4. **Track struggle, not just vanity.** Prioritize funnel drop-offs, validation retries, errors, rage/repeated clicks, and time-to-complete so every number points to a concrete **next action** (a step to fix, a flow to simplify).
5. **Test the privacy boundary.** Assert in automated tests that sensitive fields (tokens, passwords, content bodies, query secrets) are stripped before any event is stored or sent.
