import test from 'node:test';
import assert from 'node:assert/strict';
import { priceBag } from '../shared/pricing.js';
import ordersApi from '../api/orders.js';
import reviewsApi from '../api/reviews.js';
import productsApi from '../api/products.js';
import sessionApi from '../api/admin/session.js';
import adminOrders from '../api/admin/orders.js';
import adminProducts from '../api/admin/products.js';
import adminReviews from '../api/admin/reviews.js';
import { useMemoryRedis } from '../scripts/memory-redis.mjs';
import { faqReply } from '../src/data/faq.js';

const call = async (handler, req) => {
  const res = {
    code: 200,
    headers: {},
    setHeader(k, v) { this.headers[k] = v; },
    status(c) { this.code = c; return this; },
    json(body) { this.body = body; return this; }
  };
  await handler({ query: {}, ...req, headers: { 'content-type': 'application/json', ...req.headers } }, res);
  return res;
};

const order = {
  items: [{ id: 'anm-101', color: 'Midnight Navy', size: 'Free Size (6.3m with Blouse)', qty: 2, price: 1 }],
  customer: { name: 'Test', phone: '9830000001', address: 'Street 1', city: 'Kolkata', pincode: '700156' }
};

test('pricing: bulk discount and coupon minimum', () => {
  const line = { price: 1000, mrp: 2000, qty: 1 };
  assert.equal(priceBag([line], 'WELCOME200').total, 1000);
  assert.equal(priceBag([{ ...line, qty: 2 }], 'WELCOME200').total, 1600);
  assert.equal(priceBag([{ ...line, qty: 5 }]).total, 4100);
  assert.equal(priceBag([line], 'constructor').total, 1000);
  assert.equal(priceBag([], 'FIRST100').total, 0);
});

test('pricing: new coupons, caps and delivery fee', () => {
  const line = (price, qty = 1) => ({ price, mrp: price * 2, qty });
  assert.equal(priceBag([line(5000)], 'SILK10').couponDiscount, 500, 'capped at 500');
  assert.equal(priceBag([line(2000)], 'SILK10').couponDiscount, 0, 'below minimum');
  assert.equal(priceBag([line(2000)], 'WINTER20').couponDiscount, 400);
  assert.equal(priceBag([line(500)]).shipping, 49);
  assert.equal(priceBag([line(500)]).total, 549);
  assert.equal(priceBag([line(900)]).shipping, 0);
});

test('FAQ: pincode question is not answered as COD', () => {
  assert.match(faqReply('Do you deliver to my pincode?', '700156'), /26,000/);
  assert.match(faqReply('COD Available?', '700156'), /Cash on Delivery/);
});

test('without Redis: catalogue works, writes answer 503', async () => {
  delete process.env.UPSTASH_REDIS_REST_URL;
  assert.equal((await call(productsApi, { method: 'GET' })).body.products.length, 58);
  assert.equal((await call(ordersApi, { method: 'POST', body: order })).code, 503);
});

test('admin login protects every admin route', async () => {
  delete process.env.ADMIN_PASSWORD;
  assert.equal((await call(sessionApi, { method: 'POST', body: { password: '' } })).code, 503, 'no password, no access');
  process.env.ADMIN_PASSWORD = 'correct-horse-battery';
  for (const api of [adminOrders, adminProducts, adminReviews]) {
    assert.equal((await call(api, { method: 'GET' })).code, 401);
    assert.equal((await call(api, { method: 'DELETE' })).code, 401);
  }
  const forged = { cookie: `aanamika_admin=${Date.now() + 1e6}.${'0'.repeat(64)}` };
  assert.equal((await call(adminOrders, { method: 'GET', headers: forged })).code, 401);
  assert.equal((await call(sessionApi, { method: 'POST', body: { password: 'wrong' } })).code, 401);
});

test('with Redis: store and admin work together', async () => {
  useMemoryRedis();
  process.env.ADMIN_PASSWORD = 'correct-horse-battery';
  const login = await call(sessionApi, { method: 'POST', body: { password: 'correct-horse-battery' } });
  assert.match(login.headers['Set-Cookie'], /HttpOnly; SameSite=Strict.*Secure/);
  const headers = { cookie: login.headers['Set-Cookie'].split(';')[0] };
  const admin = (api, method, extra) => call(api, { method, headers, ...extra });

  // order
  const placed = await call(ordersApi, { method: 'POST', body: order });
  assert.equal(placed.code, 201);
  assert.equal(placed.body.order.totals.total, 6298, 'browser price is ignored');
  const { orderId } = placed.body.order;
  await admin(adminOrders, 'PATCH', { body: { orderId, status: 'shipped' } });
  assert.equal((await admin(adminOrders, 'GET')).body.orders[0].status, 'shipped');
  assert.equal((await call(ordersApi, { method: 'GET' })).code, 405);

  // product price change reaches the store and new orders
  const [first] = (await admin(adminProducts, 'GET')).body.products;
  const saved = await admin(adminProducts, 'POST', { body: { product: { ...first, price: 3000 } } });
  assert.equal(saved.body.product.slug, first.slug, 'link stays the same');
  assert.equal((await call(productsApi, { method: 'GET' })).body.products[0].price, 3000);
  assert.equal((await call(ordersApi, { method: 'POST', body: order })).body.order.totals.total, 5400);
  const bad = await admin(adminProducts, 'POST', { body: { product: { ...first, image: 'javascript:alert(1)' } } });
  assert.equal(bad.code, 400);

  // review stays hidden until approved
  const review = { productId: 'anm-101', author: 'A', rating: 5, comment: 'Nice' };
  assert.equal((await call(reviewsApi, { method: 'POST', body: review })).code, 202);
  const visible = async () => (await call(reviewsApi, { method: 'GET', query: { productId: 'anm-101' } })).body.reviews;
  assert.equal((await visible()).length, 0);
  const [{ id }] = (await admin(adminReviews, 'GET')).body.reviews;
  await admin(adminReviews, 'PATCH', { body: { id, approved: true } });
  assert.equal((await visible()).length, 1);

  // deleting every product leaves an empty shop, not the defaults
  for (const p of (await admin(adminProducts, 'GET')).body.products) {
    await admin(adminProducts, 'DELETE', { query: { id: p.id } });
  }
  assert.equal((await call(productsApi, { method: 'GET' })).body.products.length, 0);
});
