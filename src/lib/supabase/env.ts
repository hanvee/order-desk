/**
 * Supabase's dashboard Data API page sometimes copies a URL that already
 * includes `/rest/v1`. The JS client appends `/rest/v1` itself, so that
 * path must be stripped or every request 404s (PostgREST PGRST125).
 */
export function getSupabaseUrl(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  if (!raw) return undefined;

  try {
    const url = new URL(raw);
    const path = url.pathname.replace(/\/+$/, '');
    if (path === '/rest/v1' || path === '') {
      return url.origin;
    }
    return `${url.origin}${path}`;
  } catch {
    return raw.replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '') || undefined;
  }
}

export function getSupabaseAnonKey(): string | undefined {
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  return key || undefined;
}

export function getSupabaseServiceRoleKey(): string | undefined {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  return key || undefined;
}
