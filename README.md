# ALLY

ALLY is a growing digital platform for small businesses, creators and everyday users. Its goal is to make professional websites and simple business management accessible without coding.

## Current frontend

### International interface — `assets/ally-i18n.js`
- 16 selectable interface languages: English, Uzbek, Russian, Spanish, French, German, Portuguese, Arabic, Hindi, Chinese, Japanese, Korean, Turkish, Indonesian, Italian and Bengali
- Language choice is saved in the current browser; Arabic enables right-to-left document direction
- Shared translation layer is used by both the home page and ALLY Studio; English is the fallback for strings not yet translated

### ALLY Home — `index.html`
- Word counter and case converter
- JSON formatter and minifier
- URL encoder / decoder
- Base64 converter
- Percentage calculator
- Unit converter
- Color picker

### ALLY Studio — `studio.html`
- Website builder templates for online shops, cafes, barbers, portfolios, local services and courses
- Live preview while editing business details
- Editable business name, description, contact details, location, brand color and product/service list
- Save a draft locally in the current browser
- Export a standalone HTML storefront
- Telegram bot starter code library (Python and Node.js examples)

## Supabase cloud integration

ALLY now has a first working cloud-integration layer in [Workspace](workspace.html):
- Supabase email/password account creation, sign-in and sign-out in Workspace.
- Per-user workspace lookup using the signup trigger and workspace membership.
- Cloud loading and upsert sync for website projects, products, orders, customer contacts and media URL records.
- Studio can sign in with the same account, save a website draft plus its product list, reopen cloud drafts, and publish/unpublish them.
- `site.html?id=...` renders published websites from Supabase, displays available products, and sends order requests to a server-side checkout function that recalculates prices.
- Row Level Security policies for workspace isolation.
- A server-side checkout Edge Function that checks published sites, verifies product availability and calculates order totals on the server before creating an unpaid order.

**Setup is still required:** enter your own Supabase Project URL and publishable key in [assets/ally-config.js](assets/ally-config.js), then run the base schema and migrations 002, 003 and 004 in the Supabase SQL Editor. Deploy the Edge Function separately. No credentials are included in this repository.

This is not yet a production-complete platform: Published storefront rendering and basic order requests are now implemented. A Netlify static-hosting configuration is included in `netlify.toml`; connect the repository to a Netlify site to deploy it. Public URLs still require a configured Supabase project and the SQL migrations. Full multi-page Studio content, file binaries, payment processing, email notifications, team invitations, rate limiting and verified custom domains still need integration. Local deletions are not yet reconciled to cloud records. See [backend setup](backend/README.md).

## Expanded ALLY Workspace prototype

The workspace now includes local browser-based modules for:
- Website project list, draft/published status labels and search
- Product and service catalogue management
- Demo order records and order-status updates
- Customer contact list
- Workspace activity overview (not real visitor analytics)
- Media URL library
- AI website brief generator (local rule-based demo, not a connected AI model)
- Template categories and planned App Store integrations
- Workspace regional preferences
- SEO content checklist
- Contact-form preview and copyable HTML starter
- Website readiness checklist
- Custom-domain format validation and launch checklist
- Team role planning

Open [workspace.html](workspace.html) from the home page. These modules are a frontend prototype and store data in the current browser's local storage. They are not multi-user cloud features. No real AI generation, invitations, file uploads, public form submission, DNS verification, hosting deployment, payments or visitor tracking is active until the relevant secure services are connected.

## Backend foundation — `backend/`

The backend foundation now includes:
- PostgreSQL schema for profiles, workspaces, workspace members, sites, products, orders and order items
- Supabase Auth signup trigger that creates a profile and a first workspace
- Row Level Security (RLS) policies to isolate business data by workspace
- Environment variable template with placeholders only

### Backend setup

See [backend/README.md](backend/README.md). Run [backend/supabase/schema.sql](backend/supabase/schema.sql) in a new Supabase project's SQL Editor. Do not commit real keys. The frontend is not connected to Supabase yet; login, live order intake and hosted publishing are not active.

## Run the current frontend locally

Open `index.html` in a modern browser. Open `studio.html` to use the website builder and bot library.

## Current limitations

The exported business website is a static storefront. It does not yet include hosted customer accounts, a connected server-side admin dashboard, payment processing, public customer order submission, inventory synchronization or a live booking calendar. The database schema is a foundation and requires Supabase project setup plus frontend/server integration before those features work.

Telegram bot snippets are learning starters; they are not deployed or hosted bots.

## Roadmap

1. Connect Supabase Auth for signup, login and sessions.
2. Build a workspace dashboard for managing websites and products.
3. Add secure server-side order creation, customer notifications and order management.
4. Add hosted website publishing and custom domains.
5. Add payment provider integrations and booking calendars.
6. Expand the template marketplace and tested Telegram bot templates.
7. Expand translation coverage across every tool, template, form, error message and exported website; review each language with native speakers.
8. Add more locales based on demand, locale-aware formatting, accessibility and regional testing.
8. Expand supported countries, currencies, payment providers and verified custom domains after regional testing and legal review.

## Privacy and security

- Supabase Auth handles passwords; ALLY does not store password values in its own tables.
- Workspace data is protected by PostgreSQL Row Level Security policies.
- Customer checkout is intentionally not open to anonymous database inserts. A validated server-side endpoint must be added before accepting public orders.
- Never expose a Supabase service-role key in browser code or commit secrets to GitHub.
