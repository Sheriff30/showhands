# Showhands

Live polls for a room. Put a question on the screen; people answer from their phones and the hands go up as you watch.

**Live:** https://showhands-nine.vercel.app

## What it does

- Three kinds of question: pick one or several, score from one to five, or say it in a word
- A big screen for the presenter, with a QR code, a five-letter code and results that move by themselves
- A voting page with no account and nothing to install; an answer can be changed until the poll closes
- Results drawn as raised arms, and words that grow the more they are said
- A demo to try without an account

## How it is built

- Vue 3.5, Vue Router, TypeScript, Vite, Tailwind CSS 4 and Reka UI
- Supabase for accounts and data. The key in `.env.production` is the project's public one, made to be seen: Row Level Security is what protects the data.
- TanStack Query for what the server knows, Pinia for who is signed in
- English and Arabic, light and dark
- No table can be reached from outside: functions return counts, never who answered what
- One answer per browser. It is right for a meeting, not for an election: someone determined can use a second browser

## Run it

```bash
pnpm install
cp .env.example .env   # your Supabase project's URL and publishable key
pnpm dev
```

Run `supabase/migrations` on the project, add the `showhands` schema under **Settings → Data API → Exposed schemas**, and turn on **Authentication → Sign In / Up → Allow anonymous sign-ins** for the demo.

`pnpm check` runs the formatting, lint, type and test checks.

Typefaces: Archivo and Changa.
