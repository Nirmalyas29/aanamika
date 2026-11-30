# Aanamika অনামিকা — storefront (plain HTML + CSS + React)

No build tools, no npm, no Tailwind. React is included locally in `vendor/`.

## Open it
- **Double-click `index.html`** to preview, or
- upload the whole folder to any static host (Vercel, Netlify, GitHub Pages). On Vercel: framework preset "Other", no build command, output directory `.` (the project root).

Pages use hash links (`index.html#/shop`, `#/product/<slug>`), so they work on every host with no rewrite rules.

## Set your WhatsApp number
Edit `js/config/site.js` → `whatsappNumber` (digits only, with country code, e.g. `919830012345`).

## Structure
- `index.html` – loads libraries, then app scripts in order
- `css/styles.css` – all styling and colour variables
- `js/config/site.js` – brand text, WhatsApp number, optional `apiUrl`
- `js/data/` – categories and sample products
- `js/services/productService.js` – the only data-access layer (set `apiUrl` to use a backend: `GET /products`, `GET /products/:slug`)
- `js/hooks/` – `useAsync`, `useCatalogFilters` (search / filter / sort kept in the URL)
- `js/utils/` – price formatting, WhatsApp links, hash router
- `js/components/` – reusable UI (common, layout, catalog)
- `js/pages/` – home, shop, product
- `js/app.js` – picks the page and mounts React

Sample products are placeholders; have a Bengali speaker review the Bengali copy and motif names.
