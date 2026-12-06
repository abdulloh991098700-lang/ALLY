# ALLY Backend Foundation

This folder contains the first database foundation for turning ALLY into a multi-user website platform.

## Included

- `supabase/schema.sql`: PostgreSQL schema for profiles, workspaces, team membership, sites, products, orders and order items.
- Row Level Security (RLS) policies to isolate each business workspace.
- A Supabase Auth trigger that creates a profile and a private first workspace after signup.
- `.env.example`: placeholders only; no real keys are stored here.

## Setup

1. Create a project in [Supabase](https://supabase.com/).
2. Open the project's SQL Editor.
3. Copy the complete contents of `supabase/schema.sql` and run it.
4. In Supabase Authentication settings, configure the allowed sign-in methods and your local / production redirect URLs.
5. Copy `.env.example` to a local `.env.local` file and fill in the project URL and publishable/anon key from your Supabase project.
6. Keep the service-role key server-only. Never put it in HTML, JavaScript shipped to browsers, or GitHub.

## Important status

This is a database foundation, not a completed login or checkout integration. The public website and Studio do not connect to Supabase yet. Customer order creation is deliberately closed until a server-side endpoint validates products, prices and spam protection. Never trust totals or product prices sent by a browser.

## Next implementation steps

1. Connect the frontend to Supabase Auth (signup, login, logout and session handling).
2. Build a workspace dashboard for site and product CRUD.
3. Add a secure server-side checkout endpoint and order notifications.
4. Add publishing, custom domains and deployment status.
