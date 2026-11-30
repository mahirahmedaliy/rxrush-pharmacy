-- Rx Rush Pharmacy — database schema
-- Each player can read/write only their own rows (row-level security).

-- 1. Profiles: one per account, created automatically on sign-up.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  is_pro boolean not null default false,       -- set only by admin / payment webhook
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
drop policy if exists "read own profile" on public.profiles;
create policy "read own profile" on public.profiles
  for select using (auth.uid() = id);
-- No insert/update policy for players: is_pro cannot be changed from the browser.

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2. Progress: the whole save (best scores per level + the level in progress).
create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;
drop policy if exists "read own progress" on public.progress;
drop policy if exists "insert own progress" on public.progress;
drop policy if exists "update own progress" on public.progress;
create policy "read own progress" on public.progress for select using (auth.uid() = user_id);
create policy "insert own progress" on public.progress for insert with check (auth.uid() = user_id);
create policy "update own progress" on public.progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 3. Case results: one row per patient served (for stats and an admin view).
create table if not exists public.case_results (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  level int not null check (level between 1 and 30),
  case_name text,
  grade text check (grade in ('best','ok','poor','danger')),
  points int check (points between 0 and 100),
  created_at timestamptz not null default now()
);
create index if not exists case_results_user_idx on public.case_results(user_id, created_at desc);
alter table public.case_results enable row level security;
drop policy if exists "read own results" on public.case_results;
drop policy if exists "insert own results" on public.case_results;
create policy "read own results" on public.case_results for select using (auth.uid() = user_id);
create policy "insert own results" on public.case_results for insert with check (auth.uid() = user_id);

-- ---------- Pro payments (Whop) ----------
alter table public.profiles add column if not exists pro_since timestamptz, add column if not exists whop_membership_id text;
create table if not exists public.payments (
  id text primary key, user_id uuid references auth.users(id) on delete set null, email text,
  amount numeric, currency text, plan_id text, status text, created_at timestamptz not null default now(), raw jsonb);
alter table public.payments enable row level security;
revoke all on public.payments from anon, authenticated;
-- admin_revenue() and find_user_by_email() (service_role only) are defined in the live project.
