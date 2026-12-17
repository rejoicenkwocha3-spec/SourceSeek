'use client';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase/client';
export function MarkRead() {
  const r = useRouter();
  return <button className="btn-gray" onClick={async () => { await supabaseBrowser().from('notifications').update({ read: true }).eq('read', false); r.refresh(); }}>Mark all read</button>;
}
