import { isSupabaseConfigured } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default function SettingsPage() {
  const supabaseReady = isSupabaseConfigured();

  return (
    <div className="max-w-[720px] mx-auto space-y-6">
      <div>
        <h1 className="text-2xl leading-8 font-semibold tracking-[-0.01em] text-[#18181B]">
          Settings
        </h1>
        <p className="text-sm text-[#52525B] mt-1">
          Built-in confirmation and invoice PDF template settings (Day 10, powered by @react-pdf/renderer).
        </p>
      </div>

      <div className="bg-white border border-[#E4E4E7] rounded-lg divide-y divide-[#E4E4E7]">
        <div className="px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-medium text-[#18181B]">Supabase connection</div>
            <div className="text-sm text-[#52525B]">
              Reads sample catalogue and orders from Supabase when keys are set in .env.local.
            </div>
          </div>
          <span
            className={`text-xs px-2.5 py-1 rounded-lg font-medium ${
              supabaseReady
                ? 'bg-[#EEF6F1] text-[#1F7A4D]'
                : 'bg-[#FBF4E4] text-[#8A5A00]'
            }`}
          >
            {supabaseReady ? 'Configured' : 'Using local JSON fallback'}
          </span>
        </div>

        <div className="px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-medium text-[#18181B]">PDF template schema</div>
            <div className="text-sm text-[#52525B]">
              business_settings table ready for logo upload, brand colour, and field toggles (SKU, unit, tax note, signature). No Canva integration in v1.
            </div>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-lg bg-[#F4F4F5] text-[#52525B] whitespace-nowrap">
            Day 10
          </span>
        </div>
      </div>
    </div>
  );
}
