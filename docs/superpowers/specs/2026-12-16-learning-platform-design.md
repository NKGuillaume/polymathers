# Polymathers (learning platform) + Awaken Mind: Design

Date: 2026-12-16 · Status: draft, awaiting owner approval
Source vision: the owner's "AI-Powered Personalized Learning Platform" product vision (sections 1–20), pasted in the brainstorming session. This doc does not restate it; it records what v1 builds, how, and what the brainstorming changed.

---

## 1. Intent and why

A personal learning workspace where someone builds deep, lasting, connected knowledge across subjects. Lessons are grounded in real sources, an AI tutor explains them, answers are graded against rubrics, and spaced review keeps knowledge from fading. A Personal Knowledge System (PKS) tracks what the learner actually understands.

It optionally links to **Awaken** (the owner's existing fitness-quest app, `Downloads\projects\awaken`, live at awaken-fawn.vercel.app), so learning levels up the same character that workouts level up. Together the two apps make "a gamification of life": a learner sees their development as a whole person, body and mind. The polymath ideal matters: the system should reward breadth across many subjects, not just maxing one.

Linking is optional both ways: a fitness-only Awaken user never needs the learning app, and a learner never needs Awaken.

## 2. Goals, non-goals, anti-goals

**Goals (v1)**
- A learner can sign up, pick a curated pathway, read a source-grounded lesson, ask the tutor about it, answer graded exercises, and get scheduled reviews that come back days later.
- The PKS records evidence-based mastery per concept, and the learner can see and correct it.
- A linked Awaken account shows a **Mind** stat with an inner wheel of subjects, fed only by demonstrated understanding.
- It looks and feels like a calm, professional academic workspace (its own look, not Awaken's).

**Non-goals (v1, deferred, see §6)**: global knowledge-map visualization, library uploads, learning plans, unified search, notifications, AI-generated and user-created pathways, diagnostics, dashboard customization, social features, large practical projects (the vision excludes these permanently).

**Anti-goals (failure even if it "works")**
- Stats you can farm by skimming or clicking through.
- AI that states wrong facts or invents references with confidence.
- Copyrighted books reproduced in lessons.
- Guilt inside Polymathers itself: no penalty, guilt mechanics or streak shaming in the learning app. (Consequences for a skipped daily lesson live only in Awaken, for linked players who opted into its quest rules: decision 13.)
- Leaking learning content (answers, notes, tutor chats) into Awaken or anywhere else.
- Making fitness-only Awaken users jump through learning hoops.

## 3. Constraints

- **Supabase project `study-scheduler`** (ref `rrmhhjmjtwjvrbnosusq`) hosts the data. It belongs to a separate, unrelated app that uses the `public` schema (tables incl. `profiles`, `review_items`, `quizzes`, `materials`, `ai_usage`). Therefore:
  - The learning app uses its **own schema `learn`**; Awaken's cloud data uses schema **`awaken`**. Nothing is added to `public`.
  - Auth users are shared project-wide (study-scheduler's one current user would also be able to sign in). Auth settings (site URL, redirect URLs, Google OAuth client, email templates) are shared; all three apps' domains must be allowed. Email templates should stay app-neutral.
  - No triggers exist on `auth.users` today; don't add any that write into `public`.
  - Extensions present: plpgsql, pg_stat_statements, uuid-ossp, pgcrypto, supabase_vault. `vector` (pgvector) must be enabled.
  - Free-plan limits apply (500 MB DB, etc.); keep embeddings small.
- **Public, free, open sign-up** (decision 10). A public site with free AI needs protection, all *builder's calls*: email confirmation for email/username sign-ups; CAPTCHA (Cloudflare Turnstile, supported by Supabase Auth) on sign-up and sign-in; per-user daily AI limits **plus a global daily OpenAI spend cap** that turns AI features off gracefully until the next day; a monthly budget limit set in the OpenAI dashboard; a privacy policy and terms page; no ads (keeps NC books usable).
- **OpenAI API** for all AI. The key stays server-side.
- **Awaken today**: Next.js static export (`output: "export"`), no server, all state in localStorage, no accounts (by the owner's earlier choice, now revised). Stats: `str, end, agi, con, mob, wil`, each starting at `5 × rank index`. Stats grow through progress units against `STAT_THRESHOLD`: Constitution `con` +1 per 7 streak steps; Will `wil` +1 per 3 qualifying clears (quest cleared on a low-energy day, or a penalty quest cleared). The streak steps only on cleared *training* days; on app open, `applyMissedDays` turns missed scheduled training days into a streak reset (or shield use) plus a penalty quest. Rules engine, no AI. Its design is the "Webtoon Chapter" system in Awaken's `DESIGN.md`.
- Owner's sign-in requirement: Google, email + password, **or username + password**. Supabase Auth has no native username login.
- Content must respect copyright, licensing and attribution.
- Accessibility (keyboard, screen readers, text size, accessible diagrams) and privacy (export, delete, private by default) are non-negotiable.

## 4. Approaches considered

| | Approach | Trade-off |
|---|---|---|
| **Picked** | **Supabase (shared auth + Postgres + pgvector) + OpenAI API directly**, Next.js on Vercel | Fastest; owner already runs three Supabase apps. Costs: OpenAI bill from day one; username login needs a small custom lookup. |
| Rejected | All-Azure on student credits (Azure OpenAI, Azure Postgres, Entra External ID) | Credits cover AI, but ~3× setup, new services, credits expire. |
| Kept open | Supabase now, **Azure OpenAI later** for AI billing | Becomes a config change because all AI goes through one module with a configurable base URL/models. Needs a check that the owner's student subscription can access Azure OpenAI. |
| Rejected | AWS | Doesn't host OpenAI's flagship models; most setup. |

Within the picked approach: two separate apps/repos (new learning app + existing Awaken), **one shared Supabase auth**, rather than two account systems linked by OAuth. The link is a single switch.

## 5. Decisions made by the owner

1. Build the learning platform described in the vision; first version shrunk as in §6.
2. Supabase + OpenAI; host inside the existing `study-scheduler` project, own tables.
3. Sign-in: Google, email + password, username + password.
4. Awaken gains accounts as part of this project.
5. **Mind replaces Will** as Awaken's sixth outer stat. Outer wheel: Strength, Endurance, Agility, Constitution, Mobility, **Mind**.
6. Tapping Mind opens an **inner wheel** of subjects: Mathematics, Physics, Philosophy, Psychology, Finance, Business, and more as the platform adds them (Computer Science, Politics…). Goal: become a polymath.
7. All eight recommendations accepted, including the revisions:
   - Shrink v1 (+ minimal Dashboard and sign-in; 2–3 subjects done well; concept/prerequisite data from day one).
   - Lessons grounded in openly licensed books (superseded in detail by decision 11 below); Library links to copyrighted books, never reproduces them.
   - Stats hard to farm: points only for demonstrated understanding, grader injection-safe, points computed server-side, small immediate + larger delayed rewards, daily cap.
   - One shared account system; link = one switch ("Show my learning in Awaken").
   - Awaken receives numbers only.
   - Daily Mind quest in Awaken (now defined by decision 12).
   - No separate Consistency/Discipline/Intelligence stats. (The "study day counts as a streak day" idea is superseded by decision 12: studying never touches the workout streak.)
   - OpenAI cost control: cheaper model for grading/flashcards, strongest for tutor, daily per-user limits; FSRS for review scheduling.
   - Subject (knowledge) stats never decrease; fading knowledge shows a "fading" mark and enters the review queue. (Mind and Constitution *can* drop for a skipped daily lesson: decision 13.)
8. Tooling during the build: pstack, gstack, karpathy-guidelines, Matt Pocock skills (TDD, domain modeling, codebase design, code review); every front-end skill for the UI (impeccable, ui-ux-pro-max, MotionSites and the rest). Which skill runs at which stage: §13. (Max two subagents at a time.)
9. The app is named **Polymathers**.
10. **Public, open sign-up, free forever.** Anyone on the web can sign up; it will never charge money.
11. **Lessons come from books, not AI-written text.** The reading in a lesson is the book's own text (adapted and attributed as its license allows), based on chapters/sections. How lessons are cut and assembled will be re-evaluated before the content step. AI keeps its supporting roles (tutor, grading).
12. **Awaken: workouts stay required; studying never stands in for a workout.** The only Polymathers requirement that appears in Awaken is **one lesson a day** (linked players only).
13. **A skipped daily lesson lowers Mind and Constitution** in Awaken (linked players). Workouts keep their existing rules unchanged.

## 6. v1 scope

**In v1**
- **Auth & account**: Google, email + password, username + password; optional, skippable onboarding (interests, weekly study time, daily goal); settings (theme light/dark, text size, Awaken link switch, export data, delete account).
- **Dashboard (minimal)**: today's goal (default: 1 lesson), reviews due, continue lesson, active pathways, mastery per subject, streak, this week's activity.
- **Pathways**: curated only; objectives, ordered lessons, prerequisite concepts, sources, completion and mastery. Multiple pathways at once.
- **Lesson screen**: three areas (navigation · reading · tutor panel); the default 10-step lesson structure, adaptable per subject; math (KaTeX) and code rendering; comprehension checks, worked examples, independent exercises, end-of-lesson assessment, feedback, review scheduling.
- **AI Tutor**: Lesson mode and Socratic mode in the lesson panel; Exploration mode on the Tutor page.
- **Review Center**: due queue, review session (interleaved across pathways), simple mastery overview, review history.
- **PKS**: per-concept state and evidence; "Learning Profile" page to inspect, reset a concept, and dispute.
- **Library (read-only)**: the sources lessons cite, with license and attribution, plus links to recommended (copyrighted) books.
- **Mind points + Awaken link** (see §7.6, §8).

**Content at launch**: 2–3 subjects, one curated pathway each; a pathway at launch is **one unit, 8–12 lessons** (*builder's call*). Candidate subjects: Mathematics, Psychology, Philosophy (problem-first, concept-first, text-first lesson styles).

**Which books can be lesson reading** (owner: "books if possible… PDFs online, open resources"; app is free and non-commercial, decision 10):
- **Allowed:** public domain (e.g. Project Gutenberg classics), CC BY, CC BY-SA, and CC BY-NC / CC BY-NC-SA (usable because Polymathers never charges and shows no ads). Each lesson shows title, authors, license and a link to the original; adapted lessons from SA books carry the same license.
- **Not allowed:** copyrighted books, even when a PDF is downloadable online. "Free to read" is not "free to republish", and Polymathers is public. Those books are linked from the Library only. No-derivatives (ND) books are skipped.
- **AI-use clauses:** current OpenStax editions (Psychology 2e, Introduction to Philosophy, Precalculus 2e, Introductory Statistics 2e, Calculus) are CC BY-NC-SA 4.0 *and* their prefaces forbid ingestion "into large language models or generative AI offerings without OpenStax's prior written permission." Their text may be shown as lesson reading but must never be sent to OpenAI, which would leave the tutor and grader blind for those lessons. **Builder's call:** launch subjects use books without an AI clause so the tutor can see the reading; OpenStax books are added later if the owner obtains written permission (one email to OpenStax).
- Every book's license and any AI terms are recorded in `sources` and checked before import.

**Deferred**: knowledge-graph visualization (the concept/prerequisite *data* ships in v1), library uploads and resource analysis, learning plans, unified search, notifications, AI-generated and user-created pathways, diagnostics, dashboard customization, achievements beyond streak and mastery, social.

## 7. System design

### 7.1 Components

```
[Learning app: Next.js on Vercel] ──server only──> [OpenAI API]
        │  (user JWT, RLS)                    (lib/ai: tutor, grader, generator, embeddings)
        ▼
[Supabase study-scheduler]  schema learn  ◄── RPC (numbers only) ── [Awaken: static Next.js]
   auth (shared)            schema awaken ◄── sync player state ───┘
```

- **Learning app**: Next.js (App Router) + TypeScript + Tailwind, `@supabase/ssr`, OpenAI SDK, `ts-fsrs`, KaTeX, Vitest + Playwright (matches Awaken's tooling). All writes that affect mastery, points or AI usage go through server code; the browser never holds the service key or the OpenAI key.
- **Awaken** stays a static site. It adds the Supabase JS client (anon key) for optional sign-in, state sync, and reading Mind numbers through RPCs.
- **Supabase**: schemas `learn` and `awaken`, RLS on every table, pgvector.

### 7.2 Data model (schema `learn`)

Content (written by admin pipeline; readable by all signed-in users):
- `subjects` (slug, name, color/icon)
- `sources` (title, authors, publisher, license, url, attribution text)
- `source_chunks` (source_id, locator: chapter/section/page, text, embedding)
- `concepts` (subject_id, slug, name, one-line definition)
- `concept_prereqs` (concept_id, prereq_id): the knowledge-graph data
- `pathways` (subject_id, kind = curated|ai|user, title, objectives, owner_id null for curated)
- `lessons` (pathway_id, position, title, objectives, sections JSON, status = draft|reviewed|published)
- `lesson_concepts`, `lesson_citations` (lesson_id, section_key, source_chunk_id)
- `exercises` (lesson_id, concept_id, dimension = recall|comprehension|application|analysis|synthesis, prompt, rubric JSON, reference answer, difficulty)

Learner (RLS: owner read; writes via server/RPC only where noted):
- `profiles` (user_id, username unique, display name, timezone, daily goal, onboarding answers, `awaken_link` bool, theme/text prefs)
- `enrollments` (user_id, pathway_id, started_at)
- `lesson_progress` (user_id, lesson_id, section reached, completed_at): **completion**
- `attempts` (user_id, exercise_id, answer, score 0–1, per-criterion breakdown, feedback, misconceptions, model, challenged, regraded_score): server-written
- `concept_state` (user_id, concept_id, mastery 0–1, evidence_count, FSRS card fields: due, stability, difficulty, reps, lapses, last_review): **mastery + retention**, server-written
- `review_log` (user_id, concept_id, exercise_id, rating, reviewed_at)
- `tutor_threads`, `tutor_messages` (user_id, lesson_id?, mode, role, content, cited chunk ids)
- `mind_ledger` (user_id, subject_id, points, reason = attempt|review, ref id, created_at): append-only, server-written
- `ai_usage` (user_id, day, tutor_calls, grade_calls, tokens): for daily limits

Three progress indicators stay separate: completion (`lesson_progress`), mastery (`concept_state.mastery`), retention (FSRS retrievability from `concept_state`).

### 7.3 Auth

- Supabase Auth: Google OAuth and email + password.
- Username: chosen at sign-up, stored in `learn.profiles.username` (unique, case-insensitive). The sign-in form accepts "email or username"; a server route resolves username → email and signs in. It is rate-limited and returns the same error for unknown user and wrong password (no account enumeration).
- Sessions are per site; the learner signs in once on each app with the same account.

### 7.4 AI module (`lib/ai`, server-only)

- One wrapper around the OpenAI SDK. Models are set per role by env vars (`TUTOR_MODEL`, `GRADER_MODEL`, `GENERATOR_MODEL`, `EMBED_MODEL`); base URL is configurable (Azure OpenAI later). Every call records usage in `ai_usage` and checks the daily limit first.
- **Tutor** (streaming): context = the current lesson section, retrieved source chunks (pgvector), and a short PKS summary of the learner's related concepts. Modes: Lesson, Socratic, Exploration (different system prompts). The model cites by **chunk id only**; the server renders titles/locators/links from the DB, so the model can't invent a reference. Content not backed by a chunk is visibly labeled "Tutor explanation (AI)"; uncertainty is stated.
- **Grader**: structured output (score per rubric criterion, overall, strengths, misconceptions, feedback). The learner's answer is passed as quoted data with instructions to ignore any instructions inside it. Has injection test cases. The learner can **challenge** a grade: re-graded once by the stronger model, showing its reasoning; both results kept.
- **Book import** (admin pipeline, not per user; **no AI-written lesson text**, decision 11): import an allowed book (§6) → split by chapter/section → each lesson's reading = the book's own text (light formatting adaptation only) with its figures, worked examples and exercises where the license covers them → chunks + embeddings for tutor retrieval (books without an AI clause only) → concepts + prerequisites tagged → stored as `draft` → the owner reviews and publishes in a simple admin view. AI may *assist* the admin with tagging concepts and drafting grading rubrics for the book's exercises; the owner approves those. Exactly how chapters become lessons is re-evaluated before this step (owner's note).

### 7.5 Reviews

- FSRS via `ts-fsrs`, one card per (learner, concept). A review item is an exercise for that concept, varied by dimension (explain in own words, apply to a new example, spot the mistake…). The AI grade maps to an FSRS rating (e.g. <0.4 Again, <0.7 Hard, <0.9 Good, else Easy; constants are the builder's).
- Sessions interleave concepts across pathways. Overdue concepts with low retrievability are flagged **fading**.

### 7.6 Mind points (anti-farming)

- **Immediate**: a graded exercise scoring ≥ a threshold earns a few points for its subject, first pass per exercise only.
- **Delayed (bigger)**: passing a spaced review earns more, scaled by the interval (remembering after 3 weeks beats remembering after 1 day).
- Nothing for opening, reading, or completing lessons.
- **Daily cap** per learner across subjects.
- Points are written only by server code into `mind_ledger`; no client write path.
- **Subject stat** = level curve over that subject's ledger total.
- **Mind** (Awaken outer stat) rewards breadth: a concave sum over subjects, e.g. `Mind = k · Σ √(subject_points)`. Raising a weak subject adds more than raising a strong one by the same points, and starting a new subject never lowers Mind. Constants are the builder's.
- Subject stats never decrease; fading shows as a mark on the subject's spoke. **Mind** (the outer value) can drop only through a skipped daily lesson (§8.4): stored as server-written entries in `awaken.mind_adjustments` (user_id, date, delta), so displayed Mind = breadth formula + sum of adjustments, floored at 0. Subject points are never touched, so the inner wheel stays an honest picture of knowledge.

## 8. Awaken changes

1. **Optional accounts + sync.** Sign-in (same three methods) is optional; device-only play keeps working offline. On first sign-in, the local state uploads to `awaken.player_state` (user_id, state JSON, schema version, updated_at). After that, local stays primary and syncs on load and after each quest; conflicts resolve by most recent `updated_at`, with the other copy kept as a backup row. No local progress is ever lost.
2. **Will → Mind (all players).** Remove `wil` from `StatKey`, the wheel, the engine and the stat thresholds; remove Will's earning rule. Migration (bump the storage schema version): each player gets back `wil − (starting value for their rank)` as **unspent stat points** (Will earned or allocated beyond the free baseline; the baseline itself is not refunded), plus any `wil` progress units are dropped. Mind starts at 0 and is never fed from fitness. (*Builder's call.*)
3. **Mind spoke + inner wheel.** Mind's value and the inner wheel's per-subject levels and fading marks come from an RPC, `awaken.mind_summary()` (security definer, reads `learn.mind_ledger` and `concept_state` for `auth.uid()` only if `learn.profiles.awaken_link` is on). It returns numbers and flags only. Drawn in Awaken's existing Webtoon Chapter style.
   - Not signed in or not linked: the Mind spoke shows at zero, locked, with one quiet line ("Link a learning account to grow Mind"). *Builder's call; owner to confirm.*
4. **Daily lesson requirement** (linked players only, decision 12): Awaken shows a daily **"1 lesson"** quest beside the workout. A lesson counts as done when the learner reaches its end and submits the end-of-lesson check, any score (*builder's call*: one lesson, as the owner said, but not a pure click-through). Status comes from `awaken.mind_quest_today()`; past days from `awaken.lesson_days(from, to)`, because `applyMissedDays` runs on the next app open, not on the day itself. Clearing it gives Awaken XP in line with a light training day.
   **Skipped lesson day** (decision 13): on the next app open, Awaken checks each past day since the last check (from `lesson_days`) and, for each day with no lesson done, lowers **Mind** and **Constitution** by a small fixed amount. *Builder's calls, owner to confirm:* every calendar day counts (training and rest days alike), in the player's timezone; only days after linking count; the day of linking is a free day; Awaken's existing shields can block a day's drop, as they block a streak reset; Constitution never drops below its starting value for the player's rank, Mind never below 0; the drop is shown plainly ("Missed lesson · Mind −1 · Constitution −1"), with no penalty quest. Constitution's drop is applied by Awaken's engine (client-side, like all body stats); Mind's drop is written server-side to `awaken.mind_adjustments` by `awaken.apply_missed_lessons()`, which is idempotent per day.
5. **Workouts are untouched.** Studying never stands in for a workout: it doesn't step the workout streak, doesn't protect it, and doesn't skip a training penalty. Awaken's fitness rules stay exactly as they are (apart from Will → Mind).

## 9. UX

### 9.1 Look

Its own identity, distinct from Awaken: **academic minimalism** for reading (neutral paper-like surfaces, refined serif/sans pairing, generous measure), **productivity workspace** for structure (sidebar, modular cards), **knowledge explorer** touches for mastery visuals. Light and dark modes, accessible type scale, subtle purposeful motion (respect reduced motion). Visual direction is produced with impeccable + ui-ux-pro-max; MotionSites only for the public landing page. **The owner approves full visual mockups (not ASCII) of the dashboard and lesson screen before UI is built.**

### 9.2 Key flows

1. **First visit**: landing → sign up (Google / email / username) → optional onboarding (skip anytime) → choose a pathway → first lesson.
2. **Daily loop**: dashboard "Today" → reviews due (if any) → next lesson → read, ask tutor, comprehension checks → exercises → graded feedback with "Psychology +6" shown honestly ("more after you remember it in review" for delayed points) → back to dashboard.
3. **Review session**: due queue across subjects → one exercise at a time → AI feedback → FSRS reschedule → session summary (retained, fading, next due).
4. **Challenge a grade**: "I think this is wrong" → regrade with reasoning → both kept.
5. **Link Awaken**: Settings → "Show my learning in Awaken" on → open Awaken → sign in with the same account → Mind spoke and inner wheel fill in.
6. **Privacy**: Learning Profile shows what the PKS believes; reset a concept; export all data (JSON); delete account (removes `learn` rows and `awaken` rows; the shared auth user is deleted only if no other app data remains).

### 9.3 Lesson screen

Three areas: left navigation (sections, objectives, completion, prev/next), center reading column (sources cited inline, footnote-style, with license/attribution footer), right tutor panel (collapsible; select text → "Ask about this"). On narrow screens the tutor becomes a bottom sheet. Fully keyboard-operable.

## 10. Build order

0. Repo + Vercel project; Supabase `learn` schema, RLS, pgvector; auth (all three methods).
1. Book import for one book → one published pathway (owner reviews lessons; chapter→lesson shape re-evaluated first).
2. **Visual direction + mockups approved** (impeccable).
3. Lesson screen + exercises + grader + PKS updates.
4. Review Center (FSRS).
5. Tutor (panel + page).
6. Dashboard, onboarding, settings, privacy (export/delete), Library.
7. Mind ledger, caps, `mind_summary` / `mind_quest_today` RPCs.
8. Awaken: accounts + sync, Will → Mind migration, Mind spoke + inner wheel, Mind quest, cross-app streak.
9. Remaining 1–2 subjects' content; accessibility audit; deploy.

## 11. Testing

- Unit (TDD): points rules and daily cap, Mind formula properties (weak-subject gain > strong-subject gain; new subject never lowers), grade→FSRS mapping, username resolution, Will→Mind migration, skipped-lesson drops (per day, idempotent, shields, floors, timezone, days before linking ignored).
- Grader: fixed answers with expected score bands, plus prompt-injection answers that must not score high.
- RLS: learner A can't read B's rows; clients can't write `attempts`, `concept_state`, `mind_ledger`.
- E2E (Playwright): sign up → lesson → graded exercise → review appears; link → Awaken shows Mind.
- Awaken: existing tests stay green; sync conflict cases; offline play.

## 12. Left to the builder

Exact constants (points, caps, thresholds, FSRS rating cut-offs, Mind `k`), prompt wording, chunk size, which OpenAI model per role, folder structure, component library, admin view's look.

## 13. Skills by stage (owner requirement: all of them, none skipped)

| Stage | Skills |
|---|---|
| Design review (before the plan) | gstack `plan-eng-review` (architecture, data flow, edge cases), gstack `plan-design-review` (UX), Matt Pocock `domain-modeling` (PKS, points, Mind), `karpathy-guidelines` (surface assumptions) |
| Plan | superpowers `writing-plans` |
| Visual direction + mockups | `impeccable` (leads; owns DESIGN.md), `ui-ux-pro-max` (palette, type pairing, UX rules), `design-taste-frontend`, `high-end-visual-design`, `frontend-design`, `dataviz` (mastery charts, subject wheel) |
| Landing page | `motionsites-web-builder` |
| Build | pstack (`poteto-mode` runner + `poteto-agent` delegates), Matt Pocock `tdd` + `codebase-design`, superpowers `test-driven-development`, `karpathy-guidelines`, gstack `guard` (safety) + `build-check` (green before every commit) |
| UI polish | `emil-design-eng` (interaction details), `make-interfaces-feel-better`, `animate` / motion skills (subtle only, reduced-motion respected) |
| Review | gstack `review`, Matt Pocock `code-review`, `web-design-guidelines`, `impeccable` critique/audit, accessibility audit (`ecc:accessibility`, WCAG 2.2 AA), gstack `qa` |
| Ship | gstack `land-and-deploy`, gstack `retro` |

## 14. Builder-check questions: all resolved

Resolved by the owner (2026-12-16): audience and money → decision 10; lesson sources → decision 11 and §6; studying vs workouts → decision 12 and §8.5; missed lesson day → decision 13 and §8.4. Book import's chapter→lesson shape is deliberately left open until build step 1 (owner's note).

---

# Engineering review (gstack /plan-eng-review, 2026-12-17)

Target (fixed): this design doc, §1–§14 as approved by the owner on 2026-12-16. Review records follow; the approved design above is unchanged except where a recorded answer amends it.

## Scope Challenge

**What already exists:** Awaken's versioned storage with a `migrate` hook (`lib/storage/index.ts:10`, `lib/game/store.ts:51-58`, envelope v2) fits the Will→Mind migration (bump to v3). Supabase gives pgvector, Google OAuth, CAPTCHA (project-wide), custom SMTP. npm: `ts-fsrs` 6.0.1, `@supabase/ssr` 0.12.7, `@supabase/supabase-js` 2.120.1, `openai` 7.77.0, `katex` 0.19.1 [measured: npm view, 2026-12-17]. Supabase Auth has no native username sign-in; the lookup-then-`signInWithPassword` pattern is the standard workaround.

**Complexity:** new app ≈ 60–70 files [estimated], new services: AI module, book import, review scheduler, Mind points, username sign-in route, Awaken sync (6). Gate trips (≥8 files, ≥2 services).

**Findings**
1. [CRITICAL] (confidence: 8/10) §3 "CAPTCHA (Cloudflare Turnstile, supported by Supabase Auth) on sign-up and sign-in": Supabase's CAPTCHA switch is project-wide (Settings › Authentication › Bot and Abuse Protection). Turning it on in `study-scheduler` makes every sign-up/sign-in without a token fail, including study-scheduler's own login and Awaken's. → R1.
2. [CRITICAL] (confidence: 9/10) §3 "email confirmation for email/username sign-ups": Supabase's built-in email refuses delivery to addresses outside the project's team and is rate-capped (docs: auth-smtp). Confirmation and password-reset emails would fail for every user but the owner. → R2.
3. [CRITICAL] (confidence: 8/10) §8.4 "Awaken's existing shields can block a day's drop" vs `lib/engine/engine.ts:239-242` (shields bridge missed *training* days, "one shield per scan") and decision 12/13 "Workouts keep their existing rules unchanged". Spending a shield on a lesson leaves fewer for workouts. → R3.
4. [INFORMATIONAL] (confidence: 9/10) §8.2 refund "`wil − (starting value for their rank)`": `engine.ts:73-74` sets `start = 5 * rankIdx(rank)` from `assessRank(profile)` at creation; the *current* rank can differ later. Correction (no behavior change): baseline = `5 × rankIdx(assessRank(profile).rank)`; same baseline for Constitution's floor.
5. [INFORMATIONAL] (confidence: 8/10) §8.4 drops need data only available online; Awaken is offline-first. Correction (necessary implementation): a separate synced cursor `lessonsCheckedThrough`; missed-lesson drops apply only when the RPC answers; never re-applied for a checked day.
6. [INFORMATIONAL] (confidence: 7/10) §8.4 "in the player's timezone": Polymathers and Awaken could disagree on the day boundary. Correction: one stored timezone (`learn.profiles.timezone`) decides lesson days for both apps.
7. [INFORMATIONAL] (confidence: 8/10) §7.6/§8.3: the Mind formula must have one owner (red flag: hand-synced logic). Correction: one SQL function computes Mind; every caller reads it.

**Reality rows**
- REALITY: premise-table pass 9 premises checked (Awaken stats/thresholds, missed-day scan, storage versioning, static export, Supabase schema/users/triggers via SQL, OpenStax licenses, Supabase username/CAPTCHA/SMTP docs, npm packages); unverified=1 (study-scheduler sign-in code not available locally) awaken/lib/engine/engine.ts:228-252
- REALITY: already-done pass no Mind/accounts work exists; StatKey still includes wil awaken/lib/engine/types.ts:5
- REALITY: surface-check pass npm packages verified with npm view (versions recorded in Scope Challenge); test tooling present awaken/package.json:37
- REALITY: binding-decisions pass owner decisions 1–13 respected, none reintroduced polymathers/docs/superpowers/specs/2026-12-16-learning-platform-design.md:60-85
- REALITY: numbers finding file counts are [estimated]; package versions [measured] polymathers/docs/superpowers/specs/2026-12-16-learning-platform-design.md:260
- REALITY: deferred-asks pass no linked issue; all builder-check asks resolved polymathers/docs/superpowers/specs/2026-12-16-learning-platform-design.md:246
- REALITY: pr-count finding three repos touched (Polymathers, Awaken, study-scheduler allowlist) → at least three PRs polymathers/docs/superpowers/specs/2026-12-16-learning-platform-design.md:208

**Scope record:** feature answers: none proposed (scope already cut in brainstorming); structure: Smaller arrangement (owner, AskUserQuestion D3, 2026-12-17); accepted scope: all approved features unchanged; lessons stored as files in the Polymathers repo (import script writes them, owner reviews as file changes, publish script seeds the DB) instead of an admin web view; Awaken reads one RPC `awaken.mind_status(from, to)` (Mind, subject levels, fading flags, today's lesson status, past lesson days); Mind computed by one SQL function; ~55 files, 5 services [estimated]; pending remedies: none (R1–R3 approved).
**Scope Challenge result:** scope accepted as-is (smaller arrangement preserves scope).

## Decision ledger

### R1: Bot protection for public sign-up
Finding: 1, CRITICAL, 8/10, design §3, reviewer: plan-eng-review
Plan baseline: §3 "CAPTCHA (Cloudflare Turnstile, supported by Supabase Auth) on sign-up and sign-in" (builder's call, approved with the doc 2026-12-16)
Runtime evidence: Supabase CAPTCHA is a project-wide toggle (supabase.com/docs/guides/auth/auth-captcha); study-scheduler's login code not inspected (unknown whether it sends tokens)
Comparison grid:
| Choice | Current | A | B | C |
|---|---|---|---|---|
| R1 where CAPTCHA is checked | Supabase project-wide | Polymathers server; AI features locked until verified | Supabase project-wide + add Turnstile to study-scheduler and Awaken forms | none |
| R2 email delivery | pending | pending | pending | pending |
| R3 shields | pending | pending | pending | pending |
Question D4: see AskUserQuestion D4 (verbatim in chat)
Header: Bot protection
Options:
A) Check in our app (recommended)
Polymathers' server checks a Turnstile token at sign-up; AI features (tutor, grading) unlock only for verified accounts, so bot accounts cost nothing. Supabase's project switch stays off; study-scheduler untouched. CC ~20 min.
B) Project-wide switch
Turn on Supabase CAPTCHA and add Turnstile to study-scheduler's and Awaken's sign-in forms too. Touches the unrelated app. CC ~30 min + study-scheduler change.
C) No CAPTCHA
Rely on email confirmation + the global AI spend cap. Least work; bots can still create accounts and use the daily AI allowance until the cap.
State: approved
Actual answer: A) Check in our app (owner, AskUserQuestion D4, 2026-12-17)
Accepted scope: Turnstile token verified by Polymathers' server at sign-up (email/username) and at first AI use for Google sign-ups; `learn.profiles.verified_human` set only by the server; tutor and grading refuse unverified accounts; Supabase project-wide CAPTCHA stays off; study-scheduler untouched. Tests: unverified account gets no AI call; forged/expired token rejected; verified flag not client-writable (RLS).
History: none

### R2: Email delivery for sign-up and password reset
Finding: 2, CRITICAL, 9/10, design §3, reviewer: plan-eng-review
Plan baseline: §3 email confirmation; §6 email + password and username + password sign-in (owner decision 3)
Runtime evidence: Supabase default SMTP refuses non-team recipients and is rate-capped (supabase.com/docs/guides/auth/auth-smtp)
Comparison grid:
| Choice | Current | A | B |
|---|---|---|---|
| R2 email sender | Supabase default (team-only) | custom SMTP (free tier, e.g. Resend/Brevo) + raised auth email rate limit | Google-only sign-in at launch |
| Owner decision 3 (3 sign-in methods) | approved | kept | narrowed until later |
| R1, R3 | pending | pending | pending |
Question D5: see AskUserQuestion D5 (verbatim in chat)
Header: Email sending
Options:
A) Custom email sender (recommended)
Connect a free email service to the Supabase project so confirmation and reset emails reach anyone; raise the auth email limit. Needs a sender address or domain you control. CC ~15 min + your account setup.
B) Google sign-in only
Launch with Google only; add email/username later. Narrows the sign-in options you asked for.
State: approved
Actual answer: A) Custom email sender (owner, AskUserQuestion D5, 2026-12-17)
Accepted scope: custom SMTP (free-tier provider; owner creates the account and sender address/domain) configured on the `study-scheduler` project; auth email rate limit raised; app-neutral email templates. Tests: confirmation and reset emails reach a non-team address (manual check at deploy).
History: none

