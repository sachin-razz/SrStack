---
name: session-discipline
description: Use when starting, focusing, or closing a build session to stay within the active milestone, protect unrelated work and secrets, and clean up started resources.
---

# Session Discipline

- Work toward the active milestone or requested fix. Capture a deferred idea in the existing tracker or handoff only when it matters to a future session. Continue the active work.
- Respect the requested mode. Answer and inspect during Q&A or review. Edit when the user asks for an implementation or correction. When the user points to a prior decision, check the relevant records before redesigning it.
- Keep unrelated edits and secrets outside the diff—**never paste live API keys, tokens, or secrets into prompts, logs, or commits**. Clean up the temporary files, child processes, and ports started by this task. Before stopping a listener, verify its PID, ownership, and listening state (e.g., `lsof -ti tcp:<port> -sTCP:LISTEN`—never bare `lsof -ti tcp:<port> | xargs kill`). Preserve existing dev servers and browser connections; use a separate build output directory (e.g., `NEXT_DIST_DIR=.next-build`) when a build would disrupt a running server.
- **Lock the stack for one vertical slice.** Do not swap frameworks, databases, or core tooling mid-build before the active vertical slice works end-to-end.
- **Surface unprompted taste & design decisions.** While implementing, keep a running list of any taste or design choices you made that were not specified in the user's prompt. Output that list at the end, along with the other options you considered for each one.
- Use [evidence-first verification](../evidence-first-verification/SKILL.md) for proof and [PR and vendor hygiene](../pr-and-vendor-hygiene/SKILL.md) for any authorized Git or PR work.
- Use [plans and decisions](../plans-and-decisions-log/SKILL.md) for durable design and delivery records. Use [leftovers handoff](../leftovers-handoff/SKILL.md) when another session needs a resume point or the project requires an update.
