# மாவு ஸ்பாட்

A small Tamil Next.js website for daily maavu requests, backed by PostgreSQL.

## Run

1. Install Node.js 22+ and PostgreSQL (or use a hosted PostgreSQL database).
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set `DATABASE_URL` to your PostgreSQL connection string. Create the database first if using local PostgreSQL.
4. Run `npm run db:setup` to create the table.
5. Run `npm run dev` and open http://localhost:3000.

Customer page: `/`. Admin page: `/admin/sivakan`. There is no login and no public navigation link to admin, as requested. Anyone who knows the admin URL can access it.

Choosing No collects and stores nothing. Choosing Yes asks for name, a 10-digit Indian mobile number, and packet quantity (default 1). PostgreSQL stores each confirmation with its date and timestamp. A phone number can confirm once per India calendar day; repeat submissions do not increase the count. Admin displays today's total and lets you view previous dates. Refresh the admin page to see new submissions.

All daily boundaries and displayed times use `Asia/Kolkata`. Google Fonts supplies Noto Sans Tamil, with system sans-serif as a fallback.

## Existing database upgrade

Before deploying the packet quantity update, run `scripts/add-quantity.sql` in the Neon SQL Editor. Existing requests receive quantity 1. New database setup includes this migration automatically. Admin displays individual quantities and daily packet totals.

## Production

Set `DATABASE_URL` in your hosting environment, run the schema setup against that database, then run `npm run build` and `npm start` (or deploy to a Next.js host). PostgreSQL persists the requests across application restarts. The application uses the Node.js runtime.

## Checks

`npm run typecheck` and `npm run build`.
