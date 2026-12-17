'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
interface K { id: string; name: string; prefix: string; last_used_at: string | null; created_at: string }
export function KeyManager({ keys }: { keys: K[] }) {
  const r = useRouter(); const [name, setName] = useState(''); const [fresh, setFresh] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  async function create(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr('');
    const res = await fetch('/api/keys', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name }) });
    const j = await res.json(); setBusy(false);
    if (!res.ok) return setErr(j.error); setFresh(j.key); setName(''); r.refresh();
  }
  async function revoke(id: string) {
    if (!confirm('Revoke this key? Apps using it will stop working.')) return;
    await fetch('/api/keys', { method: 'DELETE', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id }) }); r.refresh();
  }
  return (<>
    <form onSubmit={create} className="flex gap-2"><input className="input" placeholder="Key name (e.g. production)" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} /><button className="btn-black" disabled={busy}>Create key</button></form>
    {err && <p className="text-red-600">{err}</p>}
    {fresh && <div className="border border-mint bg-mint/20 p-4"><div className="mb-2 text-sm font-medium">Copy this key now. You will not see it again.</div><code className="block break-all bg-white p-3 font-mono text-sm">{fresh}</code>
      <button className="btn-gray mt-3" onClick={() => navigator.clipboard.writeText(fresh)}>Copy</button></div>}
    <div className="border border-neutral-200 bg-white">{keys.length ? keys.map((k) => (<div key={k.id} className="flex items-center justify-between gap-3 border-b border-neutral-100 p-4 last:border-0">
      <div><div className="font-medium">{k.name}</div><div className="font-mono text-xs text-neutral-500">{k.prefix}… · created {new Date(k.created_at).toLocaleDateString()} · {k.last_used_at ? `last used ${new Date(k.last_used_at).toLocaleDateString()}` : 'never used'}</div></div>
      <button onClick={() => revoke(k.id)} className="text-sm text-red-600 underline">Revoke</button></div>)) : <p className="p-5 text-neutral-500">No active keys.</p>}</div></>);
}