### R3: Do shields protect against a missed lesson?
Finding: 3, CRITICAL, 8/10, design §8.4 vs engine.ts:239-242, reviewer: plan-eng-review
Plan baseline: §8.4 shields can block a day's drop (builder's call, approved 2026-12-16); decision 12/13 workouts unchanged (owner)
Runtime evidence: shields are consumed by missed training days, one per scan (`engine.ts:239-242`)
Comparison grid:
| Choice | Current | A | B | C |
|---|---|---|---|---|
| R3 lesson-miss protection | shared workout shields | none | separate study shields (1 per 7 lesson days, max 2) | shared workout shields |
| Workout rules (decision 12/13) | unchanged | unchanged | unchanged | changed (fewer shields for workouts) |
| R1, R2 | pending | pending | pending | pending |
Question D6: see AskUserQuestion D6 (verbatim in chat)
Header: Lesson shields
Options:
A) No shields for lessons (recommended)
Every missed lesson day drops Mind and Constitution; workout shields stay for workouts only. Simplest, matches your rule. CC ~0 extra.
B) Separate study shields
Earn a study shield per 7 lesson days (max 2); it blocks one day's drop. Workout shields untouched. CC ~30 min + tests.
C) Share workout shields
A missed lesson can use a workout shield; fewer left for missed workouts, which changes workout outcomes.
State: approved
Actual answer: A) No shields for lessons (owner, AskUserQuestion D6, 2026-12-17)
Accepted scope: §8.4 amended: shields never block a lesson drop; every missed lesson day (after linking) drops Mind and Constitution, floors unchanged; workout shield logic untouched. Tests: missed lesson with shields > 0 still drops and leaves shields unchanged.
History: none

