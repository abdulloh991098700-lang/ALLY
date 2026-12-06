# ALLY

ALLY is a growing digital toolkit for small businesses, creators and everyday users.

## Current features

### ALLY Home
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
- Telegram bot starter code library (Python and Node.js examples) for shop menus, cafe order demos, appointment requests and FAQs

## Run locally

Open `index.html` in a modern browser. Open `studio.html` to use the website builder and bot library.

## Important current limitations

The exported business website is a static storefront. It does not yet include hosted customer accounts, a server-side admin dashboard, payment processing, persistent order storage, inventory synchronization or a live booking calendar. Those features require a secure backend and database. Telegram bot snippets are learning starters; they are not deployed or hosted bots.

## Roadmap

1. Secure user accounts and a workspace for each business.
2. Hosted website publishing and custom domains.
3. Real order management, booking calendar and owner dashboard.
4. Payment provider integrations with appropriate security.
5. Expanded template marketplace and tested bot templates.
6. Internationalization and accessibility improvements.

## Privacy

The current builder saves a draft only in the browser's local storage when the user chooses Save. The exported HTML runs as a static file. No backend is currently connected.
