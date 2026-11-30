import { route, requireRedis, readBody, text, HttpError } from '../_lib/http.js';
import { requireAdmin } from '../_lib/auth.js';
import { listOrders, getOrder, saveOrder, removeOrder, STATUSES } from '../_lib/repositories/orders.js';

const guard = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  requireAdmin(req);
  requireRedis();
};

export default route({
  async GET(req, res) {
    guard(req, res);
    res.status(200).json({ orders: await listOrders() });
  },
  async PATCH(req, res) {
    guard(req, res);
    const { orderId, status } = readBody(req);
    if (!STATUSES.includes(status)) throw new HttpError(400, 'Unknown status');
    const order = await getOrder(text(orderId, 40));
    if (!order) throw new HttpError(404, 'Order not found');
    await saveOrder({ ...order, status });
    res.status(200).json({ ok: true });
  },
  async DELETE(req, res) {
    guard(req, res);
    await removeOrder(text(req.query?.id, 40));
    res.status(200).json({ ok: true });
  }
});
