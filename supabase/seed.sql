-- Order Desk Sample Mode seed (Contoh fiktif / Fictional sample)
-- Generated from src/data/catalogue.json and src/data/samples.json via scripts/generate-samples.mjs
begin;

insert into public.business_settings (
  id, session_id, business_name, business_city, business_address, brand_color, default_template,
  show_sku, show_unit, show_tax_note, show_signature, tax_note, footer_note
) values (
  '00000000-0000-4000-8000-000000000001',
  'sample',
  'PT Terang Contoh Elektrik',
  'Jakarta',
  'Jl. Contoh Industri No. 88, Jakarta',
  '#18181B',
  'confirmation',
  true,
  true,
  true,
  false,
  'Harga belum termasuk PPN.',
  'Contoh fiktif / Fictional sample'
) on conflict (session_id) do update set
  business_name = excluded.business_name,
  business_city = excluded.business_city,
  business_address = excluded.business_address,
  brand_color = excluded.brand_color,
  footer_note = excluded.footer_note;

insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000001', null, null, 'CBL-NYM-215', 'Kabel NYM 2 x 1.5 mm², 50 m', 'roll', null, null, 485000, 'cbl-nym-215 kabel nym 2 x 1.5 mm², 50 m roll'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;
insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000002', null, null, 'CBL-NYM-225', 'Kabel NYM 2 x 2.5 mm², 50 m', 'roll', null, null, 735000, 'cbl-nym-225 kabel nym 2 x 2.5 mm², 50 m roll'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;
insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000003', null, null, 'CBL-NYM-325', 'Kabel NYM 3 x 2.5 mm², 50 m', 'roll', null, null, 1050000, 'cbl-nym-325 kabel nym 3 x 2.5 mm², 50 m roll'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;
insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000004', null, null, 'CBL-NYA-150', 'Kabel NYA 1.5 mm², 50 m', 'roll', null, null, 210000, 'cbl-nya-150 kabel nya 1.5 mm², 50 m roll'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;
insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000005', null, null, 'LMP-LED-09', 'Lampu LED bulb 9 W, putih', 'pcs', 10, '1 box = 10 pcs', 22000, 'lmp-led-09 lampu led bulb 9 w, putih pcs 1 box = 10 pcs'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;
insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000006', null, null, 'LMP-LED-12', 'Lampu LED bulb 12 W, putih', 'pcs', 10, '1 box = 10 pcs', 28000, 'lmp-led-12 lampu led bulb 12 w, putih pcs 1 box = 10 pcs'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;
insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000007', null, null, 'LMP-TL-18', 'Lampu LED tube T8 18 W, 120 cm', 'pcs', null, null, 45000, 'lmp-tl-18 lampu led tube t8 18 w, 120 cm pcs'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;
insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000008', null, null, 'SKT-1G', 'Saklar tunggal inbow', 'pcs', null, null, 18500, 'skt-1g saklar tunggal inbow pcs'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;
insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000009', null, null, 'SKT-2G', 'Saklar ganda inbow', 'pcs', null, null, 24000, 'skt-2g saklar ganda inbow pcs'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;
insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000010', null, null, 'STK-ARD-1G', 'Stop kontak arde inbow', 'pcs', null, null, 21000, 'stk-ard-1g stop kontak arde inbow pcs'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;
insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000011', null, null, 'MCB-1P-06', 'MCB 1 pole 6 A', 'pcs', null, null, 52000, 'mcb-1p-06 mcb 1 pole 6 a pcs'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;
insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000012', null, null, 'MCB-1P-10', 'MCB 1 pole 10 A', 'pcs', null, null, 52000, 'mcb-1p-10 mcb 1 pole 10 a pcs'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;
insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000013', null, null, 'MCB-1P-16', 'MCB 1 pole 16 A', 'pcs', null, null, 54000, 'mcb-1p-16 mcb 1 pole 16 a pcs'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;
insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000014', null, null, 'BOX-MCB-4', 'Box MCB 4 grup', 'pcs', null, null, 68000, 'box-mcb-4 box mcb 4 grup pcs'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;
insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000015', null, null, 'PIP-CND-20', 'Pipa conduit PVC 20 mm, 4 m', 'batang', null, null, 14000, 'pip-cnd-20 pipa conduit pvc 20 mm, 4 m batang'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;
insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000016', null, null, 'KLM-PIP-20', 'Klem pipa 20 mm', 'box', 100, '1 box = 100 pcs', 35000, 'klm-pip-20 klem pipa 20 mm box 1 box = 100 pcs'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;
insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000017', null, null, 'ISO-TAP-BK', 'Isolasi listrik hitam, 10 m', 'roll', null, null, 6500, 'iso-tap-bk isolasi listrik hitam, 10 m roll'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;
insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000018', null, null, 'FIT-E27-PL', 'Fitting lampu E27 plafon', 'pcs', null, null, 7500, 'fit-e27-pl fitting lampu e27 plafon pcs'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;
insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  '00000000-0000-4000-8001-000000000019', null, null, 'FSH-S6-100', 'Fisher plastik S6', 'box', 100, '1 box = 100 pcs', 18000, 'fsh-s6-100 fisher plastik s6 box 1 box = 100 pcs'
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;

