---
name: v3-uses-prisma-8
description: v3 uses Prisma 8, so v2's Prisma 7 setup does not carry over
type: project
---

v3 uses the latest Prisma, version 8. Decided on 2026-12-29.

**Why:** The user wants v3 on the latest Prisma. v2 uses Prisma 7 with the libSQL adapter.

**How to apply:** Follow the Prisma 8 docs and do not copy v2's setup. Prisma 8 uses different packages (`@prisma/orm-*`) and a contract file, and on 2026-12-29 `@prisma/client` had no version 8. Guides and agent skills written for Prisma 7 do not apply. For the database itself, see [[v3-database-choice]].
