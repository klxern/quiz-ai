# Quiz AI · Cloud Practice Lab

**Independent practice quiz website** for mobile and desktop. This project is **not affiliated with Kahoot** and **does not join real Kahoot rooms**. A PIN created on this website is not a Kahoot PIN.

## Live website

https://klxern.github.io/quiz-ai/

Current website features:
- Responsive PIN + nickname entry, host room lobby, 4-color questions, scores and results.
- Live multiplayer rooms (2–30 custom four-choice questions) via a dedicated Supabase Edge Function + PostgreSQL.
- Automatic calculation and limited locally verified general-knowledge answers on the cloud.
- Optional real AI analysis for arbitrary questions if the Supabase Edge Function has a server-side `OPENAI_API_KEY` secret configured. **Without this secret, arbitrary questions are not solved by an LLM.**
- Demo mode containing preloaded questions, which is not a genuine AI model.

## Hosting and deployment

- **Static frontend:** GitHub Pages from `main` root `index.html`.
- **Live backend:** Supabase project `quiz-ai` in organization `bmw-experienc`, Edge Function `quiz-api`; source in `supabase/functions/quiz-api/index.ts`.
- **Database:** `sql/schema.sql` migrated to Supabase.
- **Backend API:** `https://rogsoxzlcgdzvawoljfo.supabase.co/functions/v1/quiz-api` (POST with JSON body, and OPTIONS for CORS).
- **Version control:** GitHub `klxern/quiz-ai`.

The frontend already connects to the Supabase API. It does **not** depend on Vercel for API requests. A Vercel project was created, but no Vercel deployment/GitHub Login Connection has been completed.

### Cloud tests

GitHub Actions workflow `.github/workflows/cloud-smoke.yml` runs a full integration test: create room → join → start → verify answer is not leaked → analyze → submit → score → next → finish. The initial live smoke test passed on 2026-12-23.

### Enabling arbitrary AI question analysis

Configure `OPENAI_API_KEY` as a **Supabase Edge Function secret** directly in the Supabase Dashboard. Do not paste it into chat or add it to GitHub. Optionally set `OPENAI_MODEL` to a suitable model (default is `gpt-4o-mini`). Re-deploy `quiz-api` if necessary. API usage could incur provider charges. The remote model's answers may be wrong.

### Security notes / limitations

- Authenticated host/player credentials are long, randomly generated tokens; only their hashes are stored in the database.
- The player state hides future correct answers until after the player submits.
- Database tables have RLS enabled and lack direct `anon`/`authenticated` access.
- Room creation currently has no account verification, abuse throttling, or automatic expiry. **Do not use for high-volume public service without rate limiting, cleanup and monitoring.**
- Page scraping in the experimental Chrome extension is best effort, not validated against a live Kahoot game and does not automate participation.
- Host and player session data are kept in the browser's session storage; do not share tokens.
