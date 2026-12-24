# Host Polymathers and Awaken data in study-scheduler's Supabase project

Polymathers and Awaken's account data live in the existing `study-scheduler` Supabase project (ref `rrmhhjmjtwjvrbnosusq`). They use their own schemas only: `learn` and `awaken`. They never write to `public`, which belongs to the unrelated study-scheduler app. The owner chose this because the Supabase free plan was already full (two active projects), and one shared auth lets one account work across Polymathers and Awaken.

## Consequences

- Auth is shared project-wide: CAPTCHA, email confirmation, SMTP, redirect URLs and the user pool apply to study-scheduler too. The first plan kept public sign-up closed until study-scheduler had an owner-only allowlist. On 2026-12-19 the owner opened sign-up without waiting for it, protected by Turnstile and usage limits. Whether study-scheduler has the allowlist is not recorded here: check, because any account made in Polymathers can also sign in there.
- No triggers on `auth.users` may write into `public`. Account deletion removes `learn` and `awaken` rows, and deletes the auth user only when no `public` rows reference it.
- Free-plan limits (500 MB) are shared.
