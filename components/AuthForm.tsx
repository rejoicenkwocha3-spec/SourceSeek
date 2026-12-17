'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase/client';
import { Logo } from './Logo';

type Mode = 'login' | 'signup' | 'forgot' | 'reset';
const T: Record<Mode, [string, string]> = { login: ['Welcome back', 'Sign in'], signup: ['Create your account', 'Get started'], forgot: ['Reset your password', 'Send reset link'], reset: ['Choose a new password', 'Update password'] };

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter(); const sp = useSearchParams();
  const [err, setErr] = useState(''); const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(''); setMsg(''); setBusy(true);
    const f = new FormData(e.currentTarget); const email = String(f.get('email') || ''); const password = String(f.get('password') || '');
    const sb = supabaseBrowser(); const origin = window.location.origin;
    try {
      if (mode === 'login') {
        const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error;
        const next = sp.get('next'); router.replace(next && next.startsWith('/dashboard') ? next : '/dashboard'); router.refresh();
      } else if (mode === 'signup') {
        if (password.length < 8) throw new Error('Password must be at least 8 characters.');
        const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: `${origin}/dashboard`, data: { full_name: String(f.get('name') || ''), organization: String(f.get('org') || '') } } });
        if (error) throw error;
        if (data.session) { router.replace('/dashboard'); router.refresh(); } else setMsg('Check your email to confirm your account, then sign in.');
      } else if (mode === 'forgot') {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/reset-password` }); if (error) throw error;
        setMsg('If that email has an account, a reset link is on its way.');
      } else {
        if (password.length < 8) throw new Error('Password must be at least 8 characters.');
        const { error } = await sb.auth.updateUser({ password }); if (error) throw error;
        setMsg('Password updated.'); setTimeout(() => router.replace('/dashboard'), 800);
      }
    } catch (x: any) { setErr(x?.message || 'Something went wrong.'); } finally { setBusy(false); }
  }
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="grid-bg hidden bg-brand p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Logo dark />
        <h2 className="max-w-md text-6xl leading-[1.05]">Real-time web data for AI agents.</h2>
        <p className="text-white/70">Grounded answers. Sources attached.</p>
      </div>
      <div className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden"><Logo /></div>
          <h1 className="text-4xl">{T[mode][0]}</h1>
          <form onSubmit={submit} className="mt-8 space-y-4">
            {mode === 'signup' && <><div><label className="label">Full name</label><input name="name" className="input" autoComplete="name" /></div>
              <div><label className="label">Organization (optional)</label><input name="org" className="input" /></div></>}
            {mode !== 'reset' && <div><label className="label">Email</label><input name="email" type="email" required className="input" autoComplete="email" /></div>}
            {mode !== 'forgot' && <div><label className="label">Password</label><input name="password" type="password" required minLength={mode === 'login' ? 1 : 8} className="input" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></div>}
            {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
            {msg && <p className="text-sm text-green-700">{msg}</p>}
            <button className="btn-black w-full" disabled={busy}>{busy ? 'Please wait…' : T[mode][1]}</button>
          </form>
          <div className="mt-6 space-y-2 text-sm text-neutral-600">
            {mode === 'login' && <><p><Link className="text-brand underline" href="/forgot-password">Forgot password?</Link></p><p>New here? <Link className="text-brand underline" href="/signup">Get started</Link></p></>}
            {mode === 'signup' && <p>Already have an account? <Link className="text-brand underline" href="/login">Sign in</Link></p>}
            {mode === 'forgot' && <p><Link className="text-brand underline" href="/login">Back to sign in</Link></p>}
          </div>
        </div>
      </div>
    </div>
  );
}
