// One source of truth for prices: the browser shows it, the server re-checks it.
// Coupons, delivery fee and multi-piece savings are editable in the admin panel (Site content > Prices & coupons);
// the values below are only the defaults used until something is saved.
export const MAX_QTY = 50;
export const FREE_DELIVERY_MIN = 799;
export const DELIVERY_FEE = 49;

// type "flat": value is rupees off. type "percent": value is % off, capped at `cap` rupees (0 = no cap).
// `min` is checked against the bag subtotal.
export const DEFAULT_COUPONS = [
  { code: 'WELCOME200', min: 1499, type: 'flat', value: 200, cap: 0, title: '₹200 OFF', desc: 'Flat ₹200 off on orders of ₹1,499 and above' },
  { code: 'FESTIVE15', min: 0, type: 'percent', value: 15, cap: 0, title: '15% OFF', desc: '15% off on your whole bag, no minimum order' },
  { code: 'FIRST100', min: 0, type: 'flat', value: 100, cap: 0, title: '₹100 OFF', desc: 'Flat ₹100 off on your first order' },
  { code: 'COTTON12', min: 999, type: 'percent', value: 12, cap: 300, title: '12% OFF', desc: '12% off up to ₹300 on orders of ₹999 and above' },
  { code: 'WINTER20', min: 1999, type: 'percent', value: 20, cap: 600, title: '20% OFF', desc: '20% off up to ₹600 on orders of ₹1,999 and above' },
  { code: 'FLAT300', min: 2499, type: 'flat', value: 300, cap: 0, title: '₹300 OFF', desc: 'Flat ₹300 off on orders of ₹2,499 and above' },
  { code: 'SILK10', min: 2999, type: 'percent', value: 10, cap: 500, title: '10% OFF', desc: '10% off up to ₹500 on orders of ₹2,999 and above' },
  { code: 'MEGA500', min: 4999, type: 'flat', value: 500, cap: 0, title: '₹500 OFF', desc: 'Flat ₹500 off on orders of ₹4,999 and above' }
];

export const DEFAULT_BULK_TIERS = [
  { units: 5, percent: 18 },
  { units: 2, percent: 10 }
];

export const DEFAULT_RULES = {
  freeDeliveryMin: FREE_DELIVERY_MIN,
  deliveryFee: DELIVERY_FEE,
  bulkTiers: DEFAULT_BULK_TIERS,
  coupons: DEFAULT_COUPONS
};

/** The price rules inside a content object (see shared/content.js). */
export const rulesFrom = (content) => ({
  freeDeliveryMin: content.store.freeDeliveryMin,
  deliveryFee: content.store.deliveryFee,
  bulkTiers: content.store.bulkTiers,
  coupons: content.store.coupons
});

export const couponList = (rules = DEFAULT_RULES) => rules.coupons;

export const findCoupon = (rules, code) => rules.coupons.find((c) => c.code === String(code ?? '').trim().toUpperCase()) ?? null;

function couponAmount(coupon, amount) {
  if (coupon.type === 'percent') {
    const off = Math.round((amount * coupon.value) / 100);
    return coupon.cap > 0 ? Math.min(off, coupon.cap) : off;
  }
  return coupon.value;
}

export function bulkRateFor(units, rules = DEFAULT_RULES) {
  const tier = [...rules.bulkTiers].sort((a, b) => b.units - a.units).find((t) => units >= t.units);
  return tier ? tier.percent / 100 : 0;
}

export function priceBag(lines, couponCode, rules = DEFAULT_RULES) {
  const units = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0);
  const mrpTotal = lines.reduce((n, l) => n + l.mrp * l.qty, 0);
  const bulkRate = bulkRateFor(units, rules);
  const bulkDiscount = Math.round(subtotal * bulkRate);
  const coupon = findCoupon(rules, couponCode);
  const couponDiscount =
    coupon && units > 0 && subtotal >= coupon.min
      ? Math.min(couponAmount(coupon, subtotal - bulkDiscount), subtotal - bulkDiscount)
      : 0;
  const afterDiscounts = subtotal - bulkDiscount - couponDiscount;
  const shipping = units === 0 || afterDiscounts >= rules.freeDeliveryMin ? 0 : rules.deliveryFee;
  return {
    units, subtotal, mrpTotal, bulkRate, bulkDiscount, couponDiscount, shipping,
    total: afterDiscounts + shipping,
    savings: mrpTotal - afterDiscounts
  };
}
