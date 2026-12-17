import { supabaseServer } from '@/lib/supabase/server';
import { KeyManager } from './KeyManager';
export const metadata = { title: 'API keys' };
export default async function Keys() {
  const { data } = await supabaseServer().from('api_keys').select('id,name,prefix,last_used_at,created_at').eq('revoked', false).order('created_at', { ascending: false });
  return (<div className="max-w-3xl space-y-6"><h1 className="text-4xl">API keys</h1><p className="text-neutral-600">Send a key as <code className="bg-white px-1">Authorization: Bearer ss_…</code>. Keys are shown once.</p><KeyManager keys={data ?? []} /></div>);
}
