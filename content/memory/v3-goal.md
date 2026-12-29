---
name: v3-goal
description: v3 rebuilds v2's features on a cleaner base, one feature at a time
type: project
---

v3 is a rebuild of v2's features on a cleaner base, not a new product. Decided on 2026-12-29. The v2 code is on the `main` branch.

**Why:** The user wants the same starter with a cleaner foundation.

**How to apply:** Use v2 as the list of features, not as code to copy. Before bringing something back, check that it is still useful in a starter and see how the current package versions do it. The database and form setup are done. The README and version number remain. The README should say that `bun run migrate` fails until there is a first model and migration, and include a short guide for switching from SQLite to PostgreSQL. See [[starter-stays-blank]], [[v3-uses-prisma-8]], and [[v3-database-choice]].
