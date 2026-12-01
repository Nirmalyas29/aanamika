# Aanamika Store

Handloom storefront with WhatsApp ordering. React + Tailwind (built with esbuild), Vercel serverless API, Redis, and an admin panel at `/admin` where you can edit the products and almost all of the website text.

## Pages

`/` home landing page, `/shop` all products with filters, `/category/<name>` and `/collection/<name>` landing pages
(deals, best-sellers, new-arrivals, under-499/999/1999, silk-mark, wedding, festive, summer, winter, gifting),
`/product/<slug>`, `/cart`, `/checkout` (address, summary, WhatsApp payment), `/offers` (coupons), `/wishlist`.
Coupons and delivery fees live in `shared/pricing.js`; more products go in `shared/more-products.js` or the admin panel.
If Redis already holds a catalogue, the admin panel's version is shown instead of these defaults.

## Structure

```
api/            server functions: products, orders, reviews, get-content (public), save-content (admin only)
  admin/        login, orders, products, reviews (login protected)
  _lib/         Redis client, auth, validation, repositories
shared/         default products, pricing rules and default site text (content.js), used by site and API
                content-schema.js lists every editable field and checks what is saved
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
   - `ADMIN_ID`: your login name, at least 3 characters
   - `ADMIN_PASSWORD`: at least 10 characters; use a long, unique one
   - `ADMIN_SECRET`: a long random string (32+ characters) that signs the login. Run `npm run secret` to make one.
4. Deploy. The store is at `/`, the admin panel at `/admin`.

Without Redis the store shows the default products and orders go over WhatsApp (references
containing `W` are not stored). The admin panel logs in but cannot save anything.

## Add Redis later

1. In Vercel's Storage / Marketplace tab, add Upstash Redis and connect it to the project.
2. Check that `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` exist
   (`KV_REST_API_URL` and `KV_REST_API_TOKEN` also work). A plain `redis://` URL will not work.
3. Redeploy. No code changes are needed.

## Admin panel

- **Log in** at `/admin` with `ADMIN_ID` and `ADMIN_PASSWORD`. The eye icon in the password box shows or hides what you type.
  Changing any of the three variables logs every admin out.
- **Site content:** every word, label, link, picture and colour on the storefront can be edited here. Use the search box
  at the top of the list to find any text (try "button", "cart" or "footer"). The sections cover:
  brand, logo and favicon; page title; announcement bar; top bar; header and menu; hero banner (how many best sellers,
  how fast they rotate, show or hide the side panel); **Home page layout** (show, hide and re-order every home section,
  the trending tabs, the collection tiles, how many products each part shows); product cards and category pages;
  size guide (table and text); promo banners; customer quotes; collection pages (title, text and banner colour);
  offers page; prices, delivery, multi-piece savings and coupons; WhatsApp number and menu; the Anamika chatbot;
  shop filters; product page (buy box, tabs, review form); cart, price details and coupon box; checkout and address
  form; pop-ups; main colour; footer (trust points, links, social links, policies).
  Press **Save changes**; the live store updates immediately. **Reset to defaults** brings back the original text
  (products, orders and reviews are not touched). Everything you can edit is listed in `shared/content-schema.js`,
  and the original text is in `shared/content.js`. To make a new piece of text editable, add it to both files and read
  it in the component with `useContent()`.
- **Anamika chatbot:** works out of the box with built-in answers. To let her chat about anything, add `ANTHROPIC_API_KEY` in Vercel (optional `CHAT_MODEL`). Without it nothing breaks.
- **Orders:** see details, filter by status, change status, message the customer, delete.
- **Products:** add, edit, delete. Photos are links, or files you put in `public/`.
- **Reviews:** approve, hide, delete.

## Run on your computer

Needs Node 22. `npm install`, then `npm run dev`, and open http://localhost:3000.
Without Redis settings it uses temporary memory storage. The local admin login is ID `admin` and password
`local-admin-password` unless `.env` sets `ADMIN_ID`, `ADMIN_PASSWORD` and `ADMIN_SECRET`.
