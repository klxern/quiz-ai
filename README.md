# Quiz AI · Independent Practice Lab

Browser-based quiz practice, with purple color-choice UI. **Not affiliated with Kahoot. Real Kahoot PINs are not supported.**

## Demo

Open `index.html` through a static web server or [enable GitHub Pages](https://github.com/klxern/quiz-ai/settings/pages): Deploy from branch `main`, directory `/ (root)`. Then use the **单人自动答题演示** button. Demo questions contain predefined correct answers; this is **not a connected AI model**.

## Cloud hosting (multiplayer + optional AI)

1. Import the repository at [Vercel](https://vercel.com/new) as an **Other** framework. Use root `.` and no build command.
2. Create a *dedicated* Supabase project. Run `sql/schema.sql` in SQL Editor.
3. Add Vercel environment variables `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (server-side only).
4. To analyze arbitrary practice questions using an actual AI model, configure Vercel server-side `OPENAI_API_KEY` and optionally `OPENAI_MODEL` (default gpt-4o-mini). API usage may cost money.
5. Redeploy Vercel. Create practice rooms containing 2–30 questions, share your site's six-digit PIN, and start the host session.

Never commit API keys. The service-role key must never be exposed in frontend code.

**Limitations:** The app uses polling for room updates and is not hardened for internet-scale public use: rate limiting, expiry/cleanup, transaction-safe scoring, and abuse prevention should be added before broad deployment. AI answers may be incorrect.