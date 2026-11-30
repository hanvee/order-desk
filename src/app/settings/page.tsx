import { getSupabaseServerClient, isSupabaseConfigured } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function SettingsPage() {
  const supabaseReady = isSupabaseConfigured();
  let statusLabel = 'Not configured';
  let statusClass = 'un';
  let detail =
    'Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local.';

  if (supabaseReady) {
    const supabase = getSupabaseServerClient();
    if (supabase) {
      const { count, error } = await supabase
        .from('products')
        .select('id', { count: 'exact', head: true })
        .is('import_id', null);

      if (error) {
        statusLabel = 'Unreachable';
        statusClass = 'er';
        detail = error.message;
      } else {
        statusLabel = 'Connected';
        statusClass = 'ok';
        detail = `${count ?? 0} sample products reachable from Supabase.`;
      }
    }
  }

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
              {detail}
            </div>
          </div>
          <span className={`st ${statusClass}`}>
            <i />
            {statusLabel}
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
