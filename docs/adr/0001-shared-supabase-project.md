# Host Polymathers and Awaken data in study-scheduler's Supabase project

Polymathers and Awaken's account data live in the existing `study-scheduler` Supabase project (ref `rrmhhjmjtwjvrbnosusq`). They use their own schemas only: `learn` and `awaken`. They never write to `public`, which belongs to the unrelated study-scheduler app. The owner chose this because the Supabase free plan was already full (two active projects), and one shared auth lets one account work across Polymathers and Awaken.

## Consequences

- Auth is shared project-wide: CAPTCHA, email confirmation, SMTP, redirect URLs and the user pool apply to study-scheduler too. Public sign-up therefore stays closed until study-scheduler gets an owner-only allowlist (engineering review R8).
- No triggers on `auth.users` may write into `public`. Account deletion removes `learn` and `awaken` rows, and deletes the auth user only when no `public` rows reference it.
- Free-plan limits (500 MB) are shared, so embeddings stay small.
