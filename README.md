# MagicSlides — Email Classifier

## What this scaffold contains
- Next.js app (pages router) with Tailwind CSS.
- Google OAuth using next-auth (Google provider) with Gmail readonly scope.
- API routes: Gmail fetcher and OpenAI classifier (forwards user-supplied key).
- OpenAI key saved in localStorage (frontend).

## Setup
1. Install:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and set your Google OAuth credentials and NEXTAUTH_SECRET.
3. Run the dev server:
   ```bash
   npm run dev
   ```
4. Open http://localhost:3000

## Notes
- Add the test user `theindianappguy@gmail.com` to your Google OAuth consent screen for the assignment testing (as described in the assignment).
- The OpenAI key you paste into the UI is stored in localStorage and forwarded at classification time — it is not persisted on the server.