insert into public.customers (
  id, session_id, customer_key, display_name, erp_customer_ref
) values (
  '00000000-0000-4000-8002-000000000001', 'sample', 'pt gedung rapi', 'PT Gedung Rapi', 'PT Gedung Rapi'
) on conflict (session_id, customer_key) do update set
  display_name = excluded.display_name;
insert into public.customers (
  id, session_id, customer_key, display_name, erp_customer_ref
) values (
  '00000000-0000-4000-8002-000000000002', 'sample', 'cv bengkel terang', 'CV Bengkel Terang', 'CV Bengkel Terang'
) on conflict (session_id, customer_key) do update set
  display_name = excluded.display_name;
insert into public.customers (
  id, session_id, customer_key, display_name, erp_customer_ref
) values (
  '00000000-0000-4000-8002-000000000003', 'sample', 'toko sumber listrik', 'Toko Sumber Listrik', 'Toko Sumber Listrik'
) on conflict (session_id, customer_key) do update set
  display_name = excluded.display_name;
insert into public.customers (
  id, session_id, customer_key, display_name, erp_customer_ref
) values (
  '00000000-0000-4000-8002-000000000004', 'sample', 'toko budi elektrik', 'Toko Budi Elektrik', 'Toko Budi Elektrik'
) on conflict (session_id, customer_key) do update set
  display_name = excluded.display_name;

insert into public.orders (
  id, mode, session_id, import_id, source_type, source_label, customer_key, customer_name,
  po_number, po_date, printed_total, computed_total, notes, status, confirmation_lang, raw_extraction
) values (
  '00000000-0000-4000-8003-000000000001', 'sample', 'sample', null, 'typed_pdf', 'Sample 1',
  'pt gedung rapi', 'PT Gedung Rapi', 'GR/PO/2026/0141', '2026-11-12',
  9486000, 9486000, null, 'draft',
  'id', '{"customer_name":"PT Gedung Rapi","po_number":"GR/PO/2026/0141","po_date":"12 Nov 2026","currency":"IDR","printed_total":"9,486,000","notes":null,"lines":[{"code":"CBL-NYM-215","item_text":"Kabel NYM 2x1.5","qty":"10","unit":"roll","unit_price":"485,000","line_total":"4,850,000","page":1,"box":[310,75,345,925]},{"code":"MCB-1P-10","item_text":"MCB 10A","qty":"24","unit":"pcs","unit_price":"52,000","line_total":"1,248,000","page":1,"box":[350,75,385,925]},{"code":"SKT-1G","item_text":"Saklar tunggal","qty":"40","unit":"pcs","unit_price":"18,500","line_total":"740,000","page":1,"box":[390,75,425,925]},{"code":"STK-ARD-1G","item_text":"Stop kontak arde","qty":"40","unit":"pcs","unit_price":"21,000","line_total":"840,000","page":1,"box":[430,75,465,925]},{"code":"BOX-MCB-4","item_text":"Box MCB 4 grup","qty":"6","unit":"pcs","unit_price":"68,000","line_total":"408,000","page":1,"box":[470,75,505,925]},{"code":"PIP-CND-20","item_text":"Pipa conduit 20mm","qty":"100","unit":"batang","unit_price":"14,000","line_total":"1,400,000","page":1,"box":[510,75,545,925]}]}'::jsonb
) on conflict (id) do update set
  customer_name = excluded.customer_name,
  po_number = excluded.po_number,
  po_date = excluded.po_date,
  printed_total = excluded.printed_total,
  computed_total = excluded.computed_total,
  notes = excluded.notes,
  raw_extraction = excluded.raw_extraction;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000101', '00000000-0000-4000-8003-000000000001', 1, 'CBL-NYM-215', 'Kabel NYM 2x1.5',
  '10', 'roll', '485,000', '4,850,000',
  10, 'roll', 485000, 4850000,
  '00000000-0000-4000-8001-000000000001', 'exact', 1, 'matched',
  '[]'::jsonb, 1,
  '[310,75,345,925]'::jsonb,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000102', '00000000-0000-4000-8003-000000000001', 2, 'MCB-1P-10', 'MCB 10A',
  '24', 'pcs', '52,000', '1,248,000',
  24, 'pcs', 52000, 1248000,
  '00000000-0000-4000-8001-000000000012', 'exact', 1, 'matched',
  '[]'::jsonb, 1,
  '[350,75,385,925]'::jsonb,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000103', '00000000-0000-4000-8003-000000000001', 3, 'SKT-1G', 'Saklar tunggal',
  '40', 'pcs', '18,500', '740,000',
  40, 'pcs', 18500, 740000,
  '00000000-0000-4000-8001-000000000008', 'exact', 1, 'matched',
  '[]'::jsonb, 1,
  '[390,75,425,925]'::jsonb,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000104', '00000000-0000-4000-8003-000000000001', 4, 'STK-ARD-1G', 'Stop kontak arde',
  '40', 'pcs', '21,000', '840,000',
  40, 'pcs', 21000, 840000,
  '00000000-0000-4000-8001-000000000010', 'exact', 1, 'matched',
  '[]'::jsonb, 1,
  '[430,75,465,925]'::jsonb,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000105', '00000000-0000-4000-8003-000000000001', 5, 'BOX-MCB-4', 'Box MCB 4 grup',
  '6', 'pcs', '68,000', '408,000',
  6, 'pcs', 68000, 408000,
  '00000000-0000-4000-8001-000000000014', 'exact', 1, 'matched',
  '[]'::jsonb, 1,
  '[470,75,505,925]'::jsonb,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000106', '00000000-0000-4000-8003-000000000001', 6, 'PIP-CND-20', 'Pipa conduit 20mm',
  '100', 'batang', '14,000', '1,400,000',
  100, 'batang', 14000, 1400000,
  '00000000-0000-4000-8001-000000000015', 'exact', 1, 'matched',
  '[]'::jsonb, 1,
  '[510,75,545,925]'::jsonb,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;

