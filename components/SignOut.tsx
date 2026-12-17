'use client';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase/client';
export function SignOut() {
  const r = useRouter();
  return <button className="text-sm text-neutral-600 underline" onClick={async () => { await supabaseBrowser().auth.signOut(); r.replace('/'); r.refresh(); }}>Sign out</button>;
}
