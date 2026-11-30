import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeftIcon,
  ChevronRightIcon,
  EyeIcon,
  InfoIcon,
} from '@/components/Icons';
import { getOrderById } from '@/lib/data';
import { formatIdr, formatOrderDate } from '@/lib/format';
import type { LineState, SourceType } from '@/lib/supabase/types';

export const dynamic = 'force-dynamic';

const SOURCE_LABELS: Record<SourceType, string> = {
  typed_pdf: 'Typed PDF',
  scanned_pdf: 'Scanned PDF',
  photo: 'Photo',
  whatsapp_text: 'WhatsApp text',
};

const STATE_UI: Record<LineState, { label: string; cls: string; marker: string }> = {
  matched: { label: 'Matched', cls: 'ok', marker: '' },
  unsure: { label: 'Unsure', cls: 'un', marker: ' m un' },
  error: { label: 'Error', cls: 'er', marker: ' m er' },
  ask_customer: { label: 'Ask customer', cls: 'ask', marker: ' m ask' },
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
  const askCount = order.lines.filter((l) => l.state === 'ask_customer').length;
  const matchedCount = order.lines.filter((l) => l.state === 'matched').length;
  const blockedCount = unsureCount + errorCount + askCount;
  const canApprove = blockedCount === 0;
  const totalMismatch =
    order.printed_total !== null &&
    order.computed_total !== null &&
    order.printed_total !== order.computed_total;

  const metaParts = [
    SOURCE_LABELS[order.source_type],
    formatOrderDate(order.po_date),
  ];
  if (order.po_number) metaParts.push(`PO ${order.po_number}`);
  const meta = metaParts.join(', ');
  const note = order.notes ? `Note: ${order.notes}` : null;

  return (
    <div className="lst">
      <div className="ph">
        <div>
          <Link href="/" className="crumb">
            <ArrowLeftIcon className="i" />
            Orders
          </Link>
          <h1>{order.customer_name}</h1>
          <div className="meta">
            {meta}
            {note ? `. ${note}` : ''}
          </div>
        </div>
        <div className="acts">
          {!canApprove ? (
            <span className="t2 s14 hint">
              Check {blockedCount} line{blockedCount === 1 ? '' : 's'} first
            </span>
          ) : null}
          {order.source_file ? (
            <a
              href={order.source_file}
              target="_blank"
              rel="noreferrer"
              className="btn out"
            >
              <EyeIcon className="i" />
              View source
            </a>
          ) : null}
          <span className={canApprove ? 'btn pri' : 'btn dis'}>Approve order</span>
        </div>
      </div>

      {totalMismatch ? (
        <div className="note m er" style={{ marginBottom: 16 }}>
          <p className="s14 tx-er" style={{ fontWeight: 500 }}>
            Printed total {formatIdr(order.printed_total)}. Computed total{' '}
            {formatIdr(order.computed_total)}. Difference{' '}
            {formatIdr(Math.abs((order.printed_total ?? 0) - (order.computed_total ?? 0)))}.
            Check with the customer.
          </p>
        </div>
      ) : null}

      <div className="card">
        <div className="bar">
          <div className="chips">
            <span className="chip on">
              All<span className="n">{order.lines.length}</span>
            </span>
            {unsureCount > 0 ? (
              <span className="chip">
                Unsure<span className="n">{unsureCount}</span>
              </span>
            ) : null}
            {errorCount > 0 ? (
              <span className="chip">
                Error<span className="n">{errorCount}</span>
              </span>
            ) : null}
            {askCount > 0 ? (
              <span className="chip">
                Ask customer<span className="n">{askCount}</span>
              </span>
            ) : null}
            {matchedCount > 0 ? (
              <span className="chip">
                Matched<span className="n">{matchedCount}</span>
              </span>
            ) : null}
          </div>
          <div className="tot">
            <span className="t2 s14">Total before PPN</span>
            <div>
              <div className="big">{formatIdr(order.computed_total)}</div>
            </div>
          </div>
        </div>

        {order.lines.map((line) => {
          const ui = STATE_UI[line.state];
          const wrote = [line.raw_item_text, line.raw_qty, line.raw_unit]
            .filter(Boolean)
            .join(' ');
          return (
            <div key={line.id} className={`li${ui.marker}`}>
              <div>
                <div className="b">{line.product_name ?? line.raw_item_text}</div>
                <div className="sub">Customer wrote: {wrote}</div>
                {line.reasons[0] ? (
                  <div className={`sub${line.state === 'error' ? ' tx-er' : ''}`}>
                    {line.reasons[0]}
                  </div>
                ) : null}
              </div>
              <div className="num">
                {line.qty !== null ? `${line.qty} ${line.unit ?? ''}`.trim() : '?'}
              </div>
              <div className={`num b${line.state === 'error' ? ' tx-er' : ''}`}>
                {formatIdr(line.line_total)}
              </div>
              <div>
                <span className={`st ${ui.cls}`}>
                  <i />
                  {ui.label}
                </span>
              </div>
              <span className="chev">
                <ChevronRightIcon className="i" />
              </span>
            </div>
          );
        })}

        {!canApprove ? (
          <div className="hint-row">
            <InfoIcon className="i" />
            Open a line to check it. Approve unlocks when no line needs a check.
          </div>
        ) : null}
      </div>
    </div>
  );
}
