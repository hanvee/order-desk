# Order Desk

Drop in a customer order (PDF, photo, or WhatsApp text). Get a checked order matched to your own product list, a WhatsApp and PDF confirmation for your customer, and an import file for Odoo, Accurate Online, or CSV.

> **Sample data notice:** Built-in data is fictional (`PT Terang Contoh Elektrik`, *Contoh fiktif / Fictional sample*). Do not upload real customer orders or real price lists in Live Mode.

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in your Supabase keys:

   ```bash
   cp .env.example .env.local
   ```

   Set `NEXT_PUBLIC_SUPABASE_URL` to the project origin only (`https://xxxx.supabase.co`). Do not include `/rest/v1` — the client adds that path itself. The newer `sb_publishable_` / `sb_secret_` keys work, as do the classic JWT anon / service_role keys.

3. Run the migrations in order in the Supabase SQL Editor (or via Supabase CLI):
   - `supabase/migrations/202611250001_initial_schema.sql`
   - `supabase/migrations/202611250002_rls_policies.sql`
   - `supabase/seed.sql` (loads the 19 sample products, 4 sample customers, 5 sample orders with 26 lines, and default `business_settings`)

4. Start the app:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000). `/` and `/products` read the seeded Sample Mode rows from Supabase. If the connection fails, the pages show a clear error instead of falling back to local JSON.

## Scripts

- `npm run dev` — start Next.js dev server
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript compiler check (`tsc --noEmit`)
- `npm test` — run parser and math-check unit tests, including the 5 sample extractions
- `npm run build` — production build check
- `npm run generate:samples` — regenerate `public/samples/contoh-daftar-barang.xlsx`, `public/samples/contoh-daftar-barang-salah.csv`, WhatsApp text samples, and `supabase/seed.sql` from `src/data/catalogue.json` and `src/data/samples.json`
- `npm run extract:samples` — POST the 5 sample orders to `POST /api/extract` (dev server) and save checked JSON under `src/data/extractions/`
