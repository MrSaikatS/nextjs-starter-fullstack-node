import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const serverEnv = createEnv({
  server: {
    DATABASE_URL: z
      .string({ error: "DATABASE_URL is required" })
      .startsWith("file:", { error: "DATABASE_URL must start with file:" }),
  },
  experimental__runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});
