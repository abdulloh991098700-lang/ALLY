-- Public storefront read access is limited to published websites and available products.
-- Orders and customer records remain private; public checkout uses the Edge Function.
create policy "Public can read published sites"
on public.sites for select to anon, authenticated
using (status = 'published');

create policy "Public can read available products on published sites"
on public.products for select to anon, authenticated
using (
  is_available = true
  and exists (
    select 1 from public.sites s
    where s.id = site_id
      and s.status = 'published'
  )
);

comment on policy "Public can read published sites" on public.sites is
  'Allows the public storefront renderer to read published site content only.';
comment on policy "Public can read available products on published sites" on public.products is
  'Allows storefront visitors to view available products from published sites only.';
