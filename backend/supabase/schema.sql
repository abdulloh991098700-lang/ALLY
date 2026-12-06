-- ALLY database foundation
-- Run this file in the Supabase SQL Editor.
-- Supabase Auth manages passwords; this schema never stores them.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{1,48}[a-z0-9]$'),
  owner_id uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workspace_members (
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member' check (role in ('owner','admin','member')),
  created_at timestamptz not null default now(),
  primary key (workspace_id, user_id)
);

create table if not exists public.sites (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 120),
  slug text not null,
  business_type text not null default 'shop'
    check (business_type in ('shop','cafe','barber','portfolio','services','course')),
  description text not null default '',
  content jsonb not null default '{}'::jsonb,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (workspace_id, slug)
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  site_id uuid not null references public.sites(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 160),
  description text not null default '',
  price numeric(12,2) not null default 0 check (price >= 0),
  currency text not null default 'UZS' check (currency ~ '^[A-Z]{3}$'),
  image_url text,
  is_available boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  site_id uuid not null references public.sites(id) on delete cascade,
  customer_name text not null check (char_length(customer_name) between 1 and 120),
  customer_phone text not null check (char_length(customer_phone) between 3 and 40),
  customer_note text not null default '',
  status text not null default 'new'
    check (status in ('new','confirmed','processing','completed','cancelled')),
  total_amount numeric(12,2) not null default 0 check (total_amount >= 0),
  currency text not null default 'UZS' check (currency ~ '^[A-Z]{3}$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  quantity integer not null check (quantity between 1 and 10000),
  unit_price numeric(12,2) not null check (unit_price >= 0),
  created_at timestamptz not null default now()
);

create index if not exists workspace_members_user_idx on public.workspace_members(user_id);
create index if not exists sites_workspace_idx on public.sites(workspace_id);
create index if not exists products_site_idx on public.products(site_id);
create index if not exists orders_workspace_created_idx on public.orders(workspace_id, created_at desc);
create index if not exists order_items_order_idx on public.order_items(order_id);

-- SECURITY DEFINER avoids recursive RLS checks on workspace_members.
create or replace function public.is_workspace_member(target_workspace uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = target_workspace
      and wm.user_id = (select auth.uid())
  );
$$;

create or replace function public.is_workspace_admin(target_workspace uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = target_workspace
      and wm.user_id = (select auth.uid())
      and wm.role in ('owner','admin')
  );
$$;

-- Create a profile and the user's first workspace after signup.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_workspace_id uuid;
  raw_name text;
  safe_slug text;
begin
  raw_name := coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1), 'ALLY user');
  insert into public.profiles (id, display_name)
  values (new.id, left(raw_name, 100))
  on conflict (id) do nothing;

  safe_slug := lower(regexp_replace(coalesce(split_part(new.email, '@', 1), 'workspace'), '[^a-z0-9]+', '-', 'g'));
  safe_slug := trim(both '-' from safe_slug);
  if char_length(safe_slug) < 3 then safe_slug := 'ally-user'; end if;
  safe_slug := left(safe_slug, 38) || '-' || substr(replace(new.id::text, '-', ''), 1, 8);

  insert into public.workspaces (name, slug, owner_id)
  values (left(raw_name, 90) || ' workspace', safe_slug, new.id)
  returning id into new_workspace_id;

  insert into public.workspace_members (workspace_id, user_id, role)
  values (new_workspace_id, new.id, 'owner');

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.sites enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "Users can read own profile"
on public.profiles for select to authenticated
using (id = (select auth.uid()));

create policy "Users can update own profile"
on public.profiles for update to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));

create policy "Members can read workspaces"
on public.workspaces for select to authenticated
using (public.is_workspace_member(id));

create policy "Owners can update workspaces"
on public.workspaces for update to authenticated
using (owner_id = (select auth.uid()))
with check (owner_id = (select auth.uid()));

create policy "Members can read workspace members"
on public.workspace_members for select to authenticated
using (public.is_workspace_member(workspace_id));

create policy "Admins can manage workspace members"
on public.workspace_members for all to authenticated
using (public.is_workspace_admin(workspace_id))
with check (public.is_workspace_admin(workspace_id));

create policy "Members can read sites"
on public.sites for select to authenticated
using (public.is_workspace_member(workspace_id));

create policy "Admins can create sites"
on public.sites for insert to authenticated
with check (public.is_workspace_admin(workspace_id));

create policy "Admins can update sites"
on public.sites for update to authenticated
using (public.is_workspace_admin(workspace_id))
with check (public.is_workspace_admin(workspace_id));

create policy "Admins can delete sites"
on public.sites for delete to authenticated
using (public.is_workspace_admin(workspace_id));

create policy "Members can read products"
on public.products for select to authenticated
using (public.is_workspace_member(workspace_id));

create policy "Admins can create products"
on public.products for insert to authenticated
with check (
  public.is_workspace_admin(workspace_id)
  and exists (select 1 from public.sites s where s.id = site_id and s.workspace_id = workspace_id)
);

create policy "Admins can update products"
on public.products for update to authenticated
using (public.is_workspace_admin(workspace_id))
with check (
  public.is_workspace_admin(workspace_id)
  and exists (select 1 from public.sites s where s.id = site_id and s.workspace_id = workspace_id)
);

create policy "Admins can delete products"
on public.products for delete to authenticated
using (public.is_workspace_admin(workspace_id));

create policy "Members can read orders"
on public.orders for select to authenticated
using (public.is_workspace_member(workspace_id));

create policy "Admins can update orders"
on public.orders for update to authenticated
using (public.is_workspace_admin(workspace_id))
with check (public.is_workspace_admin(workspace_id));

create policy "Admins can read order items"
on public.order_items for select to authenticated
using (
  exists (
    select 1 from public.orders o
    where o.id = order_id and public.is_workspace_member(o.workspace_id)
  )
);

create policy "Admins can manage order items"
on public.order_items for all to authenticated
using (
  exists (
    select 1 from public.orders o
    where o.id = order_id and public.is_workspace_admin(o.workspace_id)
  )
)
with check (
  exists (
    select 1 from public.orders o
    where o.id = order_id and public.is_workspace_admin(o.workspace_id)
  )
);

-- Customer checkout is intentionally NOT open to anonymous direct inserts yet.
-- Add a validated Edge Function / server endpoint before accepting public orders.
