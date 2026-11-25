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
  if (type === 'photo') return <CameraIcon className="h-4 w-4 text-[#A1A1AA]" />;
  if (type === 'whatsapp_text') return <ChatIcon className="h-4 w-4 text-[#A1A1AA]" />;
  return <FileIcon className="h-4 w-4 text-[#A1A1AA]" />;
}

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
  const pills: Array<{ state: LineState; label: string; dotColor: string; textColor: string }> = [];
  if (counts.matched > 0) {
    pills.push({
      state: 'matched',
      label: `${counts.matched} Matched`,
      dotColor: 'bg-[#3E9B6B]',
      textColor: 'text-[#1F7A4D]',
    });
  }
  if (counts.unsure > 0) {
    pills.push({
      state: 'unsure',
      label: `${counts.unsure} Unsure`,
      dotColor: 'bg-[#C98A12]',
      textColor: 'text-[#8A5A00]',
    });
  }
  if (counts.error > 0) {
    pills.push({
      state: 'error',
      label: `${counts.error} Error`,
      dotColor: 'bg-[#D6453B]',
      textColor: 'text-[#B3261E]',
    });
  }
  if (counts.ask_customer > 0) {
    pills.push({
      state: 'ask_customer',
      label: `${counts.ask_customer} Ask customer`,
      dotColor: 'bg-[#7C66D1]',
      textColor: 'text-[#5B45B0]',
    });
  }
  return pills;
}

export default async function OrdersPage() {
  const { orders, source } = await getOrdersData();

  return (
    <div className="max-w-[1000px] mx-auto">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl leading-8 font-semibold tracking-[-0.01em] text-[#18181B]">
            Orders
          </h1>
          <p className="text-sm text-[#52525B] mt-1">
            Open a sample to inspect its extracted lines and source file.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs px-2.5 py-1 rounded-lg bg-[#F4F4F5] text-[#52525B]">
            {source === 'supabase' ? 'Supabase connected' : 'Local sample JSON'}
          </span>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#18181B] text-white text-[15px] font-medium hover:bg-[#27272A] transition-colors"
          >
            <PlusIcon className="h-4 w-4" />
            <span>Sample files</span>
          </Link>
        </div>
      </div>

      <div className="bg-white border border-[#E4E4E7] rounded-lg overflow-hidden">
        <div className="min-h-16 px-6 py-3 border-b border-[#E4E4E7] flex items-center justify-between gap-4">
          <div className="flex items-center gap-1">
            <span className="h-9 px-3 rounded-lg bg-[#F4F4F5] text-[#18181B] inline-flex items-center gap-2 text-[15px] font-medium">
              Samples
              <span className="min-w-6 h-6 px-2 rounded-lg bg-white text-[#18181B] text-[13px] font-semibold inline-grid place-items-center">
                {orders.length}
              </span>
            </span>
            <span className="h-9 px-3 rounded-lg text-[#52525B] inline-flex items-center gap-2 text-[15px] font-medium">
              Your orders
              <span className="min-w-6 h-6 px-2 rounded-lg bg-[#F4F4F5] text-[#52525B] text-[13px] font-semibold inline-grid place-items-center">
                0
              </span>
            </span>
          </div>
          <span className="text-xs text-[#52525B]">Contoh fiktif / Fictional sample</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#FAFAFA] border-b border-[#E4E4E7] text-sm font-medium text-[#52525B]">
                <th className="py-2.5 pl-6 pr-4 font-medium">Customer</th>
                <th className="py-2.5 px-4 font-medium">Source</th>
                <th className="py-2.5 px-4 font-medium">Status</th>
                <th className="py-2.5 pl-4 pr-6 font-medium text-right">Total</th>
                <th className="w-10 pr-4" aria-label="Open" />
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const pills = summarizeStates(order);
                const displayTotal = order.printed_total ?? order.computed_total;
                return (
                  <tr
                    key={order.id}
                    className="border-b last:border-b-0 border-[#E4E4E7] hover:bg-[#FAFAFA] transition-colors"
                  >
                    <td className="py-4 pl-6 pr-4 align-middle">
                      <Link
                        href={`/orders/${order.id}`}
                        className="block font-semibold text-[15px] text-[#18181B] hover:text-[#4F46E5]"
                      >
                        {order.customer_name}
                      </Link>
                      <div className="text-sm text-[#52525B]">{order.subtitle}</div>
                    </td>
                    <td className="py-4 px-4 align-middle whitespace-nowrap text-sm text-[#52525B]">
                      <span className="inline-flex items-center gap-2">
                        <SourceIcon type={order.source_type} />
                        {SOURCE_LABELS[order.source_type]}
                      </span>
                    </td>
                    <td className="py-4 px-4 align-middle whitespace-nowrap">
                      <div className="flex flex-wrap items-center gap-3 text-sm font-medium">
                        {pills.map((pill) => (
                          <span
                            key={pill.state}
                            className={`inline-flex items-center gap-2 ${pill.textColor}`}
                          >
                            <span className={`w-2 h-2 rounded-full ${pill.dotColor}`} />
                            {pill.label}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 pl-4 pr-6 align-middle text-right font-semibold text-[15px] mono-num whitespace-nowrap">
                      {formatIdr(displayTotal)}
                    </td>
                    <td className="py-4 pr-4 align-middle text-[#A1A1AA]">
                      <Link href={`/orders/${order.id}`} aria-label={`Open ${order.customer_name}`}>
                        <ChevronRightIcon className="h-4 w-4" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
