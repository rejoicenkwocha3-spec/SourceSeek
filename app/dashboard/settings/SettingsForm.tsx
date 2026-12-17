'use client';
import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
export function SettingsForm({ id, email, name, org }: { id: string; email: string; name: string; org: string }) {
  const [msg, setMsg] = useState(''); const sb = supabaseBrowser();
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget);
    const { error } = await sb.from('profiles').update({ full_name: String(f.get('name')), organization: String(f.get('org')) }).eq('id', id);
    setMsg(error ? error.message : 'Saved.');
  }
  async function pw(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const v = String(new FormData(e.currentTarget).get('pw'));
    if (v.length < 8) return setMsg('Password must be at least 8 characters.');
    const { error } = await sb.auth.updateUser({ password: v }); setMsg(error ? error.message : 'Password updated.'); (e.target as HTMLFormElement).reset();
  }
  return (<>
    <form onSubmit={save} className="space-y-4 border border-neutral-200 bg-white p-6">
      <div><label className="label">Email</label><input className="input bg-paper" value={email} disabled /></div>
      <div><label className="label">Full name</label><input name="name" defaultValue={name} className="input" /></div>
      <div><label className="label">Organization</label><input name="org" defaultValue={org} className="input" /></div>
      <button className="btn-black">Save profile</button></form>
    <form onSubmit={pw} className="space-y-4 border border-neutral-200 bg-white p-6"><div><label className="label">New password</label><input name="pw" type="password" className="input" autoComplete="new-password" /></div><button className="btn-black">Change password</button></form>
    {msg && <p role="status" className="text-sm">{msg}</p>}</>);
}
