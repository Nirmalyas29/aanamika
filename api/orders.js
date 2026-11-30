import { route, requireRedis, readBody, rateLimit, text, HttpError } from './_lib/http.js';
import { listProducts } from './_lib/repositories/products.js';
import { nextOrderId, saveOrder } from './_lib/repositories/orders.js';
import { readContent } from './_lib/repositories/content.js';
import { priceBag, rulesFrom, MAX_QTY } from '../shared/pricing.js';

// Create only. There is deliberately no public GET: orders hold customer details.
export default route({
  async POST(req, res) {
    requireRedis();
    await rateLimit(req, 'orders', 10, 600);
    const body = readBody(req);

    const customer = {
      name: text(body.customer?.name, 80),
      phone: text(body.customer?.phone, 20),
      address: text(body.customer?.address, 300),
      city: text(body.customer?.city, 60),
      pincode: text(body.customer?.pincode, 6),
      preference: text(body.customer?.preference, 80),
      notes: text(body.customer?.notes, 300)
    };
    const digits = customer.phone.replace(/\D/g, '');
    if (!customer.name || !customer.address || !customer.city) throw new HttpError(400, 'Missing delivery details');
    if (digits.length < 10 || digits.length > 13) throw new HttpError(400, 'Invalid phone number');
    if (!/^\d{6}$/.test(customer.pincode)) throw new HttpError(400, 'Invalid pincode');
    if (!Array.isArray(body.items) || !body.items.length || body.items.length > 30) {
      throw new HttpError(400, 'Invalid items');
    }

    // Prices always come from the catalogue, never from the browser.
    const catalogue = await listProducts();
    const items = body.items.map((line) => {
      const product = catalogue.find((p) => p.id === line?.id);
      const qty = Number(line?.qty);
      if (!product || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) throw new HttpError(400, 'Invalid items');
      if (!product.colors.includes(line.color) || !product.sizes.includes(line.size)) {
        throw new HttpError(400, 'Invalid colour or size');
      }
      const { id, sku, title, price, mrp } = product;
      return { id, sku, title, price, mrp, color: line.color, size: line.size, qty };
    });

    const coupon = text(body.coupon, 20).toUpperCase();
    // Coupons, delivery fee and multi-piece savings come from the admin's saved rules.
    const totals = priceBag(items, coupon, rulesFrom(await readContent()));
    const order = {
      orderId: await nextOrderId(),
      createdAt: new Date().toISOString(),
      status: 'new',
      items,
      coupon: totals.couponDiscount ? coupon : null,
      totals,
      customer
    };
    await saveOrder(order);
    res.status(201).json({ order });
  }
});
