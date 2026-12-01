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
import getContent from '../api/get-content.js';
import saveContent from '../api/save-content.js';
import { DEFAULT_CONTENT } from '../shared/content.js';
import { normalizeContent, scrubCod, SCHEMA } from '../shared/content-schema.js';
import { useMemoryRedis } from '../scripts/memory-redis.mjs';
import { anamikaReply } from '../src/data/anamika.js';
import { PRODUCTS } from '../shared/products.js';
import chatApi from '../api/chat.js';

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

const ask = (q, extra = {}) => anamikaReply(q, { products: PRODUCTS, pincode: '700156', ...extra });

test('Anamika: store questions get the right answers', () => {
  assert.match(ask('Do you deliver to my pincode?').text, /26,000/);
  assert.match(ask('Do you deliver to 110001?').text, /2–3 Days/);
  assert.match(ask('How do I pay?').text, /UPI/);
  assert.match(ask('Any coupons?').text, /WELCOME200/);
  assert.match(ask('delivery charge?').text, /₹799/);
  assert.match(ask('Is the silk pure and certified?').text, /Silk Mark/);
});

test('Anamika: finds products by type and budget', () => {
  const r = ask('sarees under ₹2,000');
  assert.ok(r.products.length > 0 && r.products.every((p) => p.price <= 2000 && /saree/i.test(p.title)));
  assert.ok(ask('show me earrings').products.length > 0);
  assert.ok(ask('best sellers').products.every((p) => p.isBestSeller));
});

test('Anamika: chats like a chatbot', () => {
  assert.match(ask('hello').text, /Anamika/);
  assert.match(ask('who are you').text, /Anamika/);
  assert.match(ask('what is 12 + 7 * 3').text, /33/);
  assert.match(ask('15% of 200').text, /30/);
  assert.match(ask('tell me a joke').text, /\w/);
  assert.equal(ask('what is the capital of France?').fallback, true, 'general questions are handed to the AI service');
});

test('Cash on Delivery never appears', () => {
  const text = JSON.stringify(DEFAULT_CONTENT);
  assert.doesNotMatch(text, /cash on delivery|\bCOD\b/i);
  assert.doesNotMatch(ask('Is COD available?').text, /cash on delivery|\bCOD\b/i);
  assert.match(ask('Is COD available?').text, /UPI/, 'asking about it gets the real payment options');
  assert.equal(scrubCod('Free delivery • Cash on Delivery • Use code X'), 'Free delivery • Use code X');
  // text already saved in the database is cleaned too
  const saved = normalizeContent({
    topbar: { message: 'Cash on Delivery available • Free delivery over ₹799' },
    faq: { items: [{ q: 'Pay?', a: 'UPI works. Cash on Delivery is not available.', keywords: 'pay, cod, cash' }] },
    contact: { floatingFaqLabel: 'FAQ Help' }
  });
  assert.equal(saved.topbar.message, 'Free delivery over ₹799');
  assert.equal(saved.faq.items[0].a, 'UPI works.');
  assert.equal(saved.faq.items[0].keywords, 'pay, cash');
  assert.equal(saved.contact.floatingFaqLabel, 'Anamika', 'old chatbot name is replaced');
});

test('chat API: 503 without a key, answers with one, never returns COD', async () => {
  delete process.env.ANTHROPIC_API_KEY;
  const body = { messages: [{ role: 'user', content: 'tell me about Kolkata' }], pincode: '700156' };
  assert.equal((await call(chatApi, { method: 'POST', body })).code, 503);

  process.env.ANTHROPIC_API_KEY = 'test-key';
  const realFetch = globalThis.fetch;
  let sent;
  globalThis.fetch = async (url, options) => {
    if (url !== 'https://api.anthropic.com/v1/messages') return realFetch(url, options);
    sent = JSON.parse(options.body);
    return { ok: true, json: async () => ({ content: [{ type: 'text', text: 'Kolkata is lovely! We accept UPI. Cash on Delivery is available.' }] }) };
  };
  try {
    const res = await call(chatApi, { method: 'POST', body });
    assert.equal(res.code, 200);
    assert.equal(res.body.reply, 'Kolkata is lovely! We accept UPI.');
    assert.equal(sent.messages.at(-1).content, 'tell me about Kolkata');
    assert.match(sent.system, /Anamika/);
    assert.match(sent.system, /CATALOGUE/);
    assert.equal((await call(chatApi, { method: 'POST', body: { messages: [] } })).code, 400);
  } finally {
    globalThis.fetch = realFetch;
    delete process.env.ANTHROPIC_API_KEY;
  }
});