insert into public.orders (
  id, mode, session_id, import_id, source_type, source_label, customer_key, customer_name,
  po_number, po_date, printed_total, computed_total, notes, status, confirmation_lang, raw_extraction
) values (
  '00000000-0000-4000-8003-000000000002', 'sample', 'sample', null, 'scanned_pdf', 'Sample 2',
  'cv bengkel terang', 'CV Bengkel Terang', '0087/BT/XI/26', '2026-11-14',
  3783000, 3603000, null, 'draft',
  'id', '{"customer_name":"CV Bengkel Terang","po_number":"0087/BT/XI/26","po_date":"14 Nov 2026","currency":"IDR","printed_total":"3.783.000","notes":null,"lines":[{"code":null,"item_text":"Lampu LED 9 Watt putih","qty":"50","unit":"pcs","unit_price":"22.000","line_total":"1.100.000","page":1,"box":[330,80,365,910]},{"code":null,"item_text":"LED Tube T8 18W 120cm","qty":"30","unit":"pcs","unit_price":"45.000","line_total":"1.530.000","page":1,"box":[370,80,405,910]},{"code":null,"item_text":"MCB 16A 1P","qty":"12","unit":"pcs","unit_price":"54.000","line_total":"648.000","page":1,"box":[410,80,445,910]},{"code":null,"item_text":"Isolasi hitam","qty":"20","unit":"rol","unit_price":"6.500","line_total":"130.000","page":1,"box":[450,80,485,910]},{"code":null,"item_text":"Fitting plafon E27","qty":"50","unit":"pcs","unit_price":"7.500","line_total":"375.000","page":1,"box":[490,80,525,910]}]}'::jsonb
) on conflict (id) do update set
  customer_name = excluded.customer_name,
  po_number = excluded.po_number,
  po_date = excluded.po_date,
  printed_total = excluded.printed_total,
  computed_total = excluded.computed_total,
  notes = excluded.notes,
  raw_extraction = excluded.raw_extraction;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000201', '00000000-0000-4000-8003-000000000002', 1, null, 'Lampu LED 9 Watt putih',
  '50', 'pcs', '22.000', '1.100.000',
  50, 'pcs', 22000, 1100000,
  '00000000-0000-4000-8001-000000000005', 'similarity', 0.94, 'matched',
  '[]'::jsonb, 1,
  '[330,80,365,910]'::jsonb,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000202', '00000000-0000-4000-8003-000000000002', 2, null, 'LED Tube T8 18W 120cm',
  '30', 'pcs', '45.000', '1.530.000',
  30, 'pcs', 45000, 1530000,
  '00000000-0000-4000-8001-000000000007', 'similarity', 0.95, 'error',
  '["Line total Rp1.530.000 ≠ 30 × Rp45.000 = Rp1.350.000. Two digits look swapped."]'::jsonb, 1,
  '[370,80,405,910]'::jsonb,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000203', '00000000-0000-4000-8003-000000000002', 3, null, 'MCB 16A 1P',
  '12', 'pcs', '54.000', '648.000',
  12, 'pcs', 54000, 648000,
  '00000000-0000-4000-8001-000000000013', 'similarity', 0.93, 'matched',
  '[]'::jsonb, 1,
  '[410,80,445,910]'::jsonb,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000204', '00000000-0000-4000-8003-000000000002', 4, null, 'Isolasi hitam',
  '20', 'rol', '6.500', '130.000',
  20, 'roll', 6500, 130000,
  '00000000-0000-4000-8001-000000000017', 'similarity', 0.92, 'matched',
  '["Unit normalised: rol = roll"]'::jsonb, 1,
  '[450,80,485,910]'::jsonb,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000205', '00000000-0000-4000-8003-000000000002', 5, null, 'Fitting plafon E27',
  '50', 'pcs', '7.500', '375.000',
  50, 'pcs', 7500, 375000,
  '00000000-0000-4000-8001-000000000018', 'similarity', 0.95, 'matched',
  '[]'::jsonb, 1,
  '[490,80,525,910]'::jsonb,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;

