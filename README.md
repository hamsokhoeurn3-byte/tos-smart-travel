# TOS Travel Agency (Next.js)

Tourism website with an AI Travel Planner and a small admin dashboard.
Stack: Next.js 14 (App Router), React, TypeScript, Tailwind CSS, Lucide, Supabase, Google Gemini.

## Run it

```bash
npm install
cp .env.example .env.local     # then fill in the keys
npm run dev                    # http://localhost:3000
```

The site works without any keys. Forms return success in demo mode (nothing saved),
the AI Planner shows a "not set up" message, and /admin is disabled.

## Set up the services

1. **Supabase**: create a project, open SQL Editor, run `supabase/schema.sql`.
   Put the project URL and the service role key in `.env.local`.
2. **Gemini**: create a key at https://aistudio.google.com/apikey and set `GEMINI_API_KEY`.
   Change `GEMINI_MODEL` if Google retires the default model.
3. **Admin**: set `ADMIN_USER` and `ADMIN_PASSWORD`, then open `/admin`.
   The service role key stays on the server. Never prefix it with `NEXT_PUBLIC_`.

## Deploy (Vercel)

Push to GitHub, import the repo in Vercel, add the same environment variables, deploy.

## Where to edit

| What | File |
| --- | --- |
| Phone, email, address, social links, logo path | `src/lib/site.ts` |
| Tours, destinations, transport, stays, FAQ | `src/lib/data.ts` |
| Menu and footer text (EN / ZH / KO / JA) | `src/lib/i18n.tsx` |
| Colors | `tailwind.config.ts` |
| Logo | replace `public/logo.svg` (or change `site.logo` for a PNG) |
| Privacy and Terms text | `src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx` |

## Known gaps (next steps)

- Sample tours, prices, and the About text are placeholders. Replace them with the real ZAP / TOS content and photos (put photos in `public/images`).
- Language switcher translates the menu, footer and hero. Page bodies are English until you add translations.
- Tours are static data. A Supabase-backed tour editor in /admin is the next feature.
- Privacy and Terms are templates. Have them reviewed before launch.

# tos-travel-agency-
