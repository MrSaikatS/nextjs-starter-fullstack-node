<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://img.shields.io/badge/nextjs--starter--fullstack--node-0a0a0a?style=for-the-badge&logo=next.js&logoColor=white">
    <img alt="nextjs-starter-fullstack-node" src="https://img.shields.io/badge/nextjs--starter--fullstack--node-ffffff?style=for-the-badge&logo=next.js&logoColor=black">
  </picture>
</p>

<p align="center">
  <a href="https://github.com/MrSaikatS/nextjs-starter-fullstack-node/stargazers">
    <img src="https://img.shields.io/github/stars/MrSaikatS/nextjs-starter-fullstack-node?style=for-the-badge&logo=github&color=gold" alt="GitHub Stars">
  </a>
  <a href="https://github.com/MrSaikatS/nextjs-starter-fullstack-node/issues">
    <img src="https://img.shields.io/github/issues/MrSaikatS/nextjs-starter-fullstack-node?style=for-the-badge&logo=github" alt="GitHub Issues">
  </a>
  <a href="https://github.com/MrSaikatS/nextjs-starter-fullstack-node/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/MrSaikatS/nextjs-starter-fullstack-node?style=for-the-badge&logo=github" alt="License">
  </a>
</p>

<p align="center">
  ⭐ If you find this project useful, consider giving it a star. It helps others discover it!
</p>

<p align="center">A blank canvas for fullstack Next.js apps. The database, forms, theming, and tooling are set up, and there is no example content to delete.</p>

---

## 🧰 What's Inside

| Feature                   | Description                                                             |
| ------------------------- | ----------------------------------------------------------------------- |
| **Next.js 16**            | App Router, React 19, Cache Components, React Compiler                  |
| **Prisma 8 + SQLite**     | Typed queries and migrations, no database server needed                 |
| **Tailwind CSS 4**        | With shadcn/ui components built on Base UI                              |
| **React Hook Form + Zod** | Installed together with the shadcn field components                     |
| **Theming**               | Light and dark mode that follows the system setting, with a toggle      |
| **Toasts**                | Ready to call from any client component                                 |
| **Env validation**        | The app refuses to build or start when a variable is missing or invalid |
| **Code quality**          | TypeScript in strict mode, ESLint, Prettier with Tailwind class sorting |

> [!NOTE]
> Prisma 8's SQLite support is in Early Access. PostgreSQL support is stable, and [switching](#-switch-to-postgresql) takes a few minutes.

## ✅ Prerequisites