insert into public.orders (
  id, mode, session_id, import_id, source_type, source_label, customer_key, customer_name,
  po_number, po_date, printed_total, computed_total, notes, status, confirmation_lang, raw_extraction
) values (
  '00000000-0000-4000-8003-000000000003', 'sample', 'sample', null, 'photo', 'Sample 3',
  'toko sumber listrik', 'Toko Sumber Listrik', null, '2026-11-15',
  null, 1846000, null, 'draft',
  'id', '{"customer_name":"Toko Sumber Listrik","po_number":null,"po_date":"15/11","currency":"IDR","printed_total":null,"notes":null,"lines":[{"code":null,"item_text":"Kabel NYA 1,5","qty":"5","unit":"rol","unit_price":null,"line_total":null,"page":1,"box":[240,120,300,840]},{"code":null,"item_text":"Klem pipa 20","qty":"2","unit":"dus","unit_price":null,"line_total":null,"page":1,"box":[315,120,375,840]},{"code":null,"item_text":"Saklar ganda","qty":null,"unit":null,"unit_price":null,"line_total":null,"page":1,"box":[390,120,450,840]},{"code":null,"item_text":"Fisher S6","qty":"3","unit":"dus","unit_price":null,"line_total":null,"page":1,"box":[465,120,525,840]},{"code":null,"item_text":"Lampu 12W","qty":"2","unit":"lusin","unit_price":null,"line_total":null,"page":1,"box":[540,120,600,840]}]}'::jsonb
) on conflict (id) do update set
  customer_name = excluded.customer_name,
  po_number = excluded.po_number,
  po_date = excluded.po_date,
  printed_total = excluded.printed_total,
  computed_total = excluded.computed_total,
  notes = excluded.notes,
  raw_extraction = excluded.raw_extraction;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000301', '00000000-0000-4000-8003-000000000003', 1, null, 'Kabel NYA 1,5',
  '5', 'rol', null, null,
  5, 'roll', 210000, 1050000,
  '00000000-0000-4000-8001-000000000004', 'similarity', 0.91, 'matched',
  '["Price from catalogue"]'::jsonb, 1,
  '[240,120,300,840]'::jsonb,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000302', '00000000-0000-4000-8003-000000000003', 2, null, 'Klem pipa 20',
  '2', 'dus', null, null,
  2, 'box', 35000, 70000,
  '00000000-0000-4000-8001-000000000016', 'similarity', 0.92, 'matched',
  '["dus = box","Price from catalogue"]'::jsonb, 1,
  '[315,120,375,840]'::jsonb,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000303', '00000000-0000-4000-8003-000000000003', 3, null, 'Saklar ganda',
  null, null, null, null,
  null, 'pcs', 24000, null,
  '00000000-0000-4000-8001-000000000009', 'similarity', 0.94, 'unsure',
  '["Quantity is unreadable. Please type it or mark Ask customer."]'::jsonb, 1,
  '[390,120,450,840]'::jsonb,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000304', '00000000-0000-4000-8003-000000000003', 4, null, 'Fisher S6',
  '3', 'dus', null, null,
  3, 'box', 18000, 54000,
  '00000000-0000-4000-8001-000000000019', 'similarity', 0.93, 'matched',
  '["dus = box","Price from catalogue"]'::jsonb, 1,
  '[465,120,525,840]'::jsonb,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000305', '00000000-0000-4000-8003-000000000003', 5, null, 'Lampu 12W',
  '2', 'lusin', null, null,
  24, 'pcs', 28000, 672000,
  '00000000-0000-4000-8001-000000000006', 'similarity', 0.89, 'unsure',
  '["2 lusin → 24 pcs. Confirm unit."]'::jsonb, 1,
  '[540,120,600,840]'::jsonb,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;

