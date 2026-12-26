#!/usr/bin/env bash
# Session-start hook: prints a compact directive to route through srstack-mode.
# Compatible with Claude Code / Codex / Antigravity SessionStart hooks.
set -euo pipefail

cat <<'EOF'
<srstack-mode-reminder>
SrStack is installed. For this session, route your work through `srstack-mode`:
- Pick the **fast path** for localized, reversible fixes (smallest live console proof + nearby regression check).
- Pick the **full path** for milestones, cross-component changes, migrations/persisted state, public/security boundaries, dependencies, or perf claims.
- **No completion claim without fresh verification evidence** run in the current turn (`evidence-first-verification`).
</srstack-mode-reminder>
EOF
