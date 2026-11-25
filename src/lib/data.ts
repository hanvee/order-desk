import catalogueJson from '@/data/catalogue.json';
import samplesJson from '@/data/samples.json';
import { getSupabaseServerClient } from './supabase/server';
import type { LineState, MatchLayer, SourceType } from './supabase/types';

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

export async function getProductsData(): Promise<{
  products: SampleProduct[];
  source: 'supabase' | 'local';
}> {
  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('id, sku, name, sell_unit, pack_size, pack_note, price_idr')
        .is('import_id', null)
        .order('id', { ascending: true });

      if (!error && data && data.length > 0) {
        return { products: data, source: 'supabase' };
      }
    } catch {
      // Fall back to static sample catalogue when local DB is not running yet
    }
  }

  return {
    products: catalogueJson.products,
    source: 'local',
  };
}

export async function getOrdersData(): Promise<{
  orders: SampleOrder[];
  source: 'supabase' | 'local';
}> {
  const localOrders = samplesJson.orders as SampleOrder[];
  const localById = new Map(localOrders.map((o) => [o.id, o]));
  const productById = new Map(catalogueJson.products.map((p) => [p.id, p]));

  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      const { data: orderRows, error: orderErr } = await supabase
        .from('orders')
        .select('*')
        .eq('mode', 'sample')
        .eq('session_id', 'sample')
        .order('id', { ascending: true });

      const { data: lineRows, error: lineErr } = await supabase
        .from('order_lines')
        .select('*')
        .order('line_no', { ascending: true });

      if (!orderErr && !lineErr && orderRows && orderRows.length > 0 && lineRows) {
        const linesByOrder = new Map<string, SampleOrderLine[]>();
        for (const l of lineRows) {
          const prod = l.product_id ? productById.get(l.product_id) : undefined;
          const list = linesByOrder.get(l.order_id) ?? [];
          list.push({
            id: l.id,
            line_no: l.line_no,
            raw_code: l.raw_code,
            raw_item_text: l.raw_item_text,
            raw_qty: l.raw_qty,
            raw_unit: l.raw_unit,
            raw_unit_price: l.raw_unit_price,
            raw_line_total: l.raw_line_total,
            qty: l.qty !== null ? Number(l.qty) : null,
            unit: l.unit,
            unit_price: l.unit_price,
            line_total: l.line_total,
            product_id: l.product_id,
            sku: prod?.sku ?? l.raw_code ?? null,
            product_name: prod?.name ?? null,
            match_layer: l.match_layer,
            match_score: l.match_score !== null ? Number(l.match_score) : null,
            state: l.state,
            reasons: Array.isArray(l.reasons) ? l.reasons : [],
            source_page: l.source_page,
            source_box: Array.isArray(l.source_box) ? l.source_box : null,
          });
          linesByOrder.set(l.order_id, list);
        }

        const mapped: SampleOrder[] = orderRows.map((o, idx) => {
          const fallback = localById.get(o.id);
          return {
            id: o.id,
            sample_number: fallback?.sample_number ?? idx + 1,
            source_label: o.source_label ?? `Sample ${idx + 1}`,
            subtitle: fallback?.subtitle ?? o.source_type,
            source_type: o.source_type,
            source_file: fallback?.source_file ?? '',
            customer_key: o.customer_key,
            customer_name: o.customer_name,
            po_number: o.po_number,
            po_date: o.po_date,
            printed_total: o.printed_total,
            computed_total: o.computed_total,
            notes: o.notes,
            status: o.status,
            lines: linesByOrder.get(o.id) ?? fallback?.lines ?? [],
          };
        });

        return { orders: mapped, source: 'supabase' };
      }
    } catch {
      // Fall back to static sample data when Supabase isn't configured yet
    }
  }

  return { orders: localOrders, source: 'local' };
}

export async function getOrderById(id: string): Promise<{
  order: SampleOrder | null;
  source: 'supabase' | 'local';
}> {
  const { orders, source } = await getOrdersData();
  return {
    order: orders.find((o) => o.id === id) ?? null,
    source,
  };
}