insert into public.orders (
  id, mode, session_id, import_id, source_type, source_label, customer_key, customer_name,
  po_number, po_date, printed_total, computed_total, notes, status, confirmation_lang, raw_extraction
) values (
  '00000000-0000-4000-8003-000000000004', 'sample', 'sample', null, 'whatsapp_text', 'Sample 4',
  'toko budi elektrik', 'Toko Budi Elektrik', null, '2026-11-16',
  null, 6125000, 'tolong kirim besok ya, makasih', 'draft',
  'id', '{"customer_name":"Toko Budi Elektrik","po_number":null,"po_date":"16 Nov 2026","currency":"IDR","printed_total":null,"notes":"tolong kirim besok ya, makasih","raw_text":"Pagi pak, mau order ya\nkabel nym 2x1.5 5 rol\nnym 3x2,5 2 rol\nmcb 10a 10 bh\nstop kontak arde 20 pcs\nlampu led 9w 3 dus\ntolong kirim besok ya, makasih","lines":[{"code":null,"item_text":"kabel nym 2x1.5","qty":"5","unit":"rol","unit_price":null,"line_total":null,"page":1,"box":null},{"code":null,"item_text":"nym 3x2,5","qty":"2","unit":"rol","unit_price":null,"line_total":null,"page":1,"box":null},{"code":null,"item_text":"mcb 10a","qty":"10","unit":"bh","unit_price":null,"line_total":null,"page":1,"box":null},{"code":null,"item_text":"stop kontak arde","qty":"20","unit":"pcs","unit_price":null,"line_total":null,"page":1,"box":null},{"code":null,"item_text":"lampu led 9w","qty":"3","unit":"dus","unit_price":null,"line_total":null,"page":1,"box":null}]}'::jsonb
) on conflict (id) do update set
  customer_name = excluded.customer_name,
  po_number = excluded.po_number,
  po_date = excluded.po_date,
  printed_total = excluded.printed_total,
  computed_total = excluded.computed_total,
  notes = excluded.notes,
  raw_extraction = excluded.raw_extraction;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000401', '00000000-0000-4000-8003-000000000004', 1, null, 'kabel nym 2x1.5',
  '5', 'rol', null, null,
  5, 'roll', 485000, 2425000,
  '00000000-0000-4000-8001-000000000001', 'similarity', 0.78, 'unsure',
  '["Close to CBL-NYM-225 and CBL-NYA-150 too. Confirm product."]'::jsonb, 1,
  null,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000402', '00000000-0000-4000-8003-000000000004', 2, null, 'nym 3x2,5',
  '2', 'rol', null, null,
  2, 'roll', 1050000, 2100000,
  '00000000-0000-4000-8001-000000000003', 'similarity', 0.81, 'unsure',
  '["Short text. Also close to CBL-NYM-225."]'::jsonb, 1,
  null,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000403', '00000000-0000-4000-8003-000000000004', 3, null, 'mcb 10a',
  '10', 'bh', null, null,
  10, 'pcs', 52000, 520000,
  '00000000-0000-4000-8001-000000000012', 'similarity', 0.93, 'matched',
  '["bh read as pcs"]'::jsonb, 1,
  null,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000404', '00000000-0000-4000-8003-000000000004', 4, null, 'stop kontak arde',
  '20', 'pcs', null, null,
  20, 'pcs', 21000, 420000,
  '00000000-0000-4000-8001-000000000010', 'similarity', 0.95, 'matched',
  '[]'::jsonb, 1,
  null,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000405', '00000000-0000-4000-8003-000000000004', 5, null, 'lampu led 9w',
  '3', 'dus', null, null,
  30, 'pcs', 22000, 660000,
  '00000000-0000-4000-8001-000000000005', 'similarity', 0.88, 'unsure',
  '["3 dus → 30 pcs (1 box = 10 pcs). Confirm unit."]'::jsonb, 1,
  null,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;