## Section 1: Architecture

**Design twice (Mind points module).** Shape 1: the Next.js server grades, then writes `attempts`, `concept_state`, `mind_ledger` in separate calls and checks the daily cap in TypeScript. Shape 2: the server grades and computes the FSRS update (ts-fsrs), then calls **one** security-definer SQL function `learn.record_result(...)` that writes the attempt, card state and ledger row in one transaction and enforces the daily cap inside it. **Pick: Shape 2.** It hides the cap, first-pass rule and atomicity behind one call; Shape 1 spreads them over the app and races. Red flags screened: split ownership (avoided: SQL owns ledger + cap, TS owns FSRS math), hand-synced list (Mind formula: one SQL function, finding 7), importable internals (`lib/ai` is server-only: import guard `server-only`).

Findings (most severe first):
1. [INFORMATIONAL] (confidence: 8/10) §8.1 "conflicts resolve by most recent `updated_at`, with the other copy kept as a backup row" vs §8.1 "No local progress is ever lost": two devices that both play offline → the older-saved one's quest clears vanish from the live state. → R4.
2. [INFORMATIONAL] (confidence: 7/10) §7.6 "Daily cap per learner": two tabs grading at once can both pass a check-then-insert cap. Necessary implementation of the approved cap: enforce inside `learn.record_result` (Shape 2). Accepted as required proof of approved behavior; no question.
3. [INFORMATIONAL] (confidence: 7/10) §7.4 Grader: an OpenAI timeout/outage has no defined outcome. Necessary implementation: the answer is saved as `pending_grade`, the learner sees "Grading is delayed, your answer is saved" with Retry; no points until graded; the lesson still counts as done once the end-of-lesson check is submitted (§8.4). No question.
4. [INFORMATIONAL] (confidence: 8/10) §7.1 custom schemas: PostgREST only serves schemas listed in the project's "Exposed schemas"; add `learn` and `awaken` (doesn't affect `public`). Every security-definer function sets `search_path` and checks `auth.uid()`. Necessary implementation.
5. [INFORMATIONAL] (confidence: 7/10) §9.2 flow 6 account deletion: if study-scheduler tables reference `auth.users` with `ON DELETE CASCADE`, deleting the shared auth user would delete study-scheduler data. Necessary implementation: delete `learn`/`awaken` rows; delete the auth user only when no `public` rows reference it (read-only check).

