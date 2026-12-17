import { NextResponse } from 'next/server';
import { randomBytes } from 'crypto';
import { supabaseAdmin, supabaseServer } from '@/lib/supabase/server';
import { sha256 } from '@/lib/auth-api';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const { data: { user } } = await supabaseServer().auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { name } = await req.json().catch(() => ({}));
  const label = String(name || 'Default key').slice(0, 60);
  const admin = supabaseAdmin();
  const { count } = await admin.from('api_keys').select('id', { count: 'exact', head: true }).eq('user_id', user.id).eq('revoked', false);
  if ((count ?? 0) >= 10) return NextResponse.json({ error: 'Key limit reached (10).' }, { status: 400 });
  const key = 'ss_' + randomBytes(24).toString('base64url');
  const { error } = await admin.from('api_keys').insert({ user_id: user.id, name: label, prefix: key.slice(0, 8), key_hash: sha256(key) });
  if (error) return NextResponse.json({ error: 'Could not create key' }, { status: 500 });
  return NextResponse.json({ key }); // shown once
}

export async function DELETE(req: Request) {
  const { data: { user } } = await supabaseServer().auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await req.json().catch(() => ({}));
  await supabaseAdmin().from('api_keys').update({ revoked: true }).eq('id', id).eq('user_id', user.id);
  return NextResponse.json({ ok: true });
}
