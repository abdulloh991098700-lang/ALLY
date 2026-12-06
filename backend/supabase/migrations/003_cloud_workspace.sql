-- ALLY cloud workspace data: customers, media, product categories and authenticated order management.
-- Apply after 001 schema and 002 global readiness migration.

alter table public.products
  add column if not exists category text not null default 'General';

-- Workspace customer directory. This is private to authenticated workspace members.
create table if not exists public.customer_contacts (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 160),
  contact text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists customer_contacts_workspace_idx
  on public.customer_contacts(workspace_id, created_at desc);

-- Media library stores URLs/metadata only. Actual file uploads need a Storage bucket.
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 180),
  asset_url text not null,
  created_at timestamptz not null default now()
);

create index if not exists media_assets_workspace_idx
  on public.media_assets(workspace_id, created_at desc);

alter table public.customer_contacts enable row level security;
alter table public.media_assets enable row level security;

create policy "Members can read customers"
on public.customer_contacts for select to authenticated
using (public.is_workspace_member(workspace_id));

create policy "Admins can create customers"
on public.customer_contacts for insert to authenticated
with check (public.is_workspace_admin(workspace_id));

create policy "Admins can update customers"
on public.customer_contacts for update to authenticated
using (public.is_workspace_admin(workspace_id))
with check (public.is_workspace_admin(workspace_id));

create policy "Admins can delete customers"
on public.customer_contacts for delete to authenticated
using (public.is_workspace_admin(workspace_id));

create policy "Members can read media assets"
on public.media_assets for select to authenticated
using (public.is_workspace_member(workspace_id));

create policy "Admins can create media assets"
on public.media_assets for insert to authenticated
with check (public.is_workspace_admin(workspace_id));

create policy "Admins can update media assets"
on public.media_assets for update to authenticated
using (public.is_workspace_admin(workspace_id))
with check (public.is_workspace_admin(workspace_id));

create policy "Admins can delete media assets"
on public.media_assets for delete to authenticated
using (public.is_workspace_admin(workspace_id));

-- Authenticated workspace admins may create/delete orders.
-- Anonymous/public checkout remains disabled; use a validated server endpoint for storefront checkout.
create policy "Admins can create orders"
on public.orders for insert to authenticated
with check (public.is_workspace_admin(workspace_id));

create policy "Admins can delete orders"
on public.orders for delete to authenticated
using (public.is_workspace_admin(workspace_id));

-- Keep workspace profile updates restricted to its owner, as in the base schema.
comment on table public.customer_contacts is
  'Private customer contact directory for an authenticated ALLY workspace.';
comment on table public.media_assets is
  'Private media URL metadata. Binary uploads should use a separately configured Supabase Storage bucket.';
