import { createHash } from 'crypto';
import { supabaseAdmin, supabaseServer } from '@/lib/supabase/server';

export const sha256 = (s: string) => createHash('sha256').update(s).digest('hex');

/** Resolve user from a Bearer API key (ss_...) or the Supabase session cookie. */
export async function resolveUser(req: Request): Promise<{ id: string; via: 'api' | 'dashboard' } | null> {
  const h = req.headers.get('authorization') || '';
  const m = h.match(/^Bearer\s+(ss_[A-Za-z0-9_-]{20,})$/);
  if (m) {
    const admin = supabaseAdmin();
    const { data } = await admin.from('api_keys').select('id,user_id').eq('key_hash', sha256(m[1])).eq('revoked', false).maybeSingle();
    if (!data) return null;
    await admin.from('api_keys').update({ last_used_at: new Date().toISOString() }).eq('id', data.id);
    return { id: data.user_id, via: 'api' };
  }
  const { data: { user } } = await supabaseServer().auth.getUser();
  return user ? { id: user.id, via: 'dashboard' } : null;
}