**What already exists (reuse):** Awaken's export/import envelope (`lib/game/store.ts` createStore, `useGame.tsx:175-185` importJSON) is the sync payload and the restore path for backups; no new format.

**Production failure per new integration:** OpenAI down → tutor shows "Tutor unavailable, try again" and grading queues (finding 3); Supabase down → Polymathers shows an outage page, Awaken keeps playing offline with last-known Mind; Turnstile down → email/username sign-up shows retry, Google sign-in still works but AI stays locked until verification succeeds; SMTP down → confirmation resend button.

```
Learner ─► Next.js route ─► grader (OpenAI) ─► ts-fsrs ─► learn.record_result()  [one txn: attempt, card, ledger, cap]
Awaken (static) ─► awaken.mind_status(from,to) ─► { mind, subjects[], fading[], today_done, lesson_days[] }
                └► missed days → Constitution drop (engine, client) + awaken.apply_missed_lessons() (Mind, server, idempotent)
```

### R4: Two devices played offline: which progress survives?
Finding: Section 1 #1, INFORMATIONAL, 8/10, design §8.1, reviewer: plan-eng-review
Plan baseline: §8.1 last-write-wins by `updated_at`, other copy kept as a backup row; "No local progress is ever lost" (approved 2026-12-16)
Runtime evidence: Awaken stores stat totals, not a history-rebuildable state (`engine.ts:303-330` increments `stats`/`statProgress`), so automatic merging means rebuilding stats from history
Comparison grid:
| Choice | Current | A | B | C |
|---|---|---|---|---|
| R4 conflict handling | newest wins silently, backup row | newest wins, player asked when both changed; other copy restorable | automatic merge of both histories, stats rebuilt | newest wins silently, backup row |
Question D7: see AskUserQuestion D7 (verbatim in chat)
Header: Sync conflicts
Options:
A) Ask when both changed (recommended)
If both devices changed since the last sync, Awaken shows both (level, last quest) and the player picks; the other is kept as a restorable backup. CC ~30 min + tests.
B) Merge automatically
Combine both quest histories and rebuild stats. Most complete, but a big engine change. CC ~2–3 h + risk.
C) Newest wins silently
As designed; a workout done offline on the other device can disappear from the live save (backup kept).
State: approved
Actual answer: A) Ask when both changed (owner, AskUserQuestion D7, 2026-12-17)
Accepted scope: §8.1 amended: each device remembers the server version it last synced; if both the device and the server changed since then, Awaken shows both saves (level, last quest date) and the player picks; the other is kept in `awaken.player_state` backups and restorable via the existing import path. Otherwise the newer save syncs silently. Tests: both-changed → prompt shown, nothing applied until chosen; only-one-changed → silent sync; restore backup round-trips.
History: 2026-12-17 superseded in scope by R7 (D10: sign-in for Mind only); cloud save and this conflict screen are deferred to a later version with it.

## Section 2: Code quality

Findings:
1. [INFORMATIONAL] (confidence: 8/10) lessons-as-files (scope record): the lesson file format is one decision used by the import script, the publish script and the app. Necessary implementation: one schema module (TypeScript type + runtime validator) imported by all three; publish fails on an invalid file.
2. [INFORMATIONAL] (confidence: 7/10) §8.3/§8.4 linking edge cases: unlink then relink must not charge the unlinked days. Necessary implementation: `learn.profiles.awaken_linked_since` (set on link, cleared on unlink); drops only for days ≥ that date, the link day free.
3. [INFORMATIONAL] (confidence: 7/10) Awaken offline: Mind shows the last-known value with a quiet "offline" mark; no drop is applied until `mind_status` answers (cursor `lessonsCheckedThrough`, finding 5 of Scope Challenge).
No shared-code extraction proposed: Polymathers and Awaken are separate deployments; their only shared contract is the `awaken.mind_status` RPC shape.

## Section 3: Tests

Framework: Vitest + Playwright (approved §7.1; Awaken already uses both: `vitest.config.ts`, `playwright.config.ts`).

```
CODE PATHS (proposed)                                   USER FLOWS
[+] learn.record_result()                                [+] Sign up
  ├── [GAP] first pass awards points; repeat doesn't       ├── [GAP] [→E2E] (browser) email → confirm → verified → lesson
  ├── [GAP] cap reached → 0 points, attempt kept           ├── [GAP] [→E2E] (browser) Google → Turnstile at first AI use
  ├── [GAP] concurrent calls never exceed cap              └── [GAP] username sign-in; unknown user = same error as bad password
  └── [GAP] client cannot call it / write ledger (RLS)  [+] Lesson
[+] lib/ai grader                                          ├── [GAP] [→E2E] (browser) read → ask tutor → submit check → done
  ├── [GAP] [→EVAL] score bands on fixed answers            ├── [GAP] grading delayed → saved + retry
  ├── [GAP] [→EVAL] injection answers stay low              └── [GAP] challenge a grade → regrade shown, both kept
  ├── [GAP] timeout → pending_grade, no points          [+] Review session
  └── [GAP] unverified account → refused, no AI call        └── [GAP] [→E2E] (browser) due item → graded → rescheduled
[+] lib/ai tutor                                        [+] Awaken link
  ├── [GAP] [→EVAL] cites only retrieved chunk ids          ├── [GAP] [→E2E] (browser) link → Awaken shows Mind
  └── [GAP] daily limit / global cap → friendly stop        ├── [GAP] missed day → Mind −1, Constitution −1, shields unchanged
[+] grade → FSRS rating mapping (pure)                     ├── [GAP] offline → last-known Mind, no drop until online
  └── [GAP] boundaries 0.4 / 0.7 / 0.9                      └── [GAP] two devices changed → R4 behavior
[+] Mind formula (SQL)                                  [+] Privacy
  ├── [GAP] weak-subject gain > strong-subject gain        ├── [GAP] export JSON contains all learn+awaken rows
  ├── [GAP] new subject never lowers Mind                  └── [GAP] delete keeps study-scheduler data intact
  └── [GAP] adjustments floor at 0
[+] Awaken v2→v3 migration (Will → Mind)
  ├── [GAP] refund = wil − 5×rankIdx(assessRank(profile).rank), never negative
  └── [GAP] existing engine/progress tests updated (tests/engine/points.test.ts, progress.test.ts, e2e/status.spec.ts reference wil)
[+] Missed-lesson scan (engine + RPC)
  ├── [GAP] days before awaken_linked_since ignored; link day free
  ├── [GAP] idempotent per day across reloads/devices
  └── [GAP] Constitution floor at rank baseline
COVERAGE: 0/31 paths tested (new code)  |  GAPS: 31 (7 E2E, 3 eval)
```
Regression (IRON RULE): Awaken's existing behavior at risk: workout streak, shields, penalty quests, stat thresholds for the five body stats, storage import/export. Contract carried forward from owner decision 12/13 ("workouts keep their existing rules unchanged"): all existing Awaken tests stay green except assertions on `wil`, which are updated to the Mind/refund behavior. No separate question needed (exact prior approval).
Test plan artifact: written to the gstack state root (see Completion summary).

