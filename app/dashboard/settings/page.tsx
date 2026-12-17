import { supabaseServer } from '@/lib/supabase/server';
import { SettingsForm } from './SettingsForm';
export const metadata = { title: 'Settings' };
export default async function Settings() {
  const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  const { data: p } = await sb.from('profiles').select('full_name,organization').eq('id', user!.id).maybeSingle();
  return (<div className="max-w-xl space-y-6"><h1 className="text-4xl">Settings</h1><SettingsForm id={user!.id} email={user!.email || ''} name={p?.full_name || ''} org={p?.organization || ''} /></div>);
}
