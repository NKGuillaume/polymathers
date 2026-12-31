# Polymathers runbook

Polymathers lives inside the shared **study-scheduler** Supabase project (`rrmhhjmjtwjvrbnosusq`), in the schemas `learn` and `awaken` only. It never touches `public`, `auth.users` triggers or study-scheduler's tables.

## Local gate (before any remote step)

```bash
npx supabase db reset           # polymathers local stack only
npm run test:db                 # pgTAP
npm test && npm run lint && npx tsc --noEmit && npm run build
npm run test:int && npm run test:race
npm run e2e                     # Playwright on :3100 against a production build it makes itself, AI_FAKE
npm run publish:content -- --target local --allow-draft   # restore the real lessons after e2e
```

## Release, in this order (owner approves each step)

New code expects its database change. If the app goes live first, it fails for every learner.

1. **Compare migrations.** List the files in `supabase/migrations` and the migrations applied online (Supabase MCP `list_migrations`). The online names have no date prefix from the file.
2. **Apply each missing migration** with Supabase MCP `apply_migration`, one file at a time in file order. Then run `get_advisors` (security and performance) and expect no new findings for `learn` or `awaken`.
3. **Release the app** by merging to `main`. Vercel deploys `main` to the live site; other branches make previews only.
4. **Publish the lessons** (below). An older app cannot show new question formats, so lessons come last.

**Never** run `supabase db push`, `supabase link`, or `db reset --linked`.

On 2026-12-24 all ten migrations, up to `related_concepts`, were applied online.

## Exposed schemas

In the Supabase dashboard, Project Settings, Data API, Exposed schemas: keep `public` and `graphql_public`, and have `learn`. Without `learn`, every read fails with `Invalid schema: learn`. Add `awaken` when Awaken's sign-in is built, because Awaken calls `awaken.mind_status`. This is safe for `learn`: anon has no grants, and signed-in reads go through RLS.

## Publish content

```bash
npm run publish:content -- --target remote   # prints the plan; type yes to apply
```

It reads the online keys from `.env.local`. Only sources with an open licence are published.

To take a lesson off the site, delete its file and publish with `--allow-draft`. The lesson is hidden, not deleted: its questions and every learner's rows stay in the database, and putting the file back and publishing shows it again. Publishing refuses to hide a lesson that somebody has finished or answered a question in. A lesson that was only opened can be hidden, and the learner's place in it is kept.

## Vercel environment

| Variable | Value |
|---|---|
| SUPABASE_URL, NEXT_PUBLIC_SUPABASE_URL | the project URL |
| SUPABASE_ANON_KEY, NEXT_PUBLIC_SUPABASE_ANON_KEY | the publishable key |
| SUPABASE_SERVICE_ROLE_KEY | server only |
| OPENAI_API_KEY, GRADER_MODEL | server only. Kept for grading behavioral interview answers. No published question uses it yet, but `lib/env.ts` requires both |
| AI_GLOBAL_DAILY_CENTS, AI_GRADE_DAILY | limits for AI grading: cents per day for everyone, and answers per day for each learner (defaults 500 and 60) |
| TURNSTILE_SECRET_KEY, NEXT_PUBLIC_TURNSTILE_SITE_KEY | real Cloudflare keys |
| SIGNUPS_OPEN | leave unset (open); set `false` only to stop new sign-ups in an emergency |
| AI_FAKE | **never** set in preview or production |

## Supabase Auth settings (shared project)

- Keep "Confirm email" ON and "Secure email change" ON.
- Add the preview and production URLs plus `/auth/callback` to the redirect URLs.
- Google sign-in, if the owner wants it: add the same callback.
- Custom SMTP before real users arrive. Sign-up confirmations and password resets both need it: Supabase's own mailer is for testing and sends only a few messages an hour.
- Password reset needs no address of its own. Its email comes back through `/auth/callback`, like a sign-up confirmation.
- A learner has one account for every app in this project, so a reset here also changes their password in Awaken and study-scheduler.

## Owner hand check, after a release

- [ ] Sign up and sign in, in a browser and on a phone
- [ ] Reset a password from "Forgot your password?" and open the link in the same browser
- [ ] Sign out from the You page
- [ ] One lesson reads well, light and dark
- [ ] One lesson and its checkpoint can be finished
