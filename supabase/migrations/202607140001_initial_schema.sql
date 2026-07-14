create extension if not exists pgcrypto;

create table public.weddings (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  event_date date not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.wedding_content (
  wedding_id uuid primary key references public.weddings(id) on delete cascade,
  content jsonb not null,
  updated_at timestamptz not null default now()
);

create table public.access_links (
  id uuid primary key default gen_random_uuid(),
  wedding_id uuid not null references public.weddings(id) on delete cascade,
  role text not null check (
    role in ('ceremonial', 'churchBand', 'dj', 'band1', 'band2')
  ),
  token_hash text unique not null,
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.weddings enable row level security;
alter table public.wedding_content enable row level security;
alter table public.access_links enable row level security;

create policy "authenticated admin reads weddings"
  on public.weddings
  for select
  to authenticated
  using (true);

create policy "authenticated admin updates weddings"
  on public.weddings
  for update
  to authenticated
  using (true)
  with check (true);

create policy "authenticated admin reads content"
  on public.wedding_content
  for select
  to authenticated
  using (true);

create policy "authenticated admin updates content"
  on public.wedding_content
  for update
  to authenticated
  using (true)
  with check (true);

create policy "authenticated admin manages links"
  on public.access_links
  for all
  to authenticated
  using (true)
  with check (true);
