-- Order Desk initial schema (Days 1-2)
-- 6 core tables from build plan section 3 + business_settings for Day 10 PDF/invoice templates.

create extension if not exists vector;
create extension if not exists pg_trgm;
create extension if not exists pgcrypto;

-- 1. Product list imports (Live Mode and demo import metadata)
create table public.catalogue_imports (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  mode text not null default 'live' check (mode in ('sample', 'live')),
  file_name text not null,
  file_type text not null check (file_type in ('csv', 'xlsx')),
  sheet_name text,
  header_row integer not null default 1 check (header_row >= 1),
  column_map jsonb not null default '{}'::jsonb,
  number_format text not null default 'id' check (number_format in ('id', 'en')),
  row_count integer not null default 0 check (row_count >= 0),
  error_count integer not null default 0 check (error_count >= 0),
  errors jsonb not null default '[]'::jsonb,
  embedded_count integer not null default 0 check (embedded_count >= 0),
  status text not null default 'validating' check (
    status in ('validating', 'saving', 'embedding', 'ready', 'ready_text_only', 'failed')
  ),
  created_at timestamptz not null default now()
);

create index catalogue_imports_session_idx
  on public.catalogue_imports (session_id, created_at desc);

-- 2. Products (import_id is null for the built-in 19-item Sample Mode catalogue)
create table public.products (
  id uuid primary key default gen_random_uuid(),
  import_id uuid references public.catalogue_imports(id) on delete cascade,
  session_id text,
  sku text not null,
  name text not null,
  sell_unit text not null,
  pack_size integer check (pack_size is null or pack_size > 0),
  pack_note text,
  price_idr bigint not null check (price_idr >= 0),
  search_text text not null,
  embedding vector(768),
  created_at timestamptz not null default now()
);

create unique index products_sample_sku_uidx
  on public.products (sku)
  where import_id is null;

create unique index products_import_sku_uidx
  on public.products (import_id, sku)
  where import_id is not null;

create index products_session_idx
  on public.products (session_id);

create index products_search_trgm_idx
  on public.products using gin (search_text gin_trgm_ops);

create index products_embedding_hnsw_idx
  on public.products using hnsw (embedding vector_cosine_ops);

-- 3. Customers (ERP customer ref + optional WhatsApp number per session)
create table public.customers (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  customer_key text not null,
  display_name text not null,
  erp_customer_ref text,
  whatsapp_number text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (session_id, customer_key)
);

-- 4. Learned customer item mappings (Layer 2 matching)
create table public.customer_item_mappings (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  customer_key text not null,
  customer_text_norm text not null,
  customer_unit text not null default '',
  product_id uuid not null references public.products(id) on delete cascade,
  unit_factor numeric(12, 4) not null default 1 check (unit_factor > 0),
  created_at timestamptz not null default now(),
  unique (session_id, customer_key, customer_text_norm, customer_unit)
);

create index customer_item_mappings_lookup_idx
  on public.customer_item_mappings (session_id, customer_key, customer_text_norm);

-- 5. Orders
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  mode text not null default 'sample' check (mode in ('sample', 'live')),
  session_id text not null,
  import_id uuid references public.catalogue_imports(id) on delete set null,
  ip_hash text,
  source_type text not null check (source_type in ('typed_pdf', 'scanned_pdf', 'photo', 'whatsapp_text')),
  source_label text,
  customer_key text not null,
  customer_name text not null,
  po_number text,
  po_date date,
  printed_total bigint,
  computed_total bigint,
  notes text,
  status text not null default 'draft' check (status in ('draft', 'approved')),
  approved_at timestamptz,
  confirmation_lang text not null default 'id' check (confirmation_lang in ('id', 'en')),
  raw_extraction jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index orders_session_mode_idx
  on public.orders (session_id, mode, created_at desc);

-- 6. Order lines
create table public.order_lines (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  line_no integer not null check (line_no >= 1),
  raw_code text,
  raw_item_text text not null,
  raw_qty text,
  raw_unit text,
  raw_unit_price text,
  raw_line_total text,
  qty numeric(12, 4),
  unit text,
  unit_price bigint,
  line_total bigint,
  product_id uuid references public.products(id) on delete set null,
  match_layer text not null default 'none' check (
    match_layer in ('exact', 'mapping', 'similarity', 'manual', 'none')
  ),
  match_score numeric(5, 4),
  state text not null default 'unsure' check (
    state in ('matched', 'unsure', 'error', 'ask_customer')
  ),
  reasons jsonb not null default '[]'::jsonb,
  source_page integer,
  source_box jsonb,
  approved boolean not null default false,
  follow_up boolean not null default false,
  follow_up_note text,
  created_at timestamptz not null default now(),
  unique (order_id, line_no)
);

create index order_lines_order_idx
  on public.order_lines (order_id, line_no);

-- 7. Business & PDF template settings (room for Day 10 built-in @react-pdf/renderer templates)
create table public.business_settings (
  id uuid primary key default gen_random_uuid(),
  session_id text not null unique,
  business_name text not null default 'PT Terang Contoh Elektrik',
  business_city text default 'Jakarta',
  business_address text,
  logo_url text,
  brand_color text not null default '#18181B',
  default_template text not null default 'confirmation' check (
    default_template in ('confirmation', 'invoice_clean', 'invoice_compact')
  ),
  show_sku boolean not null default true,
  show_unit boolean not null default true,
  show_tax_note boolean not null default true,
  show_signature boolean not null default false,
  tax_note text not null default 'Harga belum termasuk PPN.',
  footer_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