- [Bun](https://bun.sh) as the package manager
- [Node.js](https://nodejs.org) 24.11 or newer on the 24 line, or 26 and newer. Prisma 8 does not support 25

## 🚀 Getting Started

```bash
git clone https://github.com/MrSaikatS/nextjs-starter-fullstack-node.git
cd nextjs-starter-fullstack-node
bun install
cp .env.example .env
bun run dev
```

Open [http://localhost:3000](http://localhost:3000). There are no tables yet, so there is nothing to migrate until you add your first model.

## 🗄️ Add Your First Model

1. Add a model to the end of `src/prisma/contract.prisma`:

   ```prisma
   model Note {
     id        Int      @id @default(autoincrement())
     text      String
     createdAt DateTime @default(now())
   }
   ```

2. Update the generated types, plan a migration, and apply it:

   ```bash
   bun run contract:emit
   bun run migration:plan --name add-note
   bun run migrate
   ```

3. Query it from a Server Component:

   ```tsx
   // src/app/notes/page.tsx
   import { db } from "@/prisma/db";
   import { connection } from "next/server";
   import { Suspense } from "react";

   const NoteList = async () => {
     await connection();
     const notes = await db.orm.Note.orderBy((note) => note.id.desc()).all();

     return (
       <ul>
         {notes.map((note) => (
           <li key={note.id}>{note.text}</li>
         ))}
       </ul>
     );
   };

   const NotesPage = () => {
     return (
       <main>
         <Suspense fallback={<p>Loading notes…</p>}>
           <NoteList />
         </Suspense>
       </main>
     );
   };

   export default NotesPage;
   ```

Do not leave out `await connection()`. SQLite is fast enough for Next.js to run the query during the build and save the result in the page, so visitors would keep seeing old data.

Repeat step 2 after every change to the contract. Commit the `migrations` folder and the generated `contract.json` and `contract.d.ts` files.

## 📝 Forms, Toasts, and Environment Variables

- **Forms:** copy the pattern in [form-pattern.md](content/memory/form-pattern.md). Import shadcn components from `@/components/shadcnui`. Add more with `bunx shadcn add <name>`.
- **Toasts:** import `toast` from `@/components/shadcnui/toast` and call `toast.add({ title: "Saved" })`.
- **Environment variables:** add each one to `.env`, `.env.example`, and the schema in `src/lib/env`. Then read it from `serverEnv` or `clientEnv` instead of `process.env`.

## 🐘 Switch to PostgreSQL

SQLite keeps its data in a file on disk. That suits local work and servers with permanent storage, but not hosts that reset their disk, such as most serverless platforms. For those, use PostgreSQL 15 or newer, with a database that uses UTF-8 encoding.

1. Swap the packages:

   ```bash
   bun remove @prisma/orm-sqlite @prisma/orm-target-sqlite
   bun add @prisma/orm-postgres@~8.0.1 @prisma/orm-target-postgres@~8.0.1 pg
   bun add -d @types/pg
   ```

2. In `prisma.config.ts`, import `defineConfig` from `@prisma/orm-postgres/config`.

3. Replace `src/prisma/db.ts`:

   ```ts
   // src/prisma/db.ts
   import { serverEnv } from "@/lib/env/serverEnv";
   import postgres from "@prisma/orm-postgres/runtime";
   import { contractFromJson } from "@prisma/orm-postgres/static";
   import "server-only";
   import type { Contract } from "./contract";
   import contractJson from "./contract.json" with { type: "json" };

   export const db = postgres({
     contract: contractFromJson<Contract>(contractJson),
     url: serverEnv.DATABASE_URL,
   });
   ```

4. In `src/prisma/contract.prisma`, change the capabilities to your PostgreSQL version, from `postgres15` to `postgres18`:

   ```prisma
   capabilities {
     +postgres17
     +postgresDriver
   }
   ```

5. In `src/lib/env/serverEnv.ts`, replace the `DATABASE_URL` rule:

   ```ts
   DATABASE_URL: z.url({
     protocol: /^postgres(ql)?$/,
     error: "DATABASE_URL must be a PostgreSQL connection string",
   }),
   ```

6. Set `DATABASE_URL` in `.env` and `.env.example`:

   ```bash
   DATABASE_URL=postgresql://user:password@localhost:5432/mydb
   ```

7. Delete the `migrations` folder, because its migrations were written for SQLite. Then run the three commands from [Add Your First Model](#%EF%B8%8F-add-your-first-model) again.

In your queries, models move under the schema name: `db.orm.Note` becomes `db.orm.public.Note`. This does not copy existing data from SQLite.

## ⚙️ Scripts

| Script           | What it does                                               |
| ---------------- | ---------------------------------------------------------- |
| `dev`            | Start the development server                               |
| `build`          | Build for production. Needs `DATABASE_URL`, not a database |
| `start`          | Run the production build                                   |
| `check`          | Run `typecheck`, `lint`, and `format:check`                |
| `format`         | Format all files with Prettier                             |
| `contract:emit`  | Regenerate the types after changing the contract           |
| `migration:plan` | Write a migration for the change, named with `--name`      |
| `migrate`        | Apply pending migrations to the database in `DATABASE_URL` |
| `studio`         | Browse and edit your data at the URL it prints             |

## 📁 Project Structure

```text
content/memory/     Notes that coding agents share, indexed in AGENTS.md
src/app/            Pages and layouts
src/components/     Header, theme provider, and shadcn/ui components
src/lib/            Fonts, utilities, and environment variable schemas
src/prisma/         Data contract, generated types, and database client
prisma.config.ts    Prisma CLI settings
```

`AGENTS.md` holds the rules for coding agents, along with a shared project memory. Agents save decisions and preferences in `content/memory`.

## 🤝 Contributing

1. 🍴 Fork the repository
2. 🌿 Create a feature branch: `git checkout -b feat/amazing-feature`
3. 💻 Make your changes
4. 📝 Commit using [conventional commits](https://www.conventionalcommits.org/)
5. 🚀 Open a Pull Request

Check the [issues page](https://github.com/MrSaikatS/nextjs-starter-fullstack-node/issues) for bugs or feature requests.

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/MrSaikatS">Saikat Sardar</a>
  <br>
  🐛 Report Bug · 💡 Suggest Feature
</p>