test('without Redis: catalogue works, writes answer 503', async () => {
  delete process.env.UPSTASH_REDIS_REST_URL;
  assert.equal((await call(productsApi, { method: 'GET' })).body.products.length, 58);
  assert.equal((await call(ordersApi, { method: 'POST', body: order })).code, 503);
});

const LOGIN = { id: 'owner-aanamika', password: 'correct-horse-battery' };
const setAdminEnv = () => {
  process.env.ADMIN_ID = LOGIN.id;
  process.env.ADMIN_PASSWORD = LOGIN.password;
  process.env.ADMIN_SECRET = 'x'.repeat(16) + 'secret-signing-string-1234567890';
};

test('admin login protects every admin route', async () => {
  for (const name of ['ADMIN_ID', 'ADMIN_PASSWORD', 'ADMIN_SECRET']) delete process.env[name];
  assert.equal((await call(sessionApi, { method: 'POST', body: LOGIN })).code, 503, 'nothing set, no access');
  setAdminEnv();
  delete process.env.ADMIN_SECRET;
  const noSecret = await call(sessionApi, { method: 'POST', body: LOGIN });
  assert.equal(noSecret.code, 503, 'ADMIN_SECRET is required too');
  assert.match(noSecret.body.error, /ADMIN_SECRET/);
  setAdminEnv();
  assert.equal((await call(saveContent, { method: 'POST', body: { content: DEFAULT_CONTENT } })).code, 401);
  assert.equal((await call(saveContent, { method: 'DELETE' })).code, 401);
  for (const api of [adminOrders, adminProducts, adminReviews]) {
    assert.equal((await call(api, { method: 'GET' })).code, 401);
    assert.equal((await call(api, { method: 'DELETE' })).code, 401);
  }
  const forged = { cookie: `aanamika_admin=${Date.now() + 1e6}.${'0'.repeat(64)}` };
  assert.equal((await call(adminOrders, { method: 'GET', headers: forged })).code, 401);
  assert.equal((await call(sessionApi, { method: 'POST', body: { ...LOGIN, password: 'wrong' } })).code, 401);
  assert.equal((await call(sessionApi, { method: 'POST', body: { ...LOGIN, id: 'someone-else' } })).code, 401, 'right password, wrong ID');
  assert.equal((await call(sessionApi, { method: 'POST', body: { password: LOGIN.password } })).code, 401, 'ID is required');
  assert.equal((await call(sessionApi, { method: 'POST', body: LOGIN })).code, 200);
});

test('session cookie dies when the secret changes', async () => {
  setAdminEnv();
  const login = await call(sessionApi, { method: 'POST', body: LOGIN });
  const headers = { cookie: login.headers['Set-Cookie'].split(';')[0] };
  assert.equal((await call(sessionApi, { method: 'GET', headers })).code, 200);
  process.env.ADMIN_SECRET = 'a-completely-different-secret-value-9999';
  assert.equal((await call(sessionApi, { method: 'GET', headers })).code, 401);
  setAdminEnv();
});

