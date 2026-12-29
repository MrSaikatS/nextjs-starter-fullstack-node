import { createEnv } from "@t3-oss/env-nextjs";

// Next.js inlines NEXT_PUBLIC_ variables only when they are referenced by their
// full name, so each one has to be listed in both `client` and `runtimeEnv`.
export const clientEnv = createEnv({
  client: {
    // NEXT_PUBLIC_APP_URL: z.url(),
  },
  runtimeEnv: {
    // NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  },
  emptyStringAsUndefined: true,
});
