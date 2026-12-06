-- ALLY business operations foundation
-- Apply after 002_global_readiness.sql.
-- Public forms must submit through validated server-side endpoints, not direct table inserts.

alter table public.workspace_members
  drop constraint if exists workspace_members_role_check;
alter table public.workspace_members
  add constraint workspace_members_role_check
  check (role in ('owner','admin','member','editor','order_manager'));

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 160),
  email text,
  phone text,
  notes text not null default '',
  country_code text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (email is null or char_length(email) <= 254),
  check (phone is null or char_length(phone) <= 40)
);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  site_id uuid references public.sites(id) on delete set null,
  file_name text not null check (char_length(file_name) between 1 and 255),
  storage_path text not null,
  mime_type text,
  byte_size bigint check (byte_size is null or byte_size >= 0),
  alt_text text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  site_id uuid not null references public.sites(id) on delete cascade,
  customer_name text not null check (char_length(customer_name) between 1 and 120),
  customer_contact text not null check (char_length(customer_contact) between 3 and 254),
  requested_at timestamptz,
  message text not null default '',
  status text not null default 'new'
    check (status in ('new','confirmed','completed','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_events (
  id bigint generated always as identity primary key,
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  site_id uuid not null references public.sites(id) on delete cascade,
  event_type text not null check (event_type in ('page_view','form_submit','product_view','checkout_start')),
  page_path text,
  session_key text,
  country_code text,
  occurred_at timestamptz not null default now()
);

create index if not exists customers_workspace_name_idx
  on public.customers(workspace_id, display_name);
create index if not exists media_assets_workspace_created_idx
  on public.media_assets(workspace_id, created_at desc);
create index if not exists booking_requests_workspace_created_idx
  on public.booking_requests(workspace_id, created_at desc);
create index if not exists site_events_site_time_idx
  on public.site_events(site_id, occurred_at desc);
create index if not exists site_events_workspace_time_idx
  on public.site_events(workspace_id, occurred_at desc);

alter table public.customers enable row level security;
alter table public.media_assets enable row level security;
alter table public.booking_requests enable row level security;
alter table public.site_events enable row level security;

create policy "Workspace members can read customers"
on public.customers for select to authenticated
using (public.is_workspace_member(workspace_id));
create policy "Workspace admins can manage customers"
on public.customers for all to authenticated
using (public.is_workspace_admin(workspace_id))
with check (public.is_workspace_admin(workspace_id));

create policy "Workspace members can read media"
on public.media_assets for select to authenticated
using (public.is_workspace_member(workspace_id));
create policy "Workspace admins can manage media"
on public.media_assets for all to authenticated
using (public.is_workspace_admin(workspace_id))
with check (public.is_workspace_admin(workspace_id));

create policy "Workspace members can read booking requests"
on public.booking_requests for select to authenticated
using (public.is_workspace_member(workspace_id));
create policy "Workspace admins can manage booking requests"
on public.booking_requests for all to authenticated
using (public.is_workspace_admin(workspace_id))
with check (public.is_workspace_admin(workspace_id));

create policy "Workspace members can read site analytics"
on public.site_events for select to authenticated
using (public.is_workspace_member(workspace_id));

-- Intentionally no anonymous INSERT policy on booking_requests or site_events.
-- Add rate-limited Edge Functions with validation, bot protection and abuse controls
-- before accepting public bookings or analytics events.
-- Media storage buckets and signed upload/download policies must be configured separately.

comment on table public.site_events is
  'Private analytics event store. It contains no direct visitor identity by design.';
comment on table public.booking_requests is
  'Private booking request records; public submission must use a validated server endpoint.';