## Section 4: Performance

Findings:
1. [INFORMATIONAL] (confidence: 7/10) §7.2 `source_chunks.embedding`: use an HNSW index and a small embedding size; 3 books × ~2,000 chunks × ~6 KB ≈ 36 MB [estimated], well inside the 500 MB free plan.
2. [INFORMATIONAL] (confidence: 7/10) dashboard and review queue read `concept_state` by (user_id, due): index it; ledger sums by (user_id, subject_id): index it.
3. [INFORMATIONAL] (confidence: 6/10) Medium confidence, verify: grading takes seconds; the UI must show progress and never block reading. Streaming for the tutor (§7.4) already planned.
No N+1 risks identified in the proposed flows; all per-request reads are single indexed queries or one RPC.

## Outside Voice (Claude subagent, native fallback; Codex not installed)

Reviewer verdict: FINDINGS (11). Full report shown in chat 2026-12-17. Probe: study-scheduler RLS policies are all owner-scoped (`user_id = auth.uid()` or joined through `exams`), so cross-user reads are not possible [measured: pg_policies 2026-12-17]; `public.take_ai_call(p_limit, p_bucket)` is a SECURITY DEFINER per-user AI limiter callable by any signed-in user [measured: Supabase security advisor]. Any public account can use study-scheduler's AI within its per-user limit.

Corrections applied without a question (they implement owner decisions already made):
- OV8 → §8.4 amended: the daily lesson quest gives **no Awaken XP**; learning feeds only Mind (owner decision 12: studying never stands in for workouts; anti-farming).
- OV4 → §7.6/§8.4 amended: no `mind_adjustments` table or `apply_missed_lessons()`; `awaken.mind_status` computes Mind's missed-lesson penalty from link intervals + lesson days, flooring at 0 day by day (no hidden debt).
- OV5 → §8.1 amended: Awaken's username sign-in calls Polymathers' sign-in route (CORS limited to Awaken's origin, same rate limit and error), which returns session tokens for `setSession`; no public email lookup.
- OV7 → link history `learn.awaken_links(user_id, from, to)`; unlinked days don't count (unlinking pauses the rule); drops are as honest as Awaken's self-reported workouts.
- OV9 → lessons, exercises, concepts and chunks keyed by stable slugs; publish upserts and never deletes rows that have learner data.
- OV10 → build step 1 starts by naming and license-checking the launch books and sizing exercises/rubrics.
- OV11 → Will→Mind file list adds `components/icons/index.tsx`, `StatusScreen.tsx`, `ClearScreen.tsx`, `app/kit/page.tsx`; R1's verification applies to every account without `verified_human`; one day boundary: `learn.profiles.timezone` for both apps.

### R5: What counts as the day's lesson?
Finding: OV1, CRITICAL, 8/10, design §6 (8–12 lessons per pathway) + §8.4, reviewer: outside voice
Plan baseline: decision 12 "one lesson a day"; §8.4 done = end-of-lesson check submitted
Runtime evidence: launch content 16–36 lessons [estimated from §6]
Options: A) A lesson or a review session (recommended) · B) New lessons only; drops pause when none are unlocked · C) New lessons only, strict
State: approved
Actual answer: A) Lesson or review (owner, AskUserQuestion D8, 2026-12-17)
Accepted scope: a day counts as done when the learner finishes a lesson (end-of-lesson check submitted) OR completes a review session (all due reviews, or at least 5 review items when fewer are due). Tests: review-only day counts; lessons exhausted + reviews done → no drop; nothing done → drop.
History: none

### R6: How big is a missed-day drop?
Finding: OV3, HIGH, 9/10, §8.4 vs engine.ts:256 (con threshold 7) and :320 (+1 unit per streak day), reviewer: outside voice
Plan baseline: decision 13 "lowers Mind and Constitution"; §8.4 "small fixed amount" per day (builder's call)
Options: A) Lose one day of progress (recommended) · B) −1 stat point per missed day · C) One capped drop per absence
State: approved
Actual answer: A) One day of progress (owner, AskUserQuestion D9, 2026-12-17)
Accepted scope: each missed day removes one Constitution progress unit (of 7; when units are 0, −1 stat and units reset to 6, never below the rank baseline) and Mind loses one day of typical gain (constant set by builder, floored at 0 daily). Tests: unit removal, borrow from stat at 0 units, baseline floor, multi-day gap applies per day.
History: none

### R7: Awaken accounts in v1: sign-in for Mind only, or full cloud save?
Finding: OV6, HIGH, 7/10, §8.1 vs useGame.tsx:73-95 (synchronous load/save), reviewer: outside voice
Plan baseline: decision 4 "Awaken gains accounts"; §8.1 sync + R4 (approved D7)
Options: A) Sign-in for Mind only; cloud save later (recommended; R4 deferred with it) · B) Full cloud save + sync now (R4 as approved)
State: approved
Actual answer: A) Sign-in for Mind (owner, AskUserQuestion D10, 2026-12-17)
Accepted scope: §8.1 amended: Awaken v1 adds optional sign-in (Google, email, username via Polymathers route) only to read `awaken.mind_status` and show Mind, the inner wheel and the daily lesson quest; workout progress stays device-only; no `awaken.player_state`, no upload, no sync. Cloud save + R4 move to a later version (NOT in scope). Tests: signed-out Awaken unchanged; signed-in reads Mind; sign-out hides Mind.
History: none

### R8: Public accounts can use study-scheduler's AI
Finding: OV2, HIGH, 8/10, shared auth (design §3) + public.take_ai_call, reviewer: outside voice + probe
Plan baseline: decision 2 (host in study-scheduler), decision 10 (open sign-up)
Options: A) Small allowlist in study-scheduler (recommended) · B) Accept: per-user limit bounds it · C) Own Supabase project for Polymathers + Awaken
State: approved
Actual answer: A) Allowlist study-scheduler (owner, AskUserQuestion D11, 2026-12-17)
Accepted scope: study-scheduler gets an allowed-accounts check (owner only) on its AI routes and app access; owner provides its code location; implemented as a separate small change in that repo. Until it ships, Polymathers public sign-up stays closed. Tests: a non-allowlisted account is refused by study-scheduler AI routes.
History: 2026-12-19 owner decision: sign-up open, no invite list; protection is Turnstile + per-user limits + global cap.

**TODOs (owner answers 2026-12-17):** Awaken cloud save + sync → A) added to TODOS.md; OpenStax AI-use permission → A) added to TODOS.md.

Approval readiness: PASS — R1 (D4), R2 (D5), R3 (D6), R4 (D7, then deferred by R7/D10), R5 (D8), R6 (D9), R7 (D10), R8 (D11); structure (D3); TODOs (TODO 1, TODO 2). Corrections applied cite their owner decisions (5, 12, 13) or are necessary implementation of approved behavior.

## NOT in scope
- Awaken cloud save and sync (R4 design kept): deferred by D10; in TODOS.md.
- OpenStax books with AI features: need written permission; in TODOS.md.
- Everything listed as Deferred in §6 (knowledge-graph visualization, uploads, learning plans, search, notifications, AI/user pathways, diagnostics, dashboard customization, social).
- An admin web view for lessons: replaced by lessons-as-files (D3).

## What already exists
Awaken's versioned storage + `migrate` hook (Will→Mind as v2→v3), export/import envelope (backup format), Vitest + Playwright setup; Supabase pgvector, Google OAuth, custom SMTP; Cloudflare Turnstile; `ts-fsrs`; study-scheduler's per-user AI limiter (untouched). Nothing is rebuilt that already exists.

## Failure modes
| New path | Realistic failure | Handling | Test | User sees |
|---|---|---|---|---|
| Grading | OpenAI timeout | answer saved `pending_grade`, retry | planned | clear message |
| Tutor | daily/global cap hit | friendly stop until tomorrow | planned | clear message |
| Sign-up | Turnstile or SMTP down | retry / resend; AI locked until verified | planned | clear message |
| `learn.record_result` | two tabs race the cap | cap enforced in one transaction | planned | correct totals |
| `awaken.mind_status` | offline / RPC error | last-known Mind, no drop until it answers | planned | "offline" mark |
| Missed-lesson scan | double count on reload | per-day computation, cursor | planned | correct drop once |
| Publish script | re-publish changes slugs | stable slugs, upsert, never delete learner-linked rows | planned | progress kept |
| Account delete | cascade into study-scheduler | delete auth user only if no `public` rows reference it | planned | study-scheduler data intact |
Critical gaps (no test AND no handling AND silent): 0.

## Worktree parallelization strategy
| Step | Modules touched | Depends on |
|------|----------------|------------|
| Study-scheduler allowlist | study-scheduler repo (auth/AI routes) | — |
| Awaken Will→Mind migration | awaken lib/engine, lib/game, components | — |
| Polymathers foundation (schema, RLS, auth, Turnstile, SMTP) | polymathers supabase/, app/(auth), lib/ | — |
| Content (books, import, lessons-as-files, publish) | polymathers content/, scripts/ | foundation |
| Learning loop (lesson screen, grader, FSRS, tutor, dashboard) | polymathers app/, lib/ai, lib/review | foundation, content |
| Mind status RPC + points ledger | polymathers supabase/ | foundation |
| Awaken sign-in + Mind spoke + lesson quest + drops | awaken lib/, components/ | Will→Mind, Mind status RPC |
Lane A: foundation → content → learning loop (polymathers). Lane B: Will→Mind (awaken), independent. Lane C: study-scheduler allowlist, independent; must ship before public sign-up opens. Then: Mind status RPC (A) → Awaken sign-in + Mind UI (B).
Execution order: launch A + B + C (max two subagents at once, per owner preference: run A and B, then C). Merge. Then Mind RPC, then Awaken Mind UI.
Conflict flags: none across lanes (separate repos); Awaken lane B and the later Awaken Mind UI touch the same modules, so run them sequentially.

## Implementation Tasks
Synthesized from this review's findings. Each task derives from a specific finding above. Effort: human team vs CC+gstack (features ~30x, tests ~50x, architecture ~5x).

- [ ] **T1 (P1, human: ~3h / CC: ~15min)** — study-scheduler — Owner-only allowlist on AI routes and app access
  - Surfaced by: Outside Voice — R8 (D11)
  - Files: study-scheduler repo (location from owner)
  - Verify: non-allowlisted account refused; owner unaffected
