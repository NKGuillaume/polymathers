import "server-only";
import { z } from "zod";
import { PRICES } from "@/lib/ai/prices";

const bool = (def: boolean) =>
  z.preprocess((v) => (v === undefined ? def : ["1", "true"].includes(String(v).toLowerCase())), z.boolean());
const int = (def: number) => z.coerce.number().int().nonnegative().default(def);

const schema = z
  .object({
    SUPABASE_URL: z.string().min(1),
    SUPABASE_ANON_KEY: z.string().min(1),
    SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
    OPENAI_API_KEY: z.string().min(1).optional(),
    OPENAI_BASE_URL: z.string().min(1).optional(),
    TUTOR_MODEL: z.string().min(1),
    GRADER_MODEL: z.string().min(1),
    EMBED_MODEL: z.string().min(1),
    AI_FAKE: bool(false),
    AI_TUTOR_DAILY: int(30),
    AI_GRADE_DAILY: int(60),
    AI_GLOBAL_DAILY_CENTS: int(500),
    TURNSTILE_SECRET_KEY: z.string().min(1),
    SIGNUPS_OPEN: bool(false),
    // while SIGNUPS_OPEN is false, only these emails may create a profile (comma-separated, case-insensitive)
    INVITED_EMAILS: z
      .string()
      .default("")
      .transform((s) => s.split(",").map((x) => x.trim().toLowerCase()).filter(Boolean)),
  })
  .refine((e) => e.AI_FAKE || e.OPENAI_API_KEY, { path: ["OPENAI_API_KEY"], message: "required unless AI_FAKE" })
  // an unpriced model would let billed calls through the cap and then fail to record spend
  .superRefine((e, ctx) => {
    if (e.AI_FAKE) return;
    for (const k of ["TUTOR_MODEL", "GRADER_MODEL", "EMBED_MODEL"] as const)
      if (!(e[k] in PRICES)) ctx.addIssue({ code: "custom", path: [k], message: "model missing from lib/ai/prices.ts" });
  });

export type ServerEnv = z.infer<typeof schema>;

export function parseServerEnv(raw: Record<string, string | undefined>): ServerEnv {
  // empty strings (as in .env.example) count as unset
  const cleaned = Object.fromEntries(Object.entries(raw).filter(([, v]) => v !== ""));
  const r = schema.safeParse(cleaned);
  if (!r.success) {
    const keys = [...new Set(r.error.issues.map((i) => String(i.path[0])))];
    throw new Error(`Invalid environment: ${keys.join(", ")}`);
  }
  return r.data;
}

let cached: ServerEnv | undefined;
export const serverEnv = (): ServerEnv => (cached ??= parseServerEnv(process.env));
