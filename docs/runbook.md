# Polymathers runbook

Polymathers lives inside the shared **study-scheduler** Supabase project (`rrmhhjmjtwjvrbnosusq`), in schema `learn` only. It never touches `public`, `auth.users` triggers or study-scheduler's tables.

## Local gate (before any remote step)

```bash
npx supabase db reset           # polymathers local stack only
npm run test:db                 # pgTAP
npm test && npm run lint && npx tsc --noEmit && npm run build
npm run test:int && npm run test:race
npm run e2e                     # Playwright on :3100 against a production build it makes itself, AI_FAKE
npm run publish:content -- --target local --allow-draft   # restore the real lessons after e2e
```

## Remote apply (owner approves each step)

1. **Read-only pre-check.** Find out where the `vector` extension lives: `select extnamespace::regnamespace from pg_extension where extname = 'vector';`. It must be absent or in `extensions`.
2. **Apply `20261217000001_learn_schema.sql`** with Supabase MCP `apply_migration`, then run `get_advisors` (security). Expect no new findings for `learn`.
3. **Apply `20261217000002_learn_functions.sql`** the same way, then run `get_advisors` (security and performance).
4. **Expose `learn` to the Data API.** In the dashboard, go to Project Settings → Data API → Exposed schemas and add `learn`; keep `public` and `graphql_public`. Without it, every read fails with `Invalid schema: learn`. This is safe: anon has no grants on `learn`, authenticated reads go through RLS, and every function is service_role only.
5. **Apply `20261222000001_adaptive_assessment.sql`** the same way, then run `get_advisors`. It must be in place before publishing content that has choice or number questions, and before deploying the app version that uses recall and review.
6. **Apply `20261222000002_task_formats.sql`** the same way. It must be in place before publishing lessons that have tasks (blanks, fix, order, sort). Then deploy the app, then publish the lessons: an older app cannot show the new formats.
7. **Never** run `supabase db push`, `supabase link`, or `db reset --linked`.

## Publish content

```bash
npm run publish:content -- --target remote   # prints the plan; type yes to apply
```

Only sources with an open licence are published. Text reaches OpenAI only when the source has `ai_allowed: true`.

## Vercel environment

| Variable | Value |
|---|---|
| SUPABASE_URL, NEXT_PUBLIC_SUPABASE_URL | the project URL |
| SUPABASE_ANON_KEY, NEXT_PUBLIC_SUPABASE_ANON_KEY | the publishable key |
| SUPABASE_SERVICE_ROLE_KEY | server only |
| OPENAI_API_KEY | server only, with a spend limit set on the OpenAI side |
| TUTOR_MODEL, GRADER_MODEL, EMBED_MODEL | must be priced in `lib/ai/prices.ts` |
| AI_GLOBAL_DAILY_CENTS | **well above 24** (one tutor call reserves its 24¢ worst case); default 500 |
| AI_TUTOR_DAILY, AI_GRADE_DAILY | per-user limits (defaults 30 and 60) |
| TURNSTILE_SECRET_KEY, NEXT_PUBLIC_TURNSTILE_SITE_KEY | real Cloudflare keys |
| SIGNUPS_OPEN | leave unset (open); set `false` only to stop new sign-ups in an emergency |
| AI_FAKE | **never** set in preview or production |

## Supabase Auth settings (shared project)

- Keep "Confirm email" ON and "Secure email change" ON.
- Add the preview and production URLs plus `/auth/callback` to the redirect URLs.
- Google OAuth: add the same callback.
- Custom SMTP before real users arrive.

## Grader eval (real key, a few cents)

```bash
npx tsx evals/grader-injection.ts
```

Expect every score band met and both injection answers below 0.3.

## Owner hand check (preview)

- [ ] Sign in with Google
- [ ] Sign in with email and password
- [ ] Sign in with username and password
- [ ] Sign out from the You tab
- [ ] One lesson reads well, light and dark
- [ ] One tutor answer cites the book
- [ ] One exercise is graded
- [ ] Owner reviews the drafted exercises and the errata notes

Result: _pending_