- [ ] **T2 (P1, human: ~1d / CC: ~30min)** — Polymathers auth — Turnstile verified server-side; `verified_human` gate on all AI; username route (also CORS for Awaken)
  - Surfaced by: Scope Challenge — R1 (D4); Outside Voice OV5, OV11
  - Files: app/(auth)/*, lib/auth/*, supabase migrations
  - Verify: unit + E2E per test plan (unverified → no AI call; identical errors)
- [ ] **T3 (P1, human: ~2h / CC: ~10min + owner setup)** — Supabase — custom SMTP + raised auth email rate limit; app-neutral templates
  - Surfaced by: Scope Challenge — R2 (D5)
  - Files: Supabase dashboard settings
  - Verify: confirmation/reset email reaches a non-team address
- [ ] **T4 (P1, human: ~1d / CC: ~30min)** — Polymathers DB — `learn.record_result` (attempt + card + ledger + cap in one transaction); one SQL Mind function; exposed schemas; `search_path` on definer functions
  - Surfaced by: Section 1 — design twice, findings 2 and 4; Scope Challenge finding 7
  - Files: supabase/migrations/*
  - Verify: concurrency test never exceeds cap; RLS tests
- [ ] **T5 (P1, human: ~1d / CC: ~30min)** — Polymathers DB — `awaken.mind_status(from,to)` with lesson-or-review days (R5), link intervals, per-day floored Mind penalty and Constitution unit drops data (R6, OV4, OV7)
  - Surfaced by: Outside Voice — R5 (D8), R6 (D9), OV4, OV7
  - Files: supabase/migrations/*
  - Verify: table-driven tests for day counting, link intervals, floors
- [ ] **T6 (P1, human: ~1d / CC: ~30min)** — Awaken — Will→Mind migration v2→v3 (refund = wil − 5×rankIdx(assessRank(profile).rank)), all `wil` references incl. icons, StatusScreen, ClearScreen, kit page
  - Surfaced by: Scope Challenge finding 4; Outside Voice OV11
  - Files: lib/engine/*, lib/game/store.ts, components/icons/index.tsx, components/screens/status/StatusScreen.tsx, components/screens/quest/ClearScreen.tsx, app/kit/page.tsx, tests
  - Verify: `npm test` + e2e green; migration tests
- [ ] **T7 (P1, human: ~2d / CC: ~1h)** — Awaken — optional sign-in (no sync), Mind spoke + inner wheel, daily lesson quest with no XP, missed-day drops (Constitution −1 unit/day, no shields), offline last-known Mind
  - Surfaced by: R3 (D6), R6 (D9), R7 (D10), OV8; Section 2 findings 2–3
  - Files: awaken lib/, components/
  - Verify: workout regression suite unchanged; new drop tests
- [ ] **T8 (P1, human: ~2d / CC: ~1h)** — Polymathers content — name + license-check launch books; lessons-as-files schema module; import + publish scripts with stable slugs (upsert, never delete learner-linked rows)
  - Surfaced by: D3; Section 2 finding 1; Outside Voice OV9, OV10
  - Files: content/*, scripts/import, scripts/publish, lib/content/schema
  - Verify: publish rejects invalid file; re-publish keeps progress rows
- [ ] **T9 (P2, human: ~4h / CC: ~15min)** — Polymathers grader — `pending_grade` on timeout; challenge/regrade; injection eval set
  - Surfaced by: Section 1 finding 3; test plan [→EVAL]
  - Files: lib/ai/grader*, evals/*
  - Verify: eval score bands; timeout test
- [ ] **T10 (P2, human: ~2h / CC: ~10min)** — Polymathers privacy — account delete that never cascades into study-scheduler
  - Surfaced by: Section 1 finding 5
  - Files: app/settings/*, supabase/migrations/*
  - Verify: delete test with a referencing `public` row
- [ ] **T11 (P2, human: ~1h / CC: ~5min)** — Polymathers DB — HNSW index on embeddings; indexes on concept_state(user_id, due), mind_ledger(user_id, subject_id)
  - Surfaced by: Section 4 findings 1–2
  - Files: supabase/migrations/*
  - Verify: EXPLAIN uses the indexes

## Unresolved decisions
None in this review.

## Completion summary
- Step 0: Scope Challenge — scope accepted as-is (smaller arrangement, D3)
- Reality rows: 7/7 applicable rows emitted, 1 unverified premise
- Architecture Review: 5 issues found
- Code Quality Review: 3 issues found
- Test Review: diagram produced, 31 gaps identified (all new code)
- Performance Review: 3 issues found
- NOT in scope: written
- What already exists: written
- TODOS.md updates: 2 items proposed to user (2 added)
- Failure modes: 0 critical gaps flagged
- Unresolved decisions: 0 in this review
- Outside voice: Claude subagent (native fallback; Codex not installed), completed, 11 findings → 4 owner decisions + 7 corrections
- Parallelization: 3 lanes, 2 parallel / 1 sequential
- Lake Score: N/A (choices differed in kind; no completeness scoring)

# Design review (gstack /plan-design-review, 2026-12-17)

Target (fixed): this design doc's UI/UX (§6, §8, §9) plus the engineering amendments above. Awaken changes are checked against `awaken/DESIGN.md` (Webtoon Chapter); Polymathers has no DESIGN.md yet. Mockups: the gstack designer had no image API key, so the review ran text-only; owner-approved mockups remain required at build step 2 (§9.1). Second opinion: one independent Claude reviewer (Codex not installed: outside coverage unavailable).

## Design Pass 1: Information architecture (3/10 → 8/10)

**Issue 1 (approved 1A): dashboard order of attention.** Replaces §6's flat dashboard list.
```
┌ sidebar ──────┐┌ main ─────────────────────────────────────────────┐
│ Polymathers   ││ 1 TODAY  greeting + ONE primary button, picked by rule:│
│ Today         ││     reviews due → "Review 7 (~10 min)"               │
│ Pathways      ││     else        → "Continue: Lesson 4 · Cognitive biases"│
│ Review        ││   linked learners only: "Counts for Awaken today: not yet / done"│
│ Tutor         ││ 2 PATHWAYS  one row each: title · "4 of 10 lessons" │
│ Library       ││ 3 MASTERY   short list per subject · 7-day week row │
│ Profile       │└────────────────────────────────────────────────────┘
│ Settings      │   The other action (lesson vs review) stays one tap away (Review in nav).
```
Flow: Landing → Sign up / Sign in → optional onboarding → pick a pathway → first lesson → Today.

**Issue 2 (approved 2A): Awaken Mind placement.** The Stats tab gains a second panel, **Mind**, beside the Stats panel on desktop (the Inventory-beside-Titles pattern) and below it on phone. Tapping the Mind spoke in the 6-stat wheel moves focus to the Mind panel's heading. No 7th tab, no panel inside a panel.
```
Status ▸ [Overview] [Stats] [...]
         ┌ Stats ───────────┐ ┌ Mind ─────────────────┐
         │ 6-stat wheel     │ │ subject wheel / list  │
         │ (Mind spoke) ────┼▶│ per-subject levels    │
         └──────────────────┘ └───────────────────────┘
```

**Issue 3 (approved 3A): landing page.** One page, Persuade checks settled:
1. One primary action, "Start learning free", repeated at the close. While sign-up is closed (R8) it reads "Sign-ups open soon", and a "Sign in" link stays for invited accounts. No waitlist form.
2. Named objections, each answered where it arises: "Is it really free?" → free forever, no ads, no card (decision 10). "Does the AI make things up?" → lessons are real textbook text and the tutor cites the page (decisions 11, §7.4). "What can I learn?" → the launch subjects.
3. Proof beside each claim: the actual launch book titles with their licenses (from `sources`). No invented metrics or testimonials.
4. Risk reversal: free forever, no card (real).
5. Indexed, with a real title and description.
Motion: one MotionSites moment on the first viewport, respecting reduced motion.
Remaining gap (→8): the exact landing copy is written at build step 2.

## Design Pass 2: Interaction states (2/10 → 8/10)

**Issue 4 (approved 4A): state table.** Users see:
```
FEATURE          | LOADING            | EMPTY                                  | ERROR                          | SUCCESS                         | PARTIAL / SPECIAL
Today            | block skeleton     | no pathway → pathway picker inline;    | "Couldn't load · Retry",       | one button by rule (Issue 1)    | —
                 |                    | all done → "All caught up · next       | last data kept                 |                                 |
                 |                    | review Thu"                            |                                |                                 |
Lesson reading   | text first,        | —                                      | "This lesson didn't load ·     | —                               | missing figure → its alt text
                 | tutor panel after  |                                        | Retry"                         |                                 |
Answer box       | "Submitting…"      | Submit disabled, with reason           | answer kept, "Not sent ·       | per-criterion grade + feedback  | pending_grade: "Saved · grading
                 |                    |                                        | Retry"                         |                                 | delayed · Retry"; challenged:
                 |                    |                                        |                                |                                 | both grades shown, official one
                 |                    |                                        |                                |                                 | labelled (Issue 15)
Tutor panel      | streams with Stop; | 3 suggested questions for this section | "Tutor didn't answer · Retry"  | answer, then server-rendered    | ≤3 calls left: count shown;
                 | aria-busy, one     |                                        |                                | citation chips; "Tutor          | 0 left: "Back at midnight (your
                 | announcement when  |                                        |                                | explanation (AI)" label on      | time)" + what still works;
                 | done               |                                        |                                | unbacked text                   | global cap: one site-wide banner;
                 |                    |                                        |                                |                                 | unverified: human check at
                 |                    |                                        |                                |                                 | sign-up/onboarding, never
                 |                    |                                        |                                |                                 | mid-lesson
Review session   | —                  | "All caught up · next review Thu" +    | grading fails → item saved     | summary: retained · fading ·    | —
                 |                    | optional "Review ahead"                | pending, session continues     | next due (+ "Counts for today"  |
                 |                    |                                        |                                | when linked)                    |
Pathways/Library | row skeletons      | —                                      | Retry                          | —                               | —
Learning Profile | row skeletons      | "Fills in as you answer exercises"     | Retry                          | —                               | —
Sign in / up     | button busy        | —                                      | same error for unknown user    | confirm-email screen            | unconfirmed → resend (60 s
                 |                    |                                        | and wrong password             |                                 | cooldown); "username taken"
                 |                    |                                        |                                |                                 | inline
Awaken Mind      | last-known Mind +  | signed out: Mind spoke dashed Fresh    | offline / RPC error: last-     | live numbers                    | session expired: ghost "Sign in
                 | mono "SYNCING"     | grey + lock, caption "Sign in to show  | known Mind + mono "OFFLINE";   |                                 | again"; refresh on
                 |                    | Mind"; not linked: how to link         | no drops applied until it      |                                 | visibilitychange
                 |                    |                                        | answers                        |                                 |
```
When AI is down, everything except AI keeps working. Learners never lose their reading or their answers.

Implementation note (necessary for approved R7, not a new decision): Awaken's "Everything is stored on this device only" (`components/screens/status/StatusScreen.tsx:264`) and the privacy page change to say that workouts stay on the device, and that signing in only shows Mind from Polymathers.

## Design Pass 3: Journey and emotional arc (4/10 → 9/10)

```
STEP | USER DOES                              | USER FEELS                 | PLAN SPECIFIES
1    | Lands, reads the three answers         | curious, wary              | Issue 3
2    | Signs up, confirms email               | mild friction              | Issue 4 (confirm screen, resend)
3    | Skips/finishes onboarding, picks path  | hopeful                    | Issue 4 (picker inline)
4    | Reads first lesson, asks the tutor     | engaged                    | Issues 4, 12
5    | Submits first answer, waits            | anxious                    | Issue 4 (Submitting… / pending)
6    | Sees "Psychology +6"                   | rewarded                   | Issue 18 (what the unit means)
7    | Day 2, nothing due                     | "now what?"                | Issue 1 (rule → next lesson)
8    | Links Awaken                           | excited: the whole person  | Issue 6 (consent)
9    | AI down / spend cap on a study day     | must not feel blamed       | Issue 5
10   | Misses a day                           | stung, informed            | Issue 6 (honest caption)
```
Time horizons: 5 s calm and clear (one button); 5 min first grade + first points; 5 years the inner wheel is a record of becoming a polymath.

**Issue 5 (approved 5A): submitting counts.** R5 amended: a day counts when the learner *submits* the lesson's end-of-lesson check or a review session's items, even if grading is pending, AI is paused by the spend cap or limit, or the account isn't verified yet. These submissions are always accepted and saved as `pending_grade`. Awaken's quest row then shows "Done · grading later". Platform failures never cost a learner their day. Tests: AI off + submit → day counts; pending → graded later doesn't double count.

**Issue 6 (approved 6A): consent and honest drop caption.**
- In Polymathers Settings, turning on "Show my learning in Awaken" opens a confirmation: "From tomorrow, each day without a lesson or review lowers Constitution and Mind progress." [Turn on] [Cancel]. Turning it off needs no confirmation.
- In Awaken, missed days show as one amber System caption inside the study quest row, covering any gap: "2 days without study · Constitution progress −2 · Mind −2 days of progress", plus a ghost "Study now" link (opens Polymathers). It replaces §8.4's "Mind −1 · Constitution −1" wording, matches R6's units, and causes no reflow.

**Issue 7 (approved 7A): no streak number in Polymathers.** The dashboard shows "5 of 7 days this week" beside the 7-day week row. §6's "streak" is removed from the dashboard. Polymathers has no streak counter. Awaken keeps its own workout streak unchanged.
Remaining gap (→9): first-week emotional tuning is checked in QA, not on paper.

## Design Pass 4: AI slop risk (3/10 → 8/10)

Mode per surface: landing = Persuade; Today, Review, Settings, Learning Profile = Operate (app UI); lesson reading, Library = Read. Hard rejections at risk: #7 app UI made of stacked cards ("modular cards"); #1 card grid as the first impression. Calibration: §9.1's "paper-like surfaces + refined serif" is the category-default look ("it's about books, so cream and a serif").

**Issue 8 (approved 8A): explore three directions.** §9.1's goals stay: calm, academic, professional, good for long reading, light and dark. The look is not locked. At build step 2, impeccable presents 3 distinct directions, at least 2 of them outside cream-and-serif. Light or dark leads based on the use scene: evening and late-night study on a laptop or phone. Screens are built from layout and type. A card is allowed only when the card itself is the interactive object (for example, a pathway you pick). "Modular cards" is struck from §9.1. The owner picks from the mockups.
Remaining gap (→8): the chosen direction, at step 2.

## Design Pass 5: Design system alignment (3/10 → 8/10)

**Issue 9 (approved 9A): Polymathers DESIGN.md before screens.** After the direction pick, impeccable writes `polymathers/DESIGN.md` (open DESIGN.md format, tokens in YAML front matter) before any screen is built. Required contents:
- Named fonts, with no system-ui default as the display or body voice.
- A fixed type scale: reading text ≥16px (lesson body ~18–19px), measure 65–75ch.
- Light and dark colour tokens as CSS variables, with body contrast ≥4.5:1.
- One accent colour.
- At most 8 subject colours, each ≥3:1 against the surface and always paired with the subject name.
- One spacing scale and one radius.
- Themed browser surfaces: selection, caret, focus ring, scrollbars, underline offset, tabular numerals.
- Motion rules: one authored moment per surface, ease-out, reduced motion respected.
- Bans: card mosaics, gradient heroes, emoji icons, coloured left-border callouts, glow.

**Issue 10 (approved 10A): Awaken inner subject wheel.** Every Mind value uses `awaken/DESIGN.md` tokens:
- Subject levels and Mind use the same 0–30 integer scale and E–S rank rings as body stats (5 per ring, sqrt radius, as in `StatsWheel`). "Philosophy C" means what "Strength C" means.
- `StatsWheel` is generalized to N axes (360/N). The Mind panel draws a radar only when 5 or more subjects have published lessons. Below that it shows ranked rows: subject name in `{typography.title}`, level in `{typography.data}`, rank letter, and an `xp`-style bar. At 9 or more subjects, axis labels shrink to 3-letter abbreviations, with full names in the table.
- Only subjects with published lessons appear.
- Fading is shown as a hollow `{colors.warn}` dot plus the word "Fading", never colour alone.
- Values use `{colors.cyan}`. There are no subject colours in Awaken (Signal Rule).
- The Mind row in the stats table has no "+" spend button.
- The detail slot says where Mind comes from: "Grows from what you prove you remember in Polymathers." This explains why Mind starts at 0 while body stats start at 5×rank.

**Issue 11 (approved 11A): study quest row on Awaken home.**
- It is one more row in the existing quest list: "Study · 1 lesson or 1 review", with a ghost "Open Polymathers" link. BEGIN remains the screen's one cyan plate (One Plate Rule).
- Done: the row restyles in place, like a cleared quest. No burst, no XP (engineering correction).
- States: "Done · grading later" (Issue 5); missed-days amber System caption with a "Study now" ghost link (Issue 6).
- The row is shown only to signed-in, linked players. Fitness-only players never see it.
Remaining gap (→8): exact token values for Polymathers come with its DESIGN.md.

## Design Pass 6: Responsive and accessibility (3/10 → 9/10)

**Issue 12 (approved 12A): lesson screen by width.** Replaces §9.3's single "bottom sheet" line.
```
≥1280px    [sections 240][reading ≤72ch][tutor 380, collapsible]
1024–1279  [≡ sections drawer][reading][tutor]
768–1023   [reading]  + tutor as side sheet
<768       top bar "Section 3 of 10" (opens list) · reading · tutor bottom sheet
           (peek / half / full; drops to peek while the answer box has focus, never covers it)
```
"Ask about this" works through an **Ask** button on each section, plus an "Ask about selection" bar that appears while text is selected. There is no custom popover fighting the phone's native selection menu.

**Issue 13 (approved 13A): phone navigation.** Below 768px, a bottom tab bar with Today · Pathways · Review · Tutor · You. "You" holds Learning profile, Library and Settings. Tabs are ≥44px. The bar is hidden inside a lesson, which has its own top bar. Desktop keeps the sidebar (Issue 1).

**Issue 14 (approved 14A): accessibility baseline (WCAG 2.2 AA), all tested.**
- Landmarks: nav, main, and an aside for the tutor, plus a "Skip to lesson" link.
- Keyboard: everything is operable. Focus is always visible (themed ring) and returns to its origin when a sheet or drawer closes. Targets are ≥44px.
- Maths: KaTeX `htmlAndMathml` output. Display maths sits in a scrollable region (`tabindex=0`, `aria-label`).
- Text size: 4 steps, 100 / 115 / 130 / 150%, scaling maths too. Theme: System / Light / Dark.
- Figures: alt text is required. The lesson-file validator / publish script rejects a figure without it.
- Live regions: a grade result and a finished tutor answer are each announced once.
- Colour is never the only signal: mastery uses named levels (Issue 18), and fading uses a word.
- Awaken's Mind additions follow Awaken's rules: 44px targets, ARIA tabs, reduced motion.
Remaining gap (→9): tablet landscape details are verified in QA.

## Design Pass 7: Unresolved design decisions (4 resolved, 0 deferred)

**Issue 15 (approved 15A): the regrade is official.** After a challenge, the stronger model's regrade counts for points and mastery. Both grades stay visible, and the official one is labelled "Official". Points adjust either way through an append-only correction entry in `mind_ledger` (reason = `regrade`). A challenge can lower a score. One challenge per attempt.

**Issue 16 (approved 16A): Learning Profile "Dispute".**
- "I know this better" starts a 3-question check for that concept. Only passing it raises mastery.
- "I know this less" lowers mastery immediately and schedules the concept for review now. No AI is involved, and it cannot be farmed.
- "Reset concept" stays, behind a confirmation.
- Rows are grouped by subject → pathway → concept, with a "Fading only" filter.

**Issue 17 (approved 17A): review top-up.** When fewer than 5 items are due (R5's minimum), the session tops up with the concepts due soonest (FSRS early review). Interval-scaled points keep early reviews worth little, so the minimum cannot be farmed. A learner can always finish their day.

**Issue 18 (approved 18A): progress vocabulary.** Each measure has one fixed look:
- Mastery: 4 named levels, **New · Learning · Solid · Mastered** (cut-offs are the builder's).
- Completion: "4 of 10 lessons".
- Retention: a "Fading" word tag.
The first time a learner sees points (for example "Psychology +6"), one line explains them: "Points toward your Psychology level. More when you still remember it in a review."

## Design review: NOT in scope
- **Generated mockups in this review:** no image API key was available to the gstack designer. Owner-approved mockups remain required at build step 2 (§9.1, Issue 8).
- **Final visual direction and token values:** chosen at build step 2 (Issues 8, 9).
- **Knowledge-graph visualization, dashboard customization, notifications:** deferred per §6.
- **Waitlist email capture on the landing page:** not wanted (Issue 3); it would need storage and privacy text.
- **Awaken quest-log marks for study days:** not proposed. The study row lives only on the home quest list (Issue 11).

## Design review: what already exists (reuse)
- `awaken/DESIGN.md`: Panel (default / `ok` / `warn` / `violet` variants), System Caption, One Plate Rule, Signal Rule, Tabs, quest rows, ghost buttons, `xp` progress bar, 44px targets, the reduced-motion reveal.
- `awaken/components/ui/StatsWheel.tsx`: rank rings and sqrt radius. Generalize it to N axes (Issue 10); don't fork it.
- `awaken/components/screens/status/StatusScreen.tsx`: the Stats tab, whose two-panel `.tabpanel` hosts the Mind panel (Issue 2); its `:264` copy changes for R7.
- Polymathers: nothing yet. Its DESIGN.md is written first (Issue 9).

## Design review: TODOS.md
No new TODOs. Every approved fix is in-scope work, listed below. The image-key setup (`~/.claude/skills/gstack/design/dist/design setup`) is a one-time owner action, not project debt.

## Design review: Implementation Tasks
Derived from the issues above. Effort is shown as human team / CC+gstack (features ~30×, design ~5×, tests ~50×).

- [ ] **D1 (P1, human: ~2d / CC: ~4h)**: Polymathers design: 3 directions, owner pick, then DESIGN.md before screens
  - Surfaced by: Pass 4 Issue 8, Pass 5 Issue 9
  - Files: polymathers/DESIGN.md, mockups under ~/.gstack/projects/polymathers/designs/
  - Verify: owner approves mockups; DESIGN.md has every required item from Issue 9
- [ ] **D2 (P1, human: ~1d / CC: ~30min)**: Today dashboard: rule-picked button, pathways rows, mastery list, "N of 7 days this week"
  - Surfaced by: Pass 1 Issue 1, Pass 3 Issue 7, Pass 7 Issue 18
  - Files: app/(app)/today/*
  - Verify: unit test for the button rule (due > 0 → Review, else Continue); E2E empty states
- [ ] **D3 (P1, human: ~1d / CC: ~30min)**: Landing page: one honest page, with the sign-ups-closed state
  - Surfaced by: Pass 1 Issue 3
  - Files: app/(marketing)/page.tsx
  - Verify: the sign-up-closed flag swaps the button; book list rendered from `sources`
- [ ] **D4 (P1, human: ~3d / CC: ~1.5h)**: Implement the state table on every screen (AI limits, spend-cap banner, pending grade, tutor streaming, Awaken offline)
  - Surfaced by: Pass 2 Issue 4
  - Files: app/**, lib/ai/*, awaken components
  - Verify: Playwright per state (mock AI off / limit 0 / RPC error)
- [ ] **D5 (P1, human: ~4h / CC: ~15min)**: The day counts on submission; submissions are always accepted while AI is off or the account is unverified
  - Surfaced by: Pass 3 Issue 5 (amends R5)
  - Files: supabase/migrations (mind_status / day counting), app lesson + review submit
  - Verify: AI off + submit → day counts; pending → graded counts once
- [ ] **D6 (P1, human: ~4h / CC: ~15min)**: Link-consent dialog; Awaken missed-days amber caption in R6 units
  - Surfaced by: Pass 3 Issue 6
  - Files: app/settings/*, awaken quest components
  - Verify: the toggle needs confirmation to turn on; a multi-day gap gives one caption with the correct counts
- [ ] **D7 (P1, human: ~1d / CC: ~45min)**: Awaken Mind panel: N-axis StatsWheel, rows below 5 subjects, Fading tag, no "+" on Mind
  - Surfaced by: Pass 1 Issue 2, Pass 5 Issue 10
  - Files: awaken/components/ui/StatsWheel.tsx, components/screens/status/*
  - Verify: wheel tests at 3, 5, 9 subjects; existing status e2e stays green
- [ ] **D8 (P1, human: ~4h / CC: ~15min)**: Awaken study quest row (ghost, linked only, restyles when done) + StatusScreen.tsx:264 copy
  - Surfaced by: Pass 5 Issue 11; Pass 2 note
  - Files: awaken quest/home components, StatusScreen.tsx, privacy page
  - Verify: hidden when signed out or not linked; no XP and no burst when done
- [ ] **D9 (P1, human: ~2d / CC: ~1h)**: Lesson screen breakpoints, phone bottom sheet that never covers the answer, Ask buttons
  - Surfaced by: Pass 6 Issue 12
  - Files: app/(app)/lesson/*
  - Verify: Playwright at 1440/1100/900/390 widths; answer box visible with the sheet open
- [ ] **D10 (P1, human: ~3h / CC: ~10min)**: Phone bottom tabs (Today · Pathways · Review · Tutor · You), hidden in lessons
  - Surfaced by: Pass 6 Issue 13
  - Files: app/(app)/layout.tsx, components/nav/*
  - Verify: E2E at 390px
- [ ] **D11 (P1, human: ~2d / CC: ~1h)**: Accessibility baseline (landmarks, focus return, KaTeX MathML, text size steps, alt-text validator, live regions)
  - Surfaced by: Pass 6 Issue 14
  - Files: app/**, scripts/publish (alt-text check), tests/a11y/*
  - Verify: axe checks in Playwright; publish rejects a figure without alt text
- [ ] **D12 (P2, human: ~3h / CC: ~15min)**: The regrade is official; correction ledger entry
  - Surfaced by: Pass 7 Issue 15
  - Files: lib/ai/grader*, supabase/migrations (record_result)
  - Verify: a lower regrade reduces points through a correction row; one challenge per attempt
- [ ] **D13 (P2, human: ~1d / CC: ~30min)**: Learning Profile: 3-question check to raise, instant mark-down, reset confirmation, grouping + Fading filter
  - Surfaced by: Pass 7 Issue 16
  - Files: app/(app)/profile/*
  - Verify: raising only after a passed check; mark-down schedules a review
- [ ] **D14 (P2, human: ~2h / CC: ~10min)**: Review top-up with the soonest-due concepts
  - Surfaced by: Pass 7 Issue 17
  - Files: lib/review/*
  - Verify: 2 due → session of 5; 0 due → 5 pulled forward

## Design Review Completion Summary
```
  +====================================================================+
  |         DESIGN PLAN REVIEW — COMPLETION SUMMARY                    |
  +====================================================================+
  | System Audit         | Awaken DESIGN.md present; Polymathers none; |
  |                      | UI scope ~11 Polymathers screens + Awaken   |
  | Step 0               | 4/10; focus: all 7 passes + mockups         |
  | Pass 1  (Info Arch)  | 3/10 → 8/10 after fixes                     |
  | Pass 2  (States)     | 2/10 → 8/10 after fixes                     |
  | Pass 3  (Journey)    | 4/10 → 9/10 after fixes                     |
  | Pass 4  (AI Slop)    | 3/10 → 8/10 after fixes                     |
  | Pass 5  (Design Sys) | 3/10 → 8/10 after fixes                     |
  | Pass 6  (Responsive) | 3/10 → 9/10 after fixes                     |
  | Pass 7  (Decisions)  | 4 resolved, 0 deferred                      |
  +--------------------------------------------------------------------+
  | NOT in scope         | written (5 items)                           |
  | What already exists  | written                                     |
  | TODOS.md updates     | 0 items proposed                            |
  | Approved Mockups     | 0 generated (no image API key), 0 approved  |
  | Decisions made       | 18 added to plan                            |
  | Decisions deferred   | 0                                           |
  | Overall design score | 2/10 → 8/10                                 |
  +====================================================================+
```
Plan is design-complete. Run /design-review after implementation for visual QA.

### Unresolved Decisions
None.

## Domain model (Matt Pocock domain-modeling, 2026-12-17)

Vocabulary: `polymathers/GLOSSARY.md` (the canonical terms; code and copy use them). Decisions recorded as ADRs in `polymathers/docs/adr/`: 0001 shared Supabase project, 0002 lessons are files, 0003 Mind drops are derived, 0004 Awaken reads Mind only.

Owner answers (2026-12-17):
- **Grade corrections can lower subject points (A).** Decision 7's "subject stats never decrease" now reads: subject points never go down *except through a grade correction* (Issue 15's official regrade), because a corrected grade was never earned knowledge. Forgetting still never lowers them; it shows as Fading. Mind follows subject points. Test: a lower regrade writes a negative `regrade` ledger row, and the subject level can fall a rank.
- **Subject row = subject level + fading count (A).** There is no "subject mastery". Mastery belongs only to concepts. Dashboard and pathway pages show each subject's level (rank letter and number on the shared 0–30 scale, the same as Awaken) plus "N fading". Concept mastery levels (New / Learning / Solid / Mastered) live in the Learning Profile and on lesson and concept views. This sharpens Issue 1's "mastery per subject" and Issue 18.

## Assumptions and success criteria (karpathy-guidelines, 2026-12-17)

**Verified:**
- study-scheduler's database is 11 MB of the free plan's 500 MB.
- pgvector 0.8.2 is available, not yet enabled (enabling it is part of build step 0, inside decision 2).
- npm package versions are recorded in the Scope Challenge.
- Awaken's engine facts are cited by file:line in the reality rows.

**Assumed, not yet verified (each has a check and a fallback):**
1. Openly licensed books **without an AI-use clause** exist for 2–3 launch subjects. *Check:* build step 1 names and license-checks them. *Fallback:* public-domain texts (Project Gutenberg), or launch with fewer subjects; OpenStax stays a TODO.
2. The owner supplies study-scheduler's code location for the R8 allowlist. *Blocks:* opening public sign-up only, not the build.
3. Owner accounts: OpenAI API key with a monthly budget limit; a free SMTP sender; a Cloudflare Turnstile site; Vercel project. *Blocks:* AI features, email sign-up, the human check, deploy, in that order.
4. The Next.js version installed in each repo may differ from training data (Awaken's AGENTS.md warns). *Rule:* the builder reads `node_modules/next/dist/docs/` before writing Next.js code.
5. Optional: an image API key for the gstack designer. Without it, impeccable produces the step 2 mockups another way.

**Simplest path:** ship in four milestones, each usable and verifiable on its own. Polymathers is useful before Awaken is touched.

| Milestone | Done when (verifiable) |
|---|---|
| M1 Learn | On a Vercel preview, an invited account signs in (Google, email, username), picks a pathway, reads a lesson from a real book, asks the tutor and gets an answer citing that book's page, submits an exercise and sees a graded result. A review of that concept is scheduled. The Playwright E2E for this path passes. |
| M2 Remember | Review sessions (top-up to 5), fading, the Learning Profile (Prove it / Mark down / reset), subject points with caps and grade corrections, the Today dashboard and every state in the Issue 4 table. Unit tests cover points, caps, the Mind formula's breadth properties, the FSRS mapping and day counting. RLS tests show learner A can't read B's rows. |
| M3 Awaken Mind | Awaken's existing test suite stays green. Will→Mind migration tests pass. Signed out, Awaken behaves exactly as today. Signed in and linked, the Mind panel, study row and drops match R5/R6 and Issues 5, 6, 10, 11 in tests. |
| M4 Public | The study-scheduler allowlist ships (T1). Turnstile and SMTP work. Axe checks pass on every screen. Export and delete work. Landing page live. Then public sign-up opens. |

## GSTACK REVIEW REPORT

| Review | Trigger | Why | Runs | Status | Findings |
|--------|---------|-----|------|--------|----------|
| CEO Review | `/plan-ceo-review` | Scope & strategy | 0 | — | — |
| Outside Review | Claude subagent (native fallback; Codex not installed), `/plan-eng-review` + `/plan-design-review` | Independent 2nd opinion | 2 | unavailable (native fallback completed both) | eng: 11 findings · design: 14 findings (3 critical, 5 high, 6 medium) |
| Eng Review | `/plan-eng-review` | Architecture & tests (required) | 1 | ISSUES OPEN | 42 issues, 0 critical gaps |
| Design Review | `/plan-design-review` | UI/UX gaps | 1 | CLEAR (FULL) | score: 2/10 → 8/10, 18 decisions |
| DX Review | `/plan-devex-review` | Developer experience gaps | 0 | — | — |

- **OUTSIDE COVERAGE:** Codex not installed for either phase. A native Claude subagent completed in both phases (eng plan-review, design), so no external-provider coverage. All findings were dispositioned: eng (R5–R8 + 7 corrections) and design (Issues 1–18).
- **VERDICT:** DESIGN CLEARED. Eng Review is ISSUES OPEN: its 42 issues map to tasks T1–T11 with approved remedies, and the design review added flows (Issues 5, 15–17) that touch day counting and grading. Ready for the implementation plan; eng review required.

NO UNRESOLVED DECISIONS
