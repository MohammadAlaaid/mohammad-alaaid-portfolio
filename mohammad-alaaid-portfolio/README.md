# Mohammad Alaaid — Portfolio

A bilingual (Arabic/English) personal portfolio built with Next.js App Router, TypeScript, and Supabase.

## Included

- Responsive minimalist portfolio
- Arabic RTL and English LTR routes (`/ar`, `/en`)
- Supabase email/password authentication
- Protected content dashboard
- Add and delete portfolio projects
- PostgreSQL schema and Row Level Security policies
- Server-side session refresh through middleware

## Requirements

- Node.js 20.9+
- npm
- A Supabase project

## 1. Install

```bash
npm install
```

## 2. Configure Supabase

1. Create a project at https://supabase.com.
2. Open Project Settings → API.
3. Copy the Project URL and anon/public key.
4. Copy `.env.example` to `.env.local` and fill in the values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

5. In Supabase → SQL Editor, run `supabase/schema.sql`.
6. In Supabase → Authentication → Users, create your own admin user manually.
7. Disable public sign-ups in Authentication settings. Do not add a public registration form to a single-owner portfolio.

## 3. Run locally

```bash
npm run dev
```

Open http://localhost:3000. The site redirects to `/en`; Arabic is available at `/ar`.

## 4. Test

```bash
npm run lint
npm run build
npm start
```

Manual checks:
- Visit `/en` and `/ar`; confirm content and direction.
- Open `/en/login`; sign in with the admin user created in Supabase.
- Open the dashboard, add a project, then confirm it appears on the public portfolio.
- Delete a project and confirm it disappears.
- Sign out and verify the dashboard asks you to sign in again.
- Test at mobile widths (375px and 430px).

## 5. Deploy to Vercel

1. Push this folder to a private or public Git repository.
2. Import the repository in Vercel.
3. Add the two Supabase environment variables in Vercel Project Settings.
4. Deploy.
5. Add your production domain to Supabase Authentication → URL Configuration if you later enable OAuth or email links.

## Important customization before publishing

- Replace `hello@example.com` in `src/app/[locale]/page.tsx` with your real public contact email.
- Replace the sample projects and skills with accurate personal information.
- Add your real biography, professional role, and social links.
- Review the SQL policies before inviting any additional authenticated users. The starter schema treats authenticated users as administrators; for a multi-user product, add an explicit admin role and policies.
- Add rate limiting / CAPTCHA if you expose authentication or contact forms publicly.

## Project structure

```text
src/
  app/
    [locale]/
      dashboard/
        actions.ts
        page.tsx
      login/
        page.tsx
      layout.tsx
      page.tsx
    globals.css
    layout.tsx
    page.tsx
  components/
    login-form.tsx
    site-header.tsx
  lib/
    i18n.ts
    types.ts
    supabase/
      client.ts
      server.ts
  middleware.ts
supabase/
  schema.sql
.env.example
README.md
```

## Notes

- This is a working starter implementation, not a deployed website.
- Supabase credentials are not included. Never commit `.env.local`.
- The portfolio displays sample cards until Supabase is configured and published project rows exist.
