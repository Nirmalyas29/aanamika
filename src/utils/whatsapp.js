import { SITE } from '../config/site.js';
import { formatPrice } from './format.js';

const digits = (n) => String(n).replace(/\D/g, '');

export function buildOrderLink(product) {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const lines = [
    'Namaskar Aanamika! I would like to order:',
    '',
    `${product.name} (${product.nameBn})`,
    `Code: ${product.id}`,
    `Price: ${formatPrice(product.price)}`,
    `Link: ${origin}/product/${product.slug}`,
    '',
    'Please share colour availability and advance payment details. (I understand there is no COD.)',
  ];
  return `https://wa.me/${digits(SITE.whatsappNumber)}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export const buildGeneralLink = (text = 'Namaskar Aanamika! I have a question about your Jamdani collection.') =>
  `https://wa.me/${digits(SITE.whatsappNumber)}?text=${encodeURIComponent(text)}`;