insert into public.orders (
  id, mode, session_id, import_id, source_type, source_label, customer_key, customer_name,
  po_number, po_date, printed_total, computed_total, notes, status, confirmation_lang, raw_extraction
) values (
  '00000000-0000-4000-8003-000000000005', 'sample', 'sample', null, 'whatsapp_text', 'Sample 5',
  'toko budi elektrik', 'Toko Budi Elektrik', null, '2026-11-23',
  null, 7847000, null, 'draft',
  'id', '{"customer_name":"Toko Budi Elektrik","po_number":null,"po_date":"23 Nov 2026","currency":"IDR","printed_total":null,"notes":null,"raw_text":"pak order lagi ya\nkabel nym 2x1.5 8 rol\nnym 3x2,5 3 rol\nlampu led 9w 2 dus\nmcb 10a 6 bh\nisolasi 10 rol","lines":[{"code":null,"item_text":"kabel nym 2x1.5","qty":"8","unit":"rol","unit_price":null,"line_total":null,"page":1,"box":null},{"code":null,"item_text":"nym 3x2,5","qty":"3","unit":"rol","unit_price":null,"line_total":null,"page":1,"box":null},{"code":null,"item_text":"lampu led 9w","qty":"2","unit":"dus","unit_price":null,"line_total":null,"page":1,"box":null},{"code":null,"item_text":"mcb 10a","qty":"6","unit":"bh","unit_price":null,"line_total":null,"page":1,"box":null},{"code":null,"item_text":"isolasi","qty":"10","unit":"rol","unit_price":null,"line_total":null,"page":1,"box":null}]}'::jsonb
) on conflict (id) do update set
  customer_name = excluded.customer_name,
  po_number = excluded.po_number,
  po_date = excluded.po_date,
  printed_total = excluded.printed_total,
  computed_total = excluded.computed_total,
  notes = excluded.notes,
  raw_extraction = excluded.raw_extraction;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000501', '00000000-0000-4000-8003-000000000005', 1, null, 'kabel nym 2x1.5',
  '8', 'rol', null, null,
  8, 'roll', 485000, 3880000,
  '00000000-0000-4000-8001-000000000001', 'similarity', 0.78, 'unsure',
  '["Confirm Sample 4 first, then come back."]'::jsonb, 1,
  null,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000502', '00000000-0000-4000-8003-000000000005', 2, null, 'nym 3x2,5',
  '3', 'rol', null, null,
  3, 'roll', 1050000, 3150000,
  '00000000-0000-4000-8001-000000000003', 'similarity', 0.81, 'unsure',
  '["Confirm Sample 4 first, then come back."]'::jsonb, 1,
  null,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000503', '00000000-0000-4000-8003-000000000005', 3, null, 'lampu led 9w',
  '2', 'dus', null, null,
  20, 'pcs', 22000, 440000,
  '00000000-0000-4000-8001-000000000005', 'similarity', 0.88, 'unsure',
  '["2 dus → 20 pcs (1 box = 10 pcs). Confirm Sample 4 first."]'::jsonb, 1,
  null,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000504', '00000000-0000-4000-8003-000000000005', 4, null, 'mcb 10a',
  '6', 'bh', null, null,
  6, 'pcs', 52000, 312000,
  '00000000-0000-4000-8001-000000000012', 'similarity', 0.93, 'matched',
  '["bh read as pcs"]'::jsonb, 1,
  null,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;
insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  '00000000-0000-4000-8004-000000000505', '00000000-0000-4000-8003-000000000005', 5, null, 'isolasi',
  '10', 'rol', null, null,
  10, 'roll', 6500, 65000,
  '00000000-0000-4000-8001-000000000017', 'similarity', 0.91, 'matched',
  '["rol read as roll"]'::jsonb, 1,
  null,
  false, false, null
) on conflict (order_id, line_no) do update set
  raw_item_text = excluded.raw_item_text,
  qty = excluded.qty,
  unit = excluded.unit,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  product_id = excluded.product_id,
  match_layer = excluded.match_layer,
  match_score = excluded.match_score,
  state = excluded.state,
  reasons = excluded.reasons;

commit;
