'use client';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase/client';
export function DeleteSearch({ id }: { id: string }) {
  const r = useRouter();
  return <button className="text-sm text-red-600 underline" onClick={async () => { await supabaseBrowser().from('searches').delete().eq('id', id); r.refresh(); }}>Delete</button>;
}
