import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeftIcon, DownloadIcon } from '@/components/Icons';
import { getOrderById } from '@/lib/data';
import { formatIdr, formatOrderDate } from '@/lib/format';
import type { LineState } from '@/lib/supabase/types';

export const dynamic = 'force-dynamic';

const STATE_UI: Record<LineState, { label: string; dot: string; text: string; marker: string }> = {
  matched: {
    label: 'Matched',
    dot: 'bg-[#3E9B6B]',
    text: 'text-[#1F7A4D]',
    marker: '',
  },
  unsure: {
    label: 'Unsure',
    dot: 'bg-[#C98A12]',
    text: 'text-[#8A5A00]',
    marker: 'row-marker row-marker-unsure',
  },
  error: {
    label: 'Error',
    dot: 'bg-[#D6453B]',
    text: 'text-[#B3261E]',
    marker: 'row-marker row-marker-error',
  },
  ask_customer: {
    label: 'Ask customer',
    dot: 'bg-[#7C66D1]',
    text: 'text-[#5B45B0]',
    marker: 'row-marker row-marker-ask',
  },
};

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { order } = await getOrderById(id);

  if (!order) {
    notFound();
  }

  const unsureCount = order.lines.filter((l) => l.state === 'unsure').length;
  const errorCount = order.lines.filter((l) => l.state === 'error').length;
  const matchedCount = order.lines.filter((l) => l.state === 'matched').length;

  return (
    <div className="max-w-[1000px] mx-auto">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#52525B] hover:text-[#18181B] mb-2"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>Orders</span>
          </Link>
          <h1 className="text-2xl leading-8 font-semibold tracking-[-0.01em] text-[#18181B]">
            {order.customer_name}
          </h1>
          <p className="text-sm text-[#52525B] mt-1">
            {order.source_label} · {formatOrderDate(order.po_date)}
            {order.po_number ? ` · PO ${order.po_number}` : ''}
            {order.notes ? ` · Note: ${order.notes}` : ''}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {order.source_file ? (
            <a
              href={order.source_file}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-white border border-[#E4E4E7] text-sm font-medium text-[#18181B] hover:bg-[#FAFAFA]"
            >
              <DownloadIcon className="h-4 w-4" />
              <span>Open source file</span>
            </a>
          ) : null}
        </div>
      </div>

      {order.printed_total !== null &&
      order.computed_total !== null &&
      order.printed_total !== order.computed_total ? (
        <div className="mb-4 bg-white border border-[#E4E4E7] rounded-lg px-6 py-4 row-marker row-marker-error flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-[#B3261E] font-medium">
            Printed total {formatIdr(order.printed_total)}. Computed total{' '}
            {formatIdr(order.computed_total)}. Difference{' '}
            {formatIdr(Math.abs(order.printed_total - order.computed_total))}. Check with the customer.
          </p>
        </div>
      ) : null}

      <div className="bg-white border border-[#E4E4E7] rounded-lg overflow-hidden">
        <div className="min-h-16 px-6 py-3 border-b border-[#E4E4E7] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1">
            <span className="h-9 px-3 rounded-lg bg-[#F4F4F5] text-[#18181B] inline-flex items-center gap-2 text-sm font-medium">
              All
              <span className="min-w-6 h-6 px-2 rounded-lg bg-white text-[#18181B] text-[13px] font-semibold inline-grid place-items-center">
                {order.lines.length}
              </span>
            </span>
            {unsureCount > 0 ? (
              <span className="h-9 px-3 rounded-lg text-[#52525B] inline-flex items-center gap-2 text-sm font-medium">
                Unsure
                <span className="min-w-6 h-6 px-2 rounded-lg bg-[#F4F4F5] text-[#52525B] text-[13px] font-semibold inline-grid place-items-center">
                  {unsureCount}
                </span>
              </span>
            ) : null}
            {errorCount > 0 ? (
              <span className="h-9 px-3 rounded-lg text-[#52525B] inline-flex items-center gap-2 text-sm font-medium">
                Error
                <span className="min-w-6 h-6 px-2 rounded-lg bg-[#F4F4F5] text-[#52525B] text-[13px] font-semibold inline-grid place-items-center">
                  {errorCount}
                </span>
              </span>
            ) : null}
            <span className="h-9 px-3 rounded-lg text-[#52525B] inline-flex items-center gap-2 text-sm font-medium">
              Matched
              <span className="min-w-6 h-6 px-2 rounded-lg bg-[#F4F4F5] text-[#52525B] text-[13px] font-semibold inline-grid place-items-center">
                {matchedCount}
              </span>
            </span>
          </div>

          <div className="text-right flex items-baseline gap-3">
            <span className="text-sm text-[#52525B]">Total before PPN</span>
            <span className="text-xl font-semibold mono-num text-[#18181B]">
              {formatIdr(order.computed_total)}
            </span>
          </div>
        </div>

        <div className="divide-y divide-[#E4E4E7]">
          {order.lines.map((line) => {
            const ui = STATE_UI[line.state];
            return (
              <div
                key={line.id}
                className={`px-6 py-4 grid grid-cols-1 md:grid-cols-[1fr_104px_144px_140px] items-center gap-3 ${ui.marker}`}
              >
                <div>
                  <div className="font-semibold text-[15px] text-[#18181B]">
                    {line.product_name ?? line.raw_item_text}
                    {line.sku ? (
                      <span className="ml-2 text-xs font-normal mono-num text-[#52525B]">
                        {line.sku}
                      </span>
                    ) : null}
                  </div>
                  <div className="text-sm text-[#52525B] mt-0.5">
                    Customer wrote: {line.raw_item_text}
                    {line.raw_qty ? ` · ${line.raw_qty}` : ''}
                    {line.raw_unit ? ` ${line.raw_unit}` : ''}
                  </div>
                  {line.reasons.length > 0 ? (
                    <div className={`text-[13px] mt-1 font-medium ${ui.text}`}>
                      {line.reasons.join(' ')}
                    </div>
                  ) : null}
                </div>

                <div className="md:text-right text-sm text-[#18181B] mono-num">
                  {line.qty !== null ? `${line.qty} ${line.unit ?? ''}` : '?'}
                </div>

                <div
                  className={`md:text-right text-[15px] font-semibold mono-num ${
                    line.state === 'error' ? 'text-[#B3261E]' : 'text-[#18181B]'
                  }`}
                >
                  {formatIdr(line.line_total)}
                </div>

                <div className="md:text-right">
                  <span className={`inline-flex items-center gap-2 text-sm font-medium ${ui.text}`}>
                    <span className={`w-2 h-2 rounded-full ${ui.dot}`} />
                    {ui.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="px-6 py-3 bg-[#FAFAFA] border-t border-[#E4E4E7] text-xs text-[#52525B]">
          Days 1 to 2 seeded preview (Contoh fiktif / Fictional sample). Interactive review, matching, and approval land in Days 4 to 9.
        </div>
      </div>
    </div>
  );
}
