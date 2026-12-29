---
name: v3-database-choice
description: The starter includes SQLite for simple use; PostgreSQL is what people use in production
type: project
---

The starter includes SQLite. People who take it to production are expected to use PostgreSQL. Decided on 2026-12-29.

**Why:** The starter is used both for quick testing and for production. SQLite keeps the first run simple because it needs no database server.

**How to apply:** Keep setup working without a database server. The user chose SQLite knowing that Prisma 8 support for it was Early Access (`@prisma/orm-sqlite` 8.0.1-ea.0 on 2026-12-29), while PostgreSQL was stable. Check the current status before relying on a SQLite feature. See [[v3-uses-prisma-8]].
