-- SourceSeek schema. Run in Supabase SQL editor (Dashboard > SQL).
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, organization text,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  credits_limit int not null default 100,
  credits_used int not null default 0,
  period_start timestamptz not null default date_trunc('month', now()),
  stripe_customer_id text,
  created_at timestamptz not null default now()
);

create table if not exists public.api_keys (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, prefix text not null, key_hash text not null unique,
  last_used_at timestamptz, revoked boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.searches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  query text not null, category text not null default 'web',
  answer text, results jsonb not null default '[]',
  latency_ms int, source text not null default 'dashboard',
  created_at timestamptz not null default now()
);
create index if not exists searches_user_idx on public.searches(user_id, created_at desc);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  stripe_session_id text unique, plan text not null, amount_cents int,
  status text not null default 'paid', created_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null, body text, read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text, email text not null, company text, message text not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.api_keys enable row level security;
alter table public.searches enable row level security;
alter table public.subscriptions enable row level security;
alter table public.notifications enable row level security;
alter table public.contact_messages enable row level security;

-- Users may read their own profile and edit only non-billing columns (enforced via trigger below)
create policy "profiles_select" on public.profiles for select using (auth.uid() = id);
create policy "profiles_update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "keys_select" on public.api_keys for select using (auth.uid() = user_id);
create policy "keys_update" on public.api_keys for update using (auth.uid() = user_id);
create policy "keys_delete" on public.api_keys for delete using (auth.uid() = user_id);
create policy "searches_select" on public.searches for select using (auth.uid() = user_id);
create policy "searches_delete" on public.searches for delete using (auth.uid() = user_id);
create policy "subs_select" on public.subscriptions for select using (auth.uid() = user_id);
create policy "notif_select" on public.notifications for select using (auth.uid() = user_id);
create policy "notif_update" on public.notifications for update using (auth.uid() = user_id);
-- contact_messages / inserts of keys, searches, subscriptions happen server-side with the service role.

-- Block users from changing billing columns on their own profile
create or replace function public.protect_billing_columns() returns trigger language plpgsql security definer as $$
begin
  if auth.role() = 'authenticated' then
    new.plan := old.plan; new.credits_limit := old.credits_limit; new.credits_used := old.credits_used;
    new.period_start := old.period_start; new.stripe_customer_id := old.stripe_customer_id;
  end if;
  return new;
end $$;
drop trigger if exists protect_billing on public.profiles;
create trigger protect_billing before update on public.profiles for each row execute function public.protect_billing_columns();

-- Auto-create profile on sign-up
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, organization)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'organization')
  on conflict do nothing;
  insert into public.notifications (user_id, title, body)
  values (new.id, 'Welcome to SourceSeek', 'Your Explorer plan includes 100 searches a month. Try the playground to get started.');
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Atomically consume credits (resets monthly). Returns remaining credits or -1 if exhausted.
create or replace function public.consume_credit(p_user uuid, p_amount int default 1) returns int
language plpgsql security definer set search_path = public as $$
declare r public.profiles;
begin
  select * into r from public.profiles where id = p_user for update;
  if not found then return -1; end if;
  if r.period_start < date_trunc('month', now()) then
    update public.profiles set credits_used = 0, period_start = date_trunc('month', now()) where id = p_user;
    r.credits_used := 0;
  end if;
  if r.credits_used + p_amount > r.credits_limit then return -1; end if;
  update public.profiles set credits_used = credits_used + p_amount where id = p_user;
  return r.credits_limit - r.credits_used - p_amount;
end $$;
revoke all on function public.consume_credit(uuid,int) from public, anon, authenticated;
