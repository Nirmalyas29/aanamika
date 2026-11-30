import { SITE } from '../config/site.js';
export const formatPrice = (n) =>
  new Intl.NumberFormat(SITE.locale, { style: 'currency', currency: SITE.currency, maximumFractionDigits: 0 }).format(n);

export const AVAILABILITY = {
  'in-stock': { label: 'In stock', labelBn: 'পাওয়া যাচ্ছে', tone: 'text-wa' },
  'made-to-order': { label: 'Made to order', labelBn: 'অর্ডারে বোনা হয়', tone: 'text-gold-600' },
  'sold-out': { label: 'Sold out', labelBn: 'শেষ', tone: 'text-clay-600' },
};
