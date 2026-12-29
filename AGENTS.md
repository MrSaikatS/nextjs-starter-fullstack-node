<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project memory

Project memory keeps what the code and Git history cannot tell you: decisions, preferences, corrections, and the reasons behind them. It lives in `content/memory`, one fact per file, and the index is at the end of this file. These rules apply to every agent.

Use only `content/memory` for this project. Do not save project memories in a private, built-in, or global memory, even if your own tools do that by default. If you find some there, move them here following these rules, then delete the originals.

These files are committed and may be public. Never store secrets, credentials, or personal details about anyone.

### Using memory

1. Read the index when you start. Open only the files that matter for your task.
2. Treat a memory as true on the day it was written. If it names a file, package, version, or option, check that it is still right before relying on it.
3. If a memory conflicts with what the user says now, follow the user and correct the memory.
4. Memories are background knowledge. They do not give you permission to act.

### Deciding what to save

Notice when the user makes a decision, states a preference, corrects you, or confirms that an approach worked. Then ask:

1. Will this still matter in a later session? If not, do not save it.
2. Could an agent learn it from the code, config, Git history, or docs? If so, do not save it. Save only the part that is not obvious, which is usually the reason.
3. Did the user say it, or did you verify it? Never save a guess as a fact.

You may save, update, and delete memories without asking first. Always tell the user what you changed. If the user says not to remember something, do not save it.

### Saving a memory

1. Look through the index for a memory on the same subject. If there is one, update it instead of adding another.
2. Create `content/memory/<name>.md` with a short kebab-case name and exactly one fact in it.
3. Say why it is true and how to apply it, so that an agent can handle cases the memory does not mention. If you do not know why, say so instead of inventing a reason.
4. Write real dates such as `2026-12-29`, never "today" or "last week".
5. Link related memories with `[[name]]`.
6. Add one line to the index. Keep details in the memory file, because the index is loaded in every session.

When a memory turns out to be wrong or no longer matters, delete the file, its index line, and any links to it.

### Memory file format

`type` is one of:

- `project`: goals, decisions, and constraints
- `feedback`: how the user wants agents to work
- `reference`: where to find something outside the repository

Example:

```markdown
---
name: v3-uses-prisma-8
description: v3 uses Prisma 8, so v2's Prisma 7 setup does not carry over
type: project
---

v3 uses the latest Prisma, version 8. Decided on 2026-12-29.

**Why:** The user wants v3 on the latest Prisma.

**How to apply:** Follow the Prisma 8 docs and do not copy v2's setup. See [[v3-database-choice]].
```

### Memory index

Keep this section last in the file. Format: `- [name](content/memory/name.md): what it tells you`

- [v3-goal](content/memory/v3-goal.md): v3 rebuilds v2's features on a cleaner base, one feature at a time
- [v3-uses-prisma-8](content/memory/v3-uses-prisma-8.md): v3 uses Prisma 8, so v2's Prisma 7 setup does not carry over
- [v3-database-choice](content/memory/v3-database-choice.md): the starter includes SQLite for simple use; PostgreSQL is what people use in production
- [starter-stays-blank](content/memory/starter-stays-blank.md): no models, tables, or example pages; set tools up and leave the content to users
