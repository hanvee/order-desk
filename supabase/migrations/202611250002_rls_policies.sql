-- Row Level Security (RLS) policies
-- Order Desk has no user login; visitor isolation relies on session_id.
-- Public anon key can only read built-in Sample Mode rows.
-- All Live Mode reads/writes go through server routes using SUPABASE_SERVICE_ROLE_KEY scoped by session_id.

grant usage on schema public to anon, authenticated;
grant select on public.products, public.orders, public.order_lines, public.business_settings to anon, authenticated;

alter table public.catalogue_imports enable row level security;
alter table public.products enable row level security;
alter table public.customers enable row level security;
alter table public.customer_item_mappings enable row level security;
alter table public.orders enable row level security;
alter table public.order_lines enable row level security;
alter table public.business_settings enable row level security;

-- Sample catalogue products (import_id is null) are publicly readable
create policy "Sample products are publicly readable"
  on public.products
  for select
  to anon, authenticated
  using (import_id is null);

-- Sample orders are publicly readable
create policy "Sample orders are publicly readable"
  on public.orders
  for select
  to anon, authenticated
  using (mode = 'sample' and session_id = 'sample');

-- Sample order lines are publicly readable
create policy "Sample order lines are publicly readable"
  on public.order_lines
  for select
  to anon, authenticated
  using (
    exists (
      select 1
      from public.orders o
      where o.id = order_lines.order_id
        and o.mode = 'sample'
        and o.session_id = 'sample'
    )
  );

-- Sample business settings are publicly readable
create policy "Sample business settings are publicly readable"
  on public.business_settings
  for select
  to anon, authenticated
  using (session_id = 'sample');
