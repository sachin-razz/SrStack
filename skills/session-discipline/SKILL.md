---
name: session-discipline
description: Use when starting, focusing, or closing a build session to stay within its active milestone, preserve unrelated work, and clean up the resources it starts.
---

# Session Discipline

- Work toward the active milestone or requested fix. Capture a deferred idea in the existing tracker or handoff only when it matters to a future session. Continue the active work.
- **Automate last:** prove a manual command or workflow cleanly at least twice before writing a CI script, generator, or helper CLI for it.
- **Rules into checks:** when an instruction in `AGENTS.md` or a skill is mechanical, enforce it with a type, lint, or test—verify a realistic violation fails that normal check, then trim the redundant prose rule.
- Respect the requested mode. Answer and inspect during Q&A or review. Edit when the user asks for an implementation or correction. When the user points to a prior decision, check the relevant records before redesigning it.
- Keep unrelated edits and secrets outside the diff. Clean up the temporary files, child processes, and ports started by this task. Before stopping a listener, verify its PID, ownership, and listening state. Preserve existing dev servers and browser connections. Use a separate build output directory when a build would disrupt a running server.
- Use [evidence-first verification](../evidence-first-verification/SKILL.md) for proof and [PR and vendor hygiene](../pr-and-vendor-hygiene/SKILL.md) for any authorized Git or PR work.
- Use [plans and decisions](../plans-and-decisions-log/SKILL.md) for durable design and delivery records. Use [leftovers handoff](../leftovers-handoff/SKILL.md) when another session needs a resume point or the project requires an update.
