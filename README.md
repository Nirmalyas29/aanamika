# Aanamika Store

Handloom storefront with WhatsApp ordering. React + Tailwind (built with esbuild), Vercel serverless API, Redis, and an admin panel at `/admin`.

## Pages

`/` home landing page, `/shop` all products with filters, `/category/<name>` and `/collection/<name>` landing pages
(deals, best-sellers, new-arrivals, under-499/999/1999, silk-mark, wedding, festive, summer, winter, gifting),
`/product/<slug>`, `/cart`, `/checkout` (address, summary, WhatsApp payment), `/offers` (coupons), `/wishlist`.
Coupons and delivery fees live in `shared/pricing.js`; more products go in `shared/more-products.js` or the admin panel.
If Redis already holds a catalogue, the admin panel's version is shown instead of these defaults.

## Structure

```
api/            server functions: products, orders, reviews
  admin/        login, orders, products, reviews (password protected)
  _lib/         Redis client, auth, validation, repositories
shared/         default products and pricing, used by site and API
src/
  admin/        admin panel screens
  components/ pages/ context/ hooks/ services/ utils/ data/ config/
scripts/        build and local server
tests/          npm test
public/         add logo.webp, favicon.webp and product photos here
```

## Deploy (without Redis)

1. Upload the contents of this folder to GitHub, with `package.json` at the top level.
2. In Vercel, import the repository (framework preset: Other).
3. Add environment variables:
   - `WHATSAPP_NUMBER`: country code + number, digits only
   - `ADMIN_PASSWORD`: at least 10 characters; use a long, unique one
4. Deploy. The store is at `/`, the admin panel at `/admin`.

Without Redis the store shows the default products and orders go over WhatsApp (references
containing `W` are not stored). The admin panel logs in but cannot save anything.

## Add Redis later

1. In Vercel's Storage / Marketplace tab, add Upstash Redis and connect it to the project.
2. Check that `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` exist
   (`KV_REST_API_URL` and `KV_REST_API_TOKEN` also work). A plain `redis://` URL will not work.
3. Redeploy. No code changes are needed.

## Admin panel

- **Orders:** see details, change status, message the customer, delete.
- **Products:** add, edit, delete. Photos are links, or files you put in `public/`.
- **Reviews:** approve, hide, delete.

## Run on your computer

Needs Node 22. `npm install`, then `npm run dev`, and open http://localhost:3000.
Without Redis settings it uses temporary memory storage. The local admin password is
`local-admin-password` unless `.env` sets one.
