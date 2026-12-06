# ALLY Global Product Foundation

ALLY is intended to serve businesses and creators in multiple countries. Global support must be built into data, user experience, publishing and operations—not just translated marketing copy.

## Foundations added

- User profile: preferred language, country and timezone.
- Workspace: country, default language, default currency and timezone.
- Website: language, currency, timezone, custom hostname and domain verification state.
- Currency values use ISO 4217 three-letter codes (such as USD, EUR, GBP and UZS).
- Country values use ISO 3166-1 alpha-2 codes.
- Custom domains have an explicit verification state. A domain must never receive live traffic before ownership verification.
- Existing product/order currency columns remain available; the migration adds site/workspace defaults without rewriting historical prices.

Apply `backend/supabase/migrations/002_global_readiness.sql` after the base schema.

## Product rules for a global launch

1. **Language:** use locale-aware translation dictionaries and BCP 47 tags. Keep user-created business content separate from interface translations.
2. **Formatting:** use browser `Intl` APIs for dates, numbers and currency display. Store timestamps in UTC; display them in the selected timezone.
3. **Money:** store a currency code with every monetary amount. Never assume all prices are UZS or USD. Do not convert currencies using a hard-coded rate; use a trusted exchange-rate provider only when conversion is requested.
4. **Addresses and phone numbers:** support country-specific formats and international phone numbers. Do not assume every phone number starts with +998.
5. **Domains:** verify domain ownership before activation and use HTTPS. Keep platform subdomains available as a fallback.
6. **Privacy and legal requirements:** collect only necessary personal data, provide clear privacy information, and review applicable privacy, consumer, tax and e-commerce rules before enabling sales in each country.
7. **Accessibility and devices:** keep pages keyboard accessible, responsive and usable on slower mobile connections.
8. **Payments:** add payment providers by supported country and currency. Never store card details in ALLY.
9. **Search and sharing:** add per-site titles, descriptions, canonical URLs, social preview metadata and sitemap generation before public launch.
10. **Support:** provide clear localized error messages, account recovery and a way to contact support.

## Suggested launch sequence

- Phase 1: English, Uzbek and Russian interface; locale/currency/timezone settings.
- Phase 2: Supabase Auth, workspace dashboard and site/product management.
- Phase 3: hosted publishing, verified custom domains and localized SEO.
- Phase 4: secure order API, notifications and country-compatible payment providers.
- Phase 5: add further languages and markets based on tested support, legal review and operational readiness.

## Important status

These files provide database fields and product requirements only. They do not by themselves translate the current pages, connect a Supabase project, verify domains, publish websites, accept orders or enable payments. Those capabilities require application code, provider setup and testing.
