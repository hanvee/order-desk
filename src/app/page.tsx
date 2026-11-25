import Link from 'next/link';
import {
  CameraIcon,
  ChatIcon,
  ChevronRightIcon,
  FileIcon,
  PlusIcon,
} from '@/components/Icons';
import { getOrdersData, type SampleOrder } from '@/lib/data';
import { formatIdr } from '@/lib/format';
import type { LineState, SourceType } from '@/lib/supabase/types';

export const dynamic = 'force-dynamic';

const SOURCE_LABELS: Record<SourceType, string> = {
  typed_pdf: 'Typed PDF',
  scanned_pdf: 'Scanned PDF',
  photo: 'Photo',
  whatsapp_text: 'WhatsApp text',
};

function SourceIcon({ type }: { type: SourceType }) {
  if (type === 'photo') return <CameraIcon className="i t4" />;
  if (type === 'whatsapp_text') return <ChatIcon className="i t4" />;
  return <FileIcon className="i t4" />;
}

const STATE_CLASS: Record<LineState, string> = {
  matched: 'ok',
  unsure: 'un',
  error: 'er',
  ask_customer: 'ask',
};

function summarizeStates(order: SampleOrder) {
  const counts: Record<LineState, number> = {
    matched: 0,
    unsure: 0,
    error: 0,
    ask_customer: 0,
  };
  for (const line of order.lines) {
    counts[line.state] += 1;
  }
  const pills: Array<{ state: LineState; label: string; cls: string }> = [];
  if (counts.matched > 0) {
    pills.push({
      state: 'matched',
      label: `${counts.matched} Matched`,
      cls: STATE_CLASS.matched,
    });
  }
  if (counts.unsure > 0) {
    pills.push({
      state: 'unsure',
      label: `${counts.unsure} Unsure`,
      cls: STATE_CLASS.unsure,
    });
  }
  if (counts.error > 0) {
    pills.push({
      state: 'error',
      label: `${counts.error} Error`,
      cls: STATE_CLASS.error,
    });
  }
  if (counts.ask_customer > 0) {
    pills.push({
      state: 'ask_customer',
      label: `${counts.ask_customer} Ask customer`,
      cls: STATE_CLASS.ask_customer,
    });
  }
  return pills;
}

export default async function OrdersPage() {
  const { orders } = await getOrdersData();

  return (
    <div className="lst">
      <div className="ph">
        <div>
          <h1>Orders</h1>
          <div className="meta">Open a sample to see how review works.</div>
        </div>
        <div className="acts">
          <span className="btn pri" aria-disabled="true">
            <PlusIcon className="i" />
            New order
          </span>
        </div>
      </div>

      <div className="card">
        <div className="bar">
          <div className="chips">
            <span className="chip on">
              Samples<span className="n">{orders.length}</span>
            </span>
            <span className="chip">
              Your orders<span className="n">0</span>
            </span>
          </div>
        </div>

        <div className="li th orders">
          <div>Customer</div>
          <div>Source</div>
          <div>Status</div>
          <div className="num">Total</div>
          <div />
        </div>

        {orders.map((order) => {
          const pills = summarizeStates(order);
          const displayTotal = order.printed_total ?? order.computed_total;
          return (
            <Link
              key={order.id}
              href={`/orders/${order.id}`}
              className="li orders"
            >
              <div>
                <div className="b">{order.customer_name}</div>
                <div className="sub">{order.subtitle}</div>
              </div>
              <div className="row t2 s14">
                <SourceIcon type={order.source_type} />
                {SOURCE_LABELS[order.source_type]}
              </div>
              <div className="row" style={{ gap: 8 }}>
                {pills.map((pill) => (
                  <span key={pill.state} className={`st ${pill.cls}`}>
                    <i />
                    {pill.label}
                  </span>
                ))}
              </div>
              <div className="num b">{formatIdr(displayTotal)}</div>
              <span className="chev">
                <ChevronRightIcon className="i" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
