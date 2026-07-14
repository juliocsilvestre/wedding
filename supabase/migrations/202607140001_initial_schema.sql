create extension if not exists pgcrypto;

create table public.wedding_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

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

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select exists (
    select 1
    from public.wedding_admins
    where user_id = (select auth.uid())
  );
$function$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

alter table public.wedding_admins enable row level security;
alter table public.weddings enable row level security;
alter table public.wedding_content enable row level security;
alter table public.access_links enable row level security;

create policy "admins read own membership"
  on public.wedding_admins
  for select
  to authenticated
  using (user_id = (select auth.uid()));

create policy "authenticated admin reads weddings"
  on public.weddings
  for select
  to authenticated
  using ((select public.is_admin()));

create policy "authenticated admin updates weddings"
  on public.weddings
  for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "authenticated admin reads content"
  on public.wedding_content
  for select
  to authenticated
  using ((select public.is_admin()));

create policy "authenticated admin updates content"
  on public.wedding_content
  for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "authenticated admin manages links"
  on public.access_links
  for all
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));
