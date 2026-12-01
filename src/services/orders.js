import { api } from './api.js';
import { buildWhatsAppUrl, orderMessage } from '../utils/whatsapp.js';
import { formatDate } from '../utils/format.js';

/**
 * Saves the order on the server and returns the WhatsApp receipt.
 * If the database is unreachable the customer can still order over WhatsApp;
 * such references carry a "W" and are not in the database.
 */
export async function placeOrder({ lines, totals, coupon, customer }) {
  let order;
  try {
    const items = lines.map(({ id, color, size, qty }) => ({ id, color, size, qty }));
    ({ order } = await api.createOrder({ items, coupon, customer }));
  } catch (err) {
    if (err.status === 400) throw err;
    const ref = `ANM-${new Date().getFullYear()}-W${Math.floor(1000 + Math.random() * 9000)}`;
    order = { orderId: ref, items: lines, totals, coupon, customer };
  }
  const summaryText = orderMessage(order);
  return {
    orderId: order.orderId,
    // references with a "W" were not stored on the server (see above)
    saved: !/-W\d+$/.test(order.orderId),
    date: formatDate(Date.now()),
    total: order.totals.total,
    items: order.items,
    totals: order.totals,
    coupon: order.coupon || null,
    customer: order.customer,
    summaryText,
    waUrl: buildWhatsAppUrl(summaryText)
  };
}
