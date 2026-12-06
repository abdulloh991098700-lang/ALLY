-- ALLY global-readiness migration
-- Apply after backend/supabase/schema.sql.
-- Locale/timezone values are validated by the application against supported lists.
-- Currency uses ISO 4217 alpha-3; country uses ISO 3166-1 alpha-2.

alter table public.profiles
  add column if not exists preferred_locale text not null default 'en',
  add column if not exists country_code text,
  add column if not exists timezone text not null default 'UTC';

alter table public.workspaces
  add column if not exists country_code text,
  add column if not exists default_locale text not null default 'en',
  add column if not exists default_currency text not null default 'USD',
  add column if not exists timezone text not null default 'UTC';

alter table public.sites
  add column if not exists locale text not null default 'en',
  add column if not exists currency text not null default 'USD',
  add column if not exists timezone text not null default 'UTC',
  add column if not exists custom_domain text,
  add column if not exists domain_status text not null default 'not_configured',
  add column if not exists published_at timestamptz;

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'profiles_country_code_format') then
    alter table public.profiles add constraint profiles_country_code_format
      check (country_code is null or country_code ~ '^[A-Z]{2}$');
  end if;
  if not exists (select 1 from pg_constraint where conname = 'workspaces_country_code_format') then
    alter table public.workspaces add constraint workspaces_country_code_format
      check (country_code is null or country_code ~ '^[A-Z]{2}$');
  end if;
  if not exists (select 1 from pg_constraint where conname = 'workspaces_default_currency_format') then
    alter table public.workspaces add constraint workspaces_default_currency_format
      check (default_currency ~ '^[A-Z]{3}$');
  end if;
  if not exists (select 1 from pg_constraint where conname = 'sites_currency_format') then
    alter table public.sites add constraint sites_currency_format
      check (currency ~ '^[A-Z]{3}$');
  end if;
  if not exists (select 1 from pg_constraint where conname = 'sites_domain_status_allowed') then
    alter table public.sites add constraint sites_domain_status_allowed
      check (domain_status in ('not_configured','pending','verified','failed'));
  end if;
end $$;

create unique index if not exists sites_custom_domain_unique
  on public.sites (lower(custom_domain))
  where custom_domain is not null;

create index if not exists sites_published_idx
  on public.sites (status, published_at desc)
  where status = 'published';

comment on column public.profiles.preferred_locale is
  'User interface language preference, stored as a BCP 47 language tag.';
comment on column public.workspaces.default_currency is
  'Workspace default ISO 4217 currency code; not an exchange-rate source.';
comment on column public.sites.custom_domain is
  'Requested custom hostname. It must not serve traffic until ownership is verified.';
comment on column public.sites.domain_status is
  'Custom domain verification state; publishing infrastructure must enforce verified status.';
