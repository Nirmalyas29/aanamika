# Aanamika অনামিকা — storefront

React + Vite + Tailwind CSS (v3). Text-only product cards; no images yet.

## Run
    npm install
    cp .env.example .env     # set VITE_WHATSAPP_NUMBER (digits, country code, no +)
    npm run dev

Open the **localhost link** printed by `npm run dev`. `index.html` is intentionally almost empty
(React fills `<div id="root">`), and it will look blank if opened by double-clicking the file.
For production: `npm run build`, then upload `dist/` to a web host (or test with `npm run preview`).
Deploying: `vercel.json` (Vercel) and `public/_redirects` (Netlify) send every URL to `index.html`
so `/shop` and `/product/...` work on direct visits and refreshes. Other hosts need an equivalent
"single-page app fallback" rule. Set `VITE_WHATSAPP_NUMBER` in the host's environment variables too.

## Where things live
- `src/config/site.js` – brand copy, WhatsApp number, No-COD wording
- `src/data/` – categories, filters, sample products (edit or replace)
- `src/services/productService.js` – the only data-access layer; set `VITE_API_URL` to use a backend (`GET /products`, `GET /products/:slug`)
- `src/hooks/useCatalogFilters.js` – search, filters, sort (state kept in the URL)
- `src/utils/whatsapp.js` – builds the pre-filled order message
- `src/components/{common,layout,catalog,home}` – reusable UI; `src/pages` – routes

## Before launch
- Replace the placeholder WhatsApp number and sample prices/products.
- Have a Bengali speaker review the Bengali copy and motif names.
