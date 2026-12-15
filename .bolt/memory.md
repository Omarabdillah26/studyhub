# Project memory

## Product intent & audience

- StudyHub: personal learning platform for a single student; student-friendly, simple, polished experience.
- Subjects: IDD, RDD, Software Engineering, SQL/MySQL — content organized by subject → chapters → materials (notes, slides, videos, exercises).
- Feature set: dashboard (progress/stats), quizzes (MCQ + essay with scores & explanations), flashcards, timed exam simulation with randomized questions, AI Tutor chat (mock for now), and login.
- Build strategy: frontend-first with a shared mock-data layer; Supabase connected (currently empty) and used for auth; PostgreSQL + Drizzle ORM planned as the real data layer later.

## Brand personality & voice

- Encouraging, study-focused, approachable; UI copy is plain and supportive rather than gamified-heavy.

## Visual design & UX direction

- Clean, minimal, modern SaaS dashboard aesthetic; sidebar shell + top bar; light/dark mode toggle.
- Fully responsive; mobile uses a slide-out sidebar menu.
- Login page (`/login`) matches app styling: email + password fields, no registration UI.
- Top bar shows signed-in user's email next to theme toggle and sign-out button.
- Dashboard: welcome header, four stat cards (overall progress, quizzes taken, weekly study time, streak), weekly study-time bar chart, average-score trend line, per-subject progress bars, recent activity, quick links.
- Quiz runner: instant MCQ feedback with explanations; essay self-review against key points + model answer; ends with score screen and full review.
- Flashcards: flip-to-reveal, subject filter, prev/next, "I know this" tracker.
- Exam: 15-minute timer (turns red under a minute), auto-submit on timeout, scored review with explanations.
- AI Tutor: chat UI with typing indicator and suggested prompts; canned subject-aware responses until real AI integration.
- Lucide icons for logos/imagery.

## Decisions, constraints & rationale

- Next.js + TypeScript + Tailwind + shadcn/ui stack.
- Login-only flow (user request): no registration — first login with a new email auto-creates the account; subsequent logins authenticate normally. Password minimum 6 characters.
- Auth via Supabase Auth; sessions handled by a client-side session provider wrapping the app shell, with all app pages redirecting to `/login` when unauthenticated. Credentials/secrets live only in secure env config — never in memory.
- Supabase project URL is surfaced to the browser via a small safe API endpoint rather than build-time env vars (avoids client/server mismatch).
- Supabase JS version in use lacks `getUserByEmail`; login API works by attempting sign-in first, then falling back to account creation.
- Replaced the pre-installed Radix progress-bar component with a self-contained lookalike due to a bundling/corruption issue with `@radix-ui/react-progress` in this build setup; keeps same look/API.
- Mock data centralized in a shared file so swapping to Drizzle/Postgres later is straightforward; progress/scores persistence deferred.
- AI Tutor deliberately mocked (no real AI integration yet).

## Open questions & assumptions

- Single-user app; login-only auth is intentional — confirm whether auto-creating accounts from any email is acceptable long-term or should be restricted (e.g. allowlist).
- Assume real AI backend (provider/model) will be chosen later; chat UI already shaped for it.
- Database schema (Drizzle/Postgres over Supabase) not yet defined; expect tables for subjects, chapters, materials, quizzes, attempts, flashcards, exams; user data may need to scope to the authenticated user now that auth exists.
- Essay scoring is self-assessed for now; automated grading undecided.
- Login flow implemented but not yet manually verified end-to-end in a browser.