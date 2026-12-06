# ALLY Backend Foundation

This folder contains the first database foundation for turning ALLY into a multi-user website platform.

## Included

- `supabase/schema.sql`: PostgreSQL schema for profiles, workspaces, team membership, sites, products, orders and order items.
- `supabase/migrations/002_global_readiness.sql`: adds locale, country, currency, timezone and custom-domain readiness fields.
- `supabase/migrations/003_cloud_workspace.sql`: adds customer contacts, media URL metadata, product categories and authenticated order-management policies.
- `supabase/migrations/004_public_storefront.sql`: allows anonymous visitors to read published sites and available products only.
- `supabase/functions/create-checkout/index.ts`: validates a public cart against published-site products and calculates order totals on the server before creating an unpaid order.
- Row Level Security (RLS) policies to isolate each business workspace.
- A Supabase Auth trigger that creates a profile and a private first workspace after signup.
- `.env.example`: placeholders only; no real keys are stored here.

## Setup

1. Create a project in [Supabase](https://supabase.com/).
2. Open the project's SQL Editor.
3. Copy the complete contents of `supabase/schema.sql` and run it.
4. In Supabase Authentication settings, configure the allowed sign-in methods and your local / production redirect URLs.
5. Run `supabase/migrations/002_global_readiness.sql`, `003_cloud_workspace.sql` and `004_public_storefront.sql` in that order in the SQL Editor.
6. Edit the existing `assets/ally-config.js` file and fill in your Supabase Project URL and publishable/anon key. The browser key is public; RLS is mandatory.
7. Configure the same URL and server-only service-role key for the Edge Function environment. Never put the service-role key in browser code or GitHub.
8. From the `backend` directory, link your Supabase project with `supabase link --project-ref YOUR_PROJECT_REF`, then deploy with `supabase functions deploy create-checkout`.

## Global readiness migration

After running `supabase/schema.sql`, run `supabase/migrations/002_global_readiness.sql` in the SQL Editor. It adds international settings to profiles, workspaces and sites. Existing product/order currency fields are preserved. See [Global Product Foundation](../docs/GLOBAL_PRODUCT_FOUNDATION.md) for the international product rules and launch sequence.


### Checkout Edge Function request

Send a JSON `POST` request to the deployed `create-checkout` function with:
```json
{
  "site_id": "published-site-uuid",
  "customer_name": "Customer",
  "customer_phone": "+998...",
  "customer_note": "",
  "website": "",
  "items": [
    { "product_id": "available-product-uuid", "quantity": 2 }
  ]
}
```
The function re-reads product prices from the database and creates an unpaid order. The `website` field is a honeypot and must remain an empty string. Do not send a client-calculated total.

## Current integration status

- `workspace.html` now contains Supabase email/password signup, sign-in, sign-out, workspace loading and cloud upsert sync for websites, products, orders, customer contacts and media URL records. Existing local drafts are imported when the user signs in.
- `studio.html` can sign in with the same account, save a website draft and its product list to the cloud, reopen saved website drafts, and mark a site published/unpublished.
- `site.html?id=SITE_UUID` renders a published storefront from Supabase, shows available products, and sends cart requests to the `create-checkout` Edge Function.
- `assets/ally-config.js` is a placeholder configuration file. Cloud login cannot work until you enter your own Supabase Project URL and publishable key and run all four SQL files.
- The checkout Edge Function validates that the site is published, checks that products belong to that site and are available, and calculates prices on the server. The storefront has a basic cart and order-request form. It creates an unpaid order only; no payment provider, notifications or rate-limit service is connected yet.
- Actual binary media upload still needs a Supabase Storage bucket and upload policies. Current media sync stores URLs only.
- Studio saves/loads cloud website drafts and product records. Publishing exposes the saved site through `site.html?id=...` once the static project is deployed. Custom domains, local deletion reconciliation and full multi-page content editing are not yet complete.

Never trust totals or product prices sent by a browser. Never expose the service-role key.

## Remaining production steps

1. Add and verify your Supabase project credentials in `assets/ally-config.js` and run the migrations.
2. Connect Studio and published storefront pages to the same authenticated cloud site records.
3. Add secure file uploads with Storage policies.
4. Add payment-provider integration, rate limiting, order notifications and privacy/consent flows.
5. Add server-side team invitations and role management.
6. Connect hosting deployments, custom-domain DNS verification and HTTPS.
