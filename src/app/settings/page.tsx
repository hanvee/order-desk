import { isSupabaseConfigured } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default function SettingsPage() {
  const supabaseReady = isSupabaseConfigured();

  return (
    <div className="lst">
      <div className="ph">
        <div>
          <h1>Settings</h1>
          <div className="meta">
            Built-in confirmation and invoice PDF template settings (Day 10, powered by @react-pdf/renderer).
          </div>
        </div>
      </div>

      <div className="card">
        <div className="file-row">
          <div>
            <div className="b s15">Supabase connection</div>
            <div className="s14 t2" style={{ marginTop: 2 }}>
              Reads sample catalogue and orders from Supabase when keys are set in .env.local.
            </div>
          </div>
          <span className={`st ${supabaseReady ? 'ok' : 'un'}`}>
            <i />
            {supabaseReady ? 'Configured' : 'Using local JSON fallback'}
          </span>
        </div>

        <div className="file-row">
          <div>
            <div className="b s15">PDF template schema</div>
            <div className="s14 t2" style={{ marginTop: 2 }}>
              business_settings table ready for logo upload, brand colour, and field toggles (SKU, unit, tax note, signature). No Canva integration in v1.
            </div>
          </div>
          <span className="tag">Day 10</span>
        </div>
      </div>
    </div>
  );
}
