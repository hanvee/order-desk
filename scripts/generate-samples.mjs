import fs from 'node:fs';
import path from 'node:path';
import * as XLSX from 'xlsx';

const root = process.cwd();
const catalogue = JSON.parse(fs.readFileSync(path.join(root, 'src/data/catalogue.json'), 'utf8'));
const samples = JSON.parse(fs.readFileSync(path.join(root, 'src/data/samples.json'), 'utf8'));

const outDir = path.join(root, 'public/samples');
fs.mkdirSync(outDir, { recursive: true });

function formatIdrPlain(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function sqlStr(val) {
  if (val === null || val === undefined) return 'null';
  return `'${String(val).replace(/'/g, "''")}'`;
}

function sqlNum(val) {
  if (val === null || val === undefined) return 'null';
  return String(val);
}

// 1. Generate contoh-daftar-barang.xlsx (19 products, Indonesian headers + title row)
const goodRows = [
  ['PT Terang Contoh Elektrik — Daftar Barang (Contoh fiktif / Fictional sample)'],
  ['Tanggal ekspor: 20 Nov 2026 | Harga dalam IDR sebelum PPN'],
  ['Kode Barang', 'Nama Barang', 'Satuan', 'Isi per Kemasan', 'Harga Jual'],
  ...catalogue.products.map((p) => [
    p.sku,
    p.name,
    p.sell_unit,
    p.pack_size ?? '',
    `Rp${formatIdrPlain(p.price_idr)}`,
  ]),
];

const wbGood = XLSX.utils.book_new();
const wsGood = XLSX.utils.aoa_to_sheet(goodRows);
wsGood['!cols'] = [{ wch: 15 }, { wch: 36 }, { wch: 10 }, { wch: 16 }, { wch: 16 }];
XLSX.utils.book_append_sheet(wbGood, wsGood, 'Daftar Barang');
const xlsxBuf = XLSX.write(wbGood, { type: 'buffer', bookType: 'xlsx' });
fs.writeFileSync(path.join(outDir, 'contoh-daftar-barang.xlsx'), xlsxBuf);

// 2. Generate contoh-daftar-barang-salah.csv (3 planted mistakes: duplicate SKU, empty name, "1.1OO.000")
const badProducts = catalogue.products.map((p) => ({ ...p }));
// Mistake 1: duplicate SKU (row with MCB-1P-06 becomes MCB-1P-10)
badProducts[10].sku = 'MCB-1P-10';
// Mistake 2: empty product name (row with SKT-2G)
badProducts[8].name = '';
// Mistake 3: price written "1.1OO.000" with letter O instead of zero (row with CBL-NYM-325)
const badRows = [
  ['PT Terang Contoh Elektrik — Daftar Barang (Contoh fiktif / Fictional sample)', '', '', '', ''],
  ['Kode Barang', 'Nama Barang', 'Satuan', 'Isi per Kemasan', 'Harga Jual'],
  ...badProducts.map((p) => [
    p.sku,
    p.name,
    p.sell_unit,
    p.pack_size ?? '',
    p.sku === 'CBL-NYM-325' ? '1.1OO.000' : `Rp${formatIdrPlain(p.price_idr)}`,
  ]),
];
const wsBad = XLSX.utils.aoa_to_sheet(badRows);
const csvBad = XLSX.utils.sheet_to_csv(wsBad);
fs.writeFileSync(path.join(outDir, 'contoh-daftar-barang-salah.csv'), csvBad, 'utf8');

// 3. Generate WhatsApp sample text files (Samples 4 & 5)
const s4 = samples.orders.find((o) => o.sample_number === 4);
const s5 = samples.orders.find((o) => o.sample_number === 5);

fs.writeFileSync(
  path.join(outDir, 'sample-4-toko-budi-whatsapp.txt'),
  `# Contoh fiktif / Fictional sample — Sample 4 (WhatsApp order)\n# Dari: Pak Budi, Toko Budi Elektrik — 16 Nov 2026, 08:12 WIB\n\n${s4.raw_extraction.raw_text}\n`,
  'utf8',
);

fs.writeFileSync(
  path.join(outDir, 'sample-5-toko-budi-repeat-whatsapp.txt'),
  `# Contoh fiktif / Fictional sample — Sample 5 (WhatsApp repeat order)\n# Dari: Pak Budi, Toko Budi Elektrik — 23 Nov 2026, 07:45 WIB\n\n${s5.raw_extraction.raw_text}\n`,
  'utf8',
);

// 4. Generate supabase/seed.sql from catalogue.json & samples.json
const lines = [];
lines.push('-- Order Desk Sample Mode seed (Contoh fiktif / Fictional sample)');
lines.push('-- Generated from src/data/catalogue.json and src/data/samples.json via scripts/generate-samples.mjs');
lines.push('begin;');
lines.push('');

// Business settings for Sample Mode (PT Terang Contoh Elektrik)
lines.push(`insert into public.business_settings (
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
  footer_note = excluded.footer_note;`);
lines.push('');

// 19 sample products (import_id = null, session_id = null)
for (const p of catalogue.products) {
  const searchText = [p.sku, p.name, p.sell_unit, p.pack_note].filter(Boolean).join(' ').toLowerCase();
  lines.push(`insert into public.products (
  id, import_id, session_id, sku, name, sell_unit, pack_size, pack_note, price_idr, search_text
) values (
  ${sqlStr(p.id)}, null, null, ${sqlStr(p.sku)}, ${sqlStr(p.name)}, ${sqlStr(p.sell_unit)}, ${sqlNum(p.pack_size)}, ${sqlStr(p.pack_note)}, ${p.price_idr}, ${sqlStr(searchText)}
) on conflict (sku) where import_id is null do update set
  name = excluded.name,
  sell_unit = excluded.sell_unit,
  pack_size = excluded.pack_size,
  pack_note = excluded.pack_note,
  price_idr = excluded.price_idr,
  search_text = excluded.search_text;`);
}
lines.push('');

// 4 sample customers
const seenCustomers = new Map();
for (const o of samples.orders) {
  if (!seenCustomers.has(o.customer_key)) {
    seenCustomers.set(o.customer_key, o.customer_name);
  }
}
let custIdx = 1;
for (const [key, name] of seenCustomers.entries()) {
  const cid = `00000000-0000-4000-8002-${String(custIdx).padStart(12, '0')}`;
  custIdx += 1;
  lines.push(`insert into public.customers (
  id, session_id, customer_key, display_name, erp_customer_ref
) values (
  ${sqlStr(cid)}, 'sample', ${sqlStr(key)}, ${sqlStr(name)}, ${sqlStr(name)}
) on conflict (session_id, customer_key) do update set
  display_name = excluded.display_name;`);
}
lines.push('');

// 5 sample orders + 26 order lines
for (const o of samples.orders) {
  lines.push(`insert into public.orders (
  id, mode, session_id, import_id, source_type, source_label, customer_key, customer_name,
  po_number, po_date, printed_total, computed_total, notes, status, confirmation_lang, raw_extraction
) values (
  ${sqlStr(o.id)}, 'sample', 'sample', null, ${sqlStr(o.source_type)}, ${sqlStr(o.source_label)},
  ${sqlStr(o.customer_key)}, ${sqlStr(o.customer_name)}, ${sqlStr(o.po_number)}, ${sqlStr(o.po_date)},
  ${sqlNum(o.printed_total)}, ${sqlNum(o.computed_total)}, ${sqlStr(o.notes)}, ${sqlStr(o.status)},
  'id', ${sqlStr(JSON.stringify(o.raw_extraction))}::jsonb
) on conflict (id) do update set
  customer_name = excluded.customer_name,
  po_number = excluded.po_number,
  po_date = excluded.po_date,
  printed_total = excluded.printed_total,
  computed_total = excluded.computed_total,
  notes = excluded.notes,
  raw_extraction = excluded.raw_extraction;`);

  for (const l of o.lines) {
    lines.push(`insert into public.order_lines (
  id, order_id, line_no, raw_code, raw_item_text, raw_qty, raw_unit, raw_unit_price, raw_line_total,
  qty, unit, unit_price, line_total, product_id, match_layer, match_score, state, reasons,
  source_page, source_box, approved, follow_up, follow_up_note
) values (
  ${sqlStr(l.id)}, ${sqlStr(o.id)}, ${l.line_no}, ${sqlStr(l.raw_code)}, ${sqlStr(l.raw_item_text)},
  ${sqlStr(l.raw_qty)}, ${sqlStr(l.raw_unit)}, ${sqlStr(l.raw_unit_price)}, ${sqlStr(l.raw_line_total)},
  ${sqlNum(l.qty)}, ${sqlStr(l.unit)}, ${sqlNum(l.unit_price)}, ${sqlNum(l.line_total)},
  ${sqlStr(l.product_id)}, ${sqlStr(l.match_layer)}, ${sqlNum(l.match_score)}, ${sqlStr(l.state)},
  ${sqlStr(JSON.stringify(l.reasons))}::jsonb, ${sqlNum(l.source_page)},
  ${l.source_box ? `${sqlStr(JSON.stringify(l.source_box))}::jsonb` : 'null'},
  ${l.approved ? 'true' : 'false'}, ${l.follow_up ? 'true' : 'false'}, ${sqlStr(l.follow_up_note)}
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
  reasons = excluded.reasons;`);
  }
  lines.push('');
}

lines.push('commit;');
fs.writeFileSync(path.join(root, 'supabase/seed.sql'), lines.join('\n') + '\n', 'utf8');
console.log('Generated sample xlsx, csv, txt files and supabase/seed.sql');
