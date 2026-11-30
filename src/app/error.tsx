'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="lst" style={{ gap: 24 }}>
      <div className="ph">
        <div>
          <h1>Could not load data</h1>
          <div className="meta">{error.message}</div>
        </div>
      </div>
      <div className="card" style={{ padding: 24 }}>
        <div className="s14 t2" style={{ marginBottom: 16 }}>
          Check that NEXT_PUBLIC_SUPABASE_URL is the project origin only
          (https://xxxx.supabase.co, without /rest/v1), that the anon key is set
          in .env.local, and that migrations plus seed.sql have been run.
        </div>
        <button type="button" className="btn" onClick={reset}>
          Try again
        </button>
      </div>
    </div>
  );
}
