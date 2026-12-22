import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";
import { publicEnv } from "@/lib/public-env";

export const env = createEnv({
  client: {
    NEXT_PUBLIC_REGISTRY_URL: z.url(),
    NEXT_PUBLIC_REFLET_PUBLIC_KEY: z.string().startsWith("fb_pub_").optional(),
  },
  experimental__runtimeEnv: publicEnv,
  emptyStringAsUndefined: true,
});
