import { NextResponse } from 'next/server';
import { resolveUser } from '@/lib/auth-api';
import { runSearch, SearchError } from '@/lib/search';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export async function POST(req: Request) {
  const user = await resolveUser(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  let body: unknown; try { body = await req.json(); } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }); }
  try {
    return NextResponse.json(await runSearch(user.id, body, user.via));
  } catch (e) {
    const status = e instanceof SearchError ? e.status : 500;
    return NextResponse.json({ error: e instanceof SearchError ? e.message : 'Unexpected error' }, { status });
  }
}
