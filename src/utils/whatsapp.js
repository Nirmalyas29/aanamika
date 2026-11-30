import { whatsappNumber } from '../config/index.js';
import { bulkRateFor } from '../../shared/pricing.js';
import { formatINR } from './format.js';

export const buildWhatsAppUrl = (text) => `https://wa.me/${whatsappNumber()}?text=${encodeURIComponent(text)}`;

export function productOrderUrl(product, pincode, qty = 1, color = product.colors[0], size = product.sizes[0], rules) {
  const estTotal = Math.round(product.price * qty * (1 - bulkRateFor(qty, rules)));
  return buildWhatsAppUrl(
    [
      'Namaste Aanamika! I want to order this item:',
      `• Product: ${product.title}`,
      `• SKU: ${product.sku}`,
      `• Color: ${color} | Size: ${size}`,
      `• Quantity: ${qty} unit(s)`,
      `• Estimated Total: ${formatINR(estTotal)} (COD / WhatsApp Verified)`,
      `• Delivery Pincode: ${pincode}`,
      'Please confirm availability and dispatch timeline.'
    ].join('\n')
  );
}

export function orderMessage({ orderId, items, totals, coupon, customer }) {
  return [
    '🛍️ *NEW AANAMIKA WHATSAPP ORDER*',
    `Order Ref: *${orderId}*`,
    '------------------------',
    ...items.map(
      (i, n) => `${n + 1}. ${i.title} [${i.sku}] (${i.color}, ${i.size}) x${i.qty} = ${formatINR(i.price * i.qty)}`
    ),
    '------------------------',
    `Subtotal: ${formatINR(totals.subtotal)}`,
    totals.bulkDiscount > 0 ? `Multi-Piece Savings: -${formatINR(totals.bulkDiscount)}` : null,
    totals.couponDiscount > 0 ? `Promo (${coupon}): -${formatINR(totals.couponDiscount)}` : null,
    totals.shipping > 0 ? `Delivery: ${formatINR(totals.shipping)}` : 'Delivery: FREE',
    `*Order Total: ${formatINR(totals.total)}*`,
    '------------------------',
    `Customer: ${customer.name} (${customer.phone})`,
    `Address: ${customer.address}, ${customer.city} - ${customer.pincode}`,
    `Mode: ${customer.preference}`,
    customer.notes ? `Notes: ${customer.notes}` : null
  ]
    .filter(Boolean)
    .join('\n');
}
