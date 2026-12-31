-- Initial database schema for Hundeappen MVP
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.dogs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  breed text,
  birth_date date,
  temperament text,
  photo_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.walks (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  dog_id uuid not null references public.dogs(id) on delete cascade,
  starts_at timestamptz not null,
  duration_minutes int not null check (duration_minutes in (15,30,60)),
  area_label text,
  status text not null default 'open' check (status in ('open','cancelled','completed')),
  created_at timestamptz not null default now()
);

create table if not exists public.walk_participants (
  walk_id uuid not null references public.walks(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (walk_id,user_id)
);

alter table public.profiles enable row level security;
alter table public.dogs enable row level security;
alter table public.walks enable row level security;
alter table public.walk_participants enable row level security;

create policy "Profiles readable by signed-in users" on public.profiles for select to authenticated using (true);
create policy "Users manage own profile" on public.profiles for all to authenticated using (auth.uid()=id) with check (auth.uid()=id);

create policy "Dogs readable by signed-in users" on public.dogs for select to authenticated using (true);
create policy "Owners manage own dogs" on public.dogs for all to authenticated using (auth.uid()=owner_id) with check (auth.uid()=owner_id);

create policy "Open walks readable by signed-in users" on public.walks for select to authenticated using (status='open' or auth.uid()=owner_id);
create policy "Owners manage own walks" on public.walks for all to authenticated using (auth.uid()=owner_id) with check (auth.uid()=owner_id);

create policy "Participants readable by signed-in users" on public.walk_participants for select to authenticated using (true);
create policy "Users join as themselves" on public.walk_participants for insert to authenticated with check (auth.uid()=user_id);
create policy "Users leave as themselves" on public.walk_participants for delete to authenticated using (auth.uid()=user_id);