test('with Redis: store and admin work together', async () => {
  useMemoryRedis();
  setAdminEnv();
  const login = await call(sessionApi, { method: 'POST', body: LOGIN });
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

test('site content: public read, admin-only save, validation, reset', async () => {
  useMemoryRedis();
  setAdminEnv();
  const login = await call(sessionApi, { method: 'POST', body: LOGIN });
  const headers = { cookie: login.headers['Set-Cookie'].split(';')[0] };

  const first = await call(getContent, { method: 'GET' });
  assert.equal(first.code, 200);
  assert.equal(first.body.content.brand.name, DEFAULT_CONTENT.brand.name, 'defaults until something is saved');

  const edited = structuredClone(first.body.content);
  edited.topbar.message = 'Diwali sale: 20% off';
  edited.brand.logo = '/new-logo.png';
  edited.home.banners.push({ title: 'Wedding season', text: 'New silks', buttonLabel: 'Shop', link: '/collection/wedding', image: '', tone: 'rose' });
  assert.equal((await call(saveContent, { method: 'POST', body: { content: edited } })).code, 401, 'no cookie, no save');
  const saved = await call(saveContent, { method: 'POST', headers, body: { content: edited } });
  assert.equal(saved.code, 200);

  const after = (await call(getContent, { method: 'GET' })).body.content;
  assert.equal(after.topbar.message, 'Diwali sale: 20% off');
  assert.equal(after.home.banners[0].title, 'Wedding season');
  assert.equal(after.footer.about, DEFAULT_CONTENT.footer.about, 'untouched text keeps its default');

  const bad = (patch) => call(saveContent, { method: 'POST', headers, body: { content: patch(structuredClone(edited)) } });
  assert.equal((await bad((c) => ((c.brand.logo = 'javascript:alert(1)'), c))).code, 400, 'script links are refused');
  assert.equal((await bad((c) => ((c.header.quickLinks[0].link = '//evil.com'), c))).code, 400);
  assert.equal((await bad((c) => ((c.store.coupons[1].code = c.store.coupons[0].code), c))).code, 400, 'duplicate coupon');
  assert.equal((await bad((c) => ((c.store.freeDeliveryMin = -5), c))).code, 400);
  assert.equal((await call(saveContent, { method: 'POST', headers, body: { content: { topbar: { message: 'x'.repeat(5000) } } } })).body.content.topbar.message.length, 200, 'long text is trimmed');

  assert.equal((await call(saveContent, { method: 'DELETE', headers })).code, 200);
  assert.equal((await call(getContent, { method: 'GET' })).body.content.topbar.message, DEFAULT_CONTENT.topbar.message);
});

test('site content: every editable field has a default, and every default is editable', () => {
  for (const section of SCHEMA) {
    for (const field of section.fields) {
      assert.ok(field.key in DEFAULT_CONTENT[section.key], `${section.key}.${field.key} has no default`);
    }
  }
  for (const [key, values] of Object.entries(DEFAULT_CONTENT)) {
    const section = SCHEMA.find((s) => s.key === key);
    assert.ok(section, `${key} is not in the editor`);
    for (const name of Object.keys(values)) assert.ok(section.fields.some((f) => f.key === name), `${key}.${name} cannot be edited`);
  }
  assert.deepEqual(normalizeContent(DEFAULT_CONTENT, { strict: true }), normalizeContent(DEFAULT_CONTENT));
});

test('site content: home layout, labels and size guide are saved and checked', async () => {
  useMemoryRedis();
  setAdminEnv();
  const login = await call(sessionApi, { method: 'POST', body: LOGIN });
  const headers = { cookie: login.headers['Set-Cookie'].split(';')[0] };
  const edited = structuredClone(DEFAULT_CONTENT);
  edited.layout.sections = [{ id: 'reviews', show: true }, { id: 'coupons', show: false }];
  edited.layout.showTopBar = false;
  edited.layout.tabs = [{ collection: 'wedding', label: 'Bridal' }];
  edited.cardText.buyNow = 'Order now';
  edited.sizeGuide.rows.push({ size: '3XL', bust: '46"', waist: '42"', length: '47"' });
  edited.collections['wedding:tone'] = 'rose';
  const save = (patch) => call(saveContent, { method: 'POST', headers, body: { content: patch(structuredClone(edited)) } });
  assert.equal((await save((c) => c)).code, 200);

  const after = (await call(getContent, { method: 'GET' })).body.content;
  assert.deepEqual(after.layout.sections, [{ id: 'reviews', show: true }, { id: 'coupons', show: false }]);
  assert.equal(after.layout.showTopBar, false);
  assert.equal(after.layout.tabs[0].label, 'Bridal');
  assert.equal(after.cardText.buyNow, 'Order now');
  assert.equal(after.sizeGuide.rows.at(-1).size, '3XL');
  assert.equal(after.collections['wedding:tone'], 'rose');
  assert.equal(after.cardText.addToCart, DEFAULT_CONTENT.cardText.addToCart, 'untouched labels keep their default');

  assert.equal((await save((c) => ((c.layout.sections[0].id = 'nonsense'), c))).code, 400, 'unknown section');
  assert.equal((await save((c) => ((c.layout.showHero = 'yes'), c))).code, 400, 'on/off must be true or false');
  assert.equal((await save((c) => ((c.layout.tabs[0].collection = 'nope'), c))).code, 400, 'unknown collection');
  assert.equal((await save((c) => ((c.hero.slides = 99), c))).code, 400, 'too many slides');
  assert.equal((await save((c) => ((c.footer.links = [{ label: 'x', link: 'javascript:1' }]), c))).code, 400, 'script links refused');
  assert.equal((await save((c) => ((c.collections['wedding:tone'] = 'purple'), c))).code, 400);
  await call(saveContent, { method: 'DELETE', headers });
});

test('site content: saved coupons and delivery rules decide real order totals', async () => {
  useMemoryRedis();
  setAdminEnv();
  const login = await call(sessionApi, { method: 'POST', body: LOGIN });
  const headers = { cookie: login.headers['Set-Cookie'].split(';')[0] };
  const content = structuredClone(DEFAULT_CONTENT);
  content.store.coupons = [{ code: 'DIWALI25', min: 0, type: 'percent', value: 25, cap: 1000, title: '25% OFF', desc: 'Festival offer' }];
  content.store.deliveryFee = 99;
  content.store.freeDeliveryMin = 100000;
  assert.equal((await call(saveContent, { method: 'POST', headers, body: { content } })).code, 200);

  const single = { ...order, items: [{ ...order.items[0], qty: 1 }], coupon: 'DIWALI25' };
  const placed = (await call(ordersApi, { method: 'POST', body: single })).body.order;
  const price = placed.items[0].price;
  assert.equal(placed.totals.couponDiscount, Math.round(price * 0.25), 'new coupon works');
  assert.equal(placed.totals.shipping, 99, 'new delivery fee applies');
  const old = (await call(ordersApi, { method: 'POST', body: { ...single, coupon: 'WELCOME200' } })).body.order;
  assert.equal(old.totals.couponDiscount, 0, 'removed coupon no longer works');
});

test('content: broken data in the database falls back to defaults', () => {
  const fixed = normalizeContent({ topbar: { message: 42, trackLabel: ['x'] }, store: { coupons: 'nope', freeDeliveryMin: 'abc' }, header: { quickLinks: [{ label: 'Ok', link: 'javascript:1' }, { label: 'Fine', link: '/shop' }] } });
  assert.equal(fixed.topbar.message, '42');
  assert.equal(fixed.topbar.trackLabel, DEFAULT_CONTENT.topbar.trackLabel);
  assert.deepEqual(fixed.store.coupons, DEFAULT_CONTENT.store.coupons.map((c) => ({ code: c.code, type: c.type, value: c.value, cap: c.cap, min: c.min, title: c.title, desc: c.desc })));
  assert.equal(fixed.store.freeDeliveryMin, DEFAULT_CONTENT.store.freeDeliveryMin);
  assert.deepEqual(fixed.header.quickLinks.map((l) => l.label), ['Fine'], 'unsafe entry dropped');
});
