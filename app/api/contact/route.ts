import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabaseAdmin } from '@/lib/supabase/server';

const Body = z.object({ name: z.string().max(100).optional(), email: z.string().email(), company: z.string().max(100).optional(), message: z.string().min(5).max(4000) });
export async function POST(req: Request) {
  const p = Body.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: 'Please provide a valid email and message.' }, { status: 400 });
  try {
    const { error } = await supabaseAdmin().from('contact_messages').insert(p.data);
    if (error) throw error;
  } catch { return NextResponse.json({ error: 'Could not send right now.' }, { status: 500 }); }
  return NextResponse.json({ ok: true });
}
