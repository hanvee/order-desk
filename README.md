# Order Desk

Drop in a customer order (PDF, photo, or WhatsApp text). Get a checked order matched to your own product list, a WhatsApp and PDF confirmation for your customer, and an import file for Odoo, Accurate Online, or CSV.

> **Sample data notice:** Built-in data is fictional (`PT Terang Contoh Elektrik`, *Contoh fiktif / Fictional sample*). Do not upload real customer orders or real price lists in Live Mode.

## Local setup (no keys needed for Sample Mode)

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the app locally (works immediately with static sample JSON):

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Connecting Supabase (recommended before Day 3)

1. Copy `.env.example` to `.env.local`:

   ```bash
   cp .env.example .env.local
   ```

2. Fill in `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` from your Supabase project.
3. Run the migrations in order in the Supabase SQL Editor (or via Supabase CLI):
   - `supabase/migrations/202611250001_initial_schema.sql`
   - `supabase/migrations/202611250002_rls_policies.sql`
   - `supabase/seed.sql` (loads the 19 sample products, 4 sample customers, 5 sample orders with 26 lines, and default `business_settings`)

Once configured, `/` and `/products` automatically read the seeded Sample Mode rows from Supabase instead of the local JSON fallback.

## Scripts

- `npm run dev` — start Next.js dev server
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript compiler check (`tsc --noEmit`)
- `npm run build` — production build check
- `npm run generate:samples` — regenerate `public/samples/contoh-daftar-barang.xlsx`, `public/samples/contoh-daftar-barang-salah.csv`, WhatsApp text samples, and `supabase/seed.sql` from `src/data/catalogue.json` and `src/data/samples.json`
