import samplesJson from '@/data/samples.json';
import { applyMathChecksToOrder } from './math';
import { getSupabaseServerClient } from './supabase/server';
import type { LineState, MatchLayer, SourceType } from './supabase/types';

export class DataStoreError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = 'DataStoreError';
  }
}

export interface SampleProduct {
  id: string;
  sku: string;
  name: string;
  sell_unit: string;
  pack_size: number | null;
  pack_note: string | null;
  price_idr: number;
}

export interface SampleOrderLine {
  id: string;
  line_no: number;
  raw_code: string | null;
  raw_item_text: string;
  raw_qty: string | null;
  raw_unit: string | null;
  raw_unit_price: string | null;
  raw_line_total: string | null;
  qty: number | null;
  unit: string | null;
  unit_price: number | null;
  line_total: number | null;
  product_id: string | null;
  sku: string | null;
  product_name: string | null;
  match_layer: MatchLayer;
  match_score: number | null;
  state: LineState;
  reasons: string[];
  source_page: number | null;
  source_box: number[] | null;
}

export interface SampleOrder {
  id: string;
  sample_number: number;
  source_label: string;
  subtitle: string;
  source_type: SourceType;
  source_file: string;
  customer_key: string;
  customer_name: string;
  po_number: string | null;
  po_date: string | null;
  printed_total: number | null;
  computed_total: number | null;
  notes: string | null;
  status: 'draft' | 'approved';
  lines: SampleOrderLine[];
}

interface SamplePresentation {
  id: string;
  sample_number: number;
  subtitle: string;
  source_file: string;
}

const samplePresentationById = new Map(
  (samplesJson.orders as SamplePresentation[]).map((order) => [order.id, order]),
);

function requireClient() {
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    throw new DataStoreError(
      'Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local.',
    );
  }
  return supabase;
}

function throwQueryError(label: string, message: string | null): never {
  throw new DataStoreError(
    message
      ? `Could not load ${label} from Supabase: ${message}`
      : `Could not load ${label} from Supabase.`,
  );
}

export async function getProductsData(): Promise<{
  products: SampleProduct[];
  source: 'supabase';
}> {
  const supabase = requireClient();
  const { data, error } = await supabase
    .from('products')
    .select('id, sku, name, sell_unit, pack_size, pack_note, price_idr')
    .is('import_id', null)
    .order('id', { ascending: true });

  if (error) {
    throwQueryError('products', error.message);
  }
  if (!data || data.length === 0) {
    throw new DataStoreError(
      'No sample products found in Supabase. Run supabase/seed.sql in the SQL Editor.',
    );
  }

  return { products: data, source: 'supabase' };
}

export async function getOrdersData(): Promise<{
  orders: SampleOrder[];
  source: 'supabase';
}> {
  const supabase = requireClient();

  const { data: productRows, error: productErr } = await supabase
    .from('products')
    .select('id, sku, name')
    .is('import_id', null);

  if (productErr) {
    throwQueryError('products', productErr.message);
  }

  const { data: orderRows, error: orderErr } = await supabase
    .from('orders')
    .select('*')
    .eq('mode', 'sample')
    .eq('session_id', 'sample')
    .order('id', { ascending: true });

  if (orderErr) {
    throwQueryError('orders', orderErr.message);
  }

  const { data: lineRows, error: lineErr } = await supabase
    .from('order_lines')
    .select('*')
    .order('line_no', { ascending: true });

  if (lineErr) {
    throwQueryError('order lines', lineErr.message);
  }

  if (!orderRows || orderRows.length === 0) {
    throw new DataStoreError(
      'No sample orders found in Supabase. Run supabase/seed.sql in the SQL Editor.',
    );
  }

  const productById = new Map((productRows ?? []).map((product) => [product.id, product]));
  const linesByOrder = new Map<string, SampleOrderLine[]>();

  for (const line of lineRows ?? []) {
    const prod = line.product_id ? productById.get(line.product_id) : undefined;
    const list = linesByOrder.get(line.order_id) ?? [];
    list.push({
      id: line.id,
      line_no: line.line_no,
      raw_code: line.raw_code,
      raw_item_text: line.raw_item_text,
      raw_qty: line.raw_qty,
      raw_unit: line.raw_unit,
      raw_unit_price: line.raw_unit_price,
      raw_line_total: line.raw_line_total,
      qty: line.qty !== null ? Number(line.qty) : null,
      unit: line.unit,
      unit_price: line.unit_price,
      line_total: line.line_total,
      product_id: line.product_id,
      sku: prod?.sku ?? line.raw_code ?? null,
      product_name: prod?.name ?? null,
      match_layer: line.match_layer,
      match_score: line.match_score !== null ? Number(line.match_score) : null,
      state: line.state,
      reasons: Array.isArray(line.reasons) ? line.reasons : [],
      source_page: line.source_page,
      source_box: Array.isArray(line.source_box) ? line.source_box : null,
    });
    linesByOrder.set(line.order_id, list);
  }

  const orders: SampleOrder[] = orderRows.map((order, idx) => {
    const presentation = samplePresentationById.get(order.id);
    return applyMathChecksToOrder({
      id: order.id,
      sample_number: presentation?.sample_number ?? idx + 1,
      source_label: order.source_label ?? `Sample ${idx + 1}`,
      subtitle: presentation?.subtitle ?? order.source_type,
      source_type: order.source_type,
      source_file: presentation?.source_file ?? '',
      customer_key: order.customer_key,
      customer_name: order.customer_name,
      po_number: order.po_number,
      po_date: order.po_date,
      printed_total: order.printed_total,
      computed_total: order.computed_total,
      notes: order.notes,
      status: order.status,
      lines: linesByOrder.get(order.id) ?? [],
    });
  });

  return { orders, source: 'supabase' };
}

export async function getOrderById(id: string): Promise<{
  order: SampleOrder | null;
  source: 'supabase';
}> {
  const { orders, source } = await getOrdersData();
  return {
    order: orders.find((order) => order.id === id) ?? null,
    source,
  };
}
