import { serverEnv } from "@/lib/env/serverEnv";
import sqlite from "@prisma/orm-sqlite/runtime";
import { contractFromJson } from "@prisma/orm-sqlite/static";
import "server-only";
import type { Contract } from "./contract";
import contractJson from "./contract.json" with { type: "json" };

// SQLite queries finish fast enough for Next.js to run them during the build
// and save the result in the page. For data that has to be read at request
// time, call `await connection()` from "next/server" before the query.
export const db = sqlite({
  contract: contractFromJson<Contract>(contractJson),
  path: serverEnv.DATABASE_URL,
});
