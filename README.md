# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Supabase setup

1. Create a Supabase project and run [`supabase/schema.sql`](./supabase/schema.sql) in its SQL
   editor. This creates the catalog/settings tables, public read policies, realtime publication,
   search counter RPC, and the public `product-images` bucket.
2. Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and
   `SUPABASE_SERVICE_ROLE_KEY`. The service-role key is server-only and must never use a `VITE_`
   prefix. Configure these same variables in Vercel for production and preview deployments.
3. Configure `ADMIN_USERNAME`, a strong `ADMIN_PASSWORD`, and a unique random
   `ADMIN_SESSION_SECRET` (at least 32 characters). The admin API uses this authenticated session
   and the server-only service key for database writes and Storage uploads.

The app shows an admin warning when Supabase or admin credentials are missing. In that case the
catalog can render its bundled starter data, but changes are not written to local storage or a
local file; cloud-backed editing requires the Supabase environment variables above. On the first
server read of an empty catalog, the bundled starter products and brands are seeded into Supabase.

## Admin account and Gmail verification

Copy `.env.example` to `.env` for local development and set a strong `ADMIN_PASSWORD` and
`ADMIN_SESSION_SECRET`. The default login username is `admin`; the configured admin email also
works as the login identifier.

To send account-change verification codes through Gmail, enable 2-Step Verification on
the sender account, create a Google App Password, then set `SMTP_USER` and
`SMTP_APP_PASSWORD` in the server environment. Set `ADMIN_RECOVERY_EMAIL` to the inbox
that should receive the one-time codes. Never expose SMTP credentials in client-side
variables or commit them to source control.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
