// One source of truth for prices: the browser shows it, the server re-checks it.
export const MAX_QTY = 50;
export const FREE_DELIVERY_MIN = 799;
export const DELIVERY_FEE = 49;

const pct = (rate, cap) => (amount) => Math.min(Math.round(amount * rate), cap);

// `min` is checked against the bag subtotal. `discount` gets the amount after multi-piece savings.
export const COUPONS = {
  WELCOME200: { min: 1499, title: '₹200 OFF', desc: 'Flat ₹200 off on orders of ₹1,499 and above', discount: () => 200 },
  FESTIVE15: { min: 0, title: '15% OFF', desc: '15% off on your whole bag, no minimum order', discount: (a) => Math.round(a * 0.15) },
  FIRST100: { min: 0, title: '₹100 OFF', desc: 'Flat ₹100 off on your first order', discount: () => 100 },
  COTTON12: { min: 999, title: '12% OFF', desc: '12% off up to ₹300 on orders of ₹999 and above', discount: pct(0.12, 300) },
  WINTER20: { min: 1999, title: '20% OFF', desc: '20% off up to ₹600 on orders of ₹1,999 and above', discount: pct(0.2, 600) },
  FLAT300: { min: 2499, title: '₹300 OFF', desc: 'Flat ₹300 off on orders of ₹2,499 and above', discount: () => 300 },
  SILK10: { min: 2999, title: '10% OFF', desc: '10% off up to ₹500 on orders of ₹2,999 and above', discount: pct(0.1, 500) },
  MEGA500: { min: 4999, title: '₹500 OFF', desc: 'Flat ₹500 off on orders of ₹4,999 and above', discount: () => 500 }
};

export const couponList = () => Object.entries(COUPONS).map(([code, c]) => ({ code, ...c }));

export const bulkRateFor = (units) => (units >= 5 ? 0.18 : units >= 2 ? 0.1 : 0);

export function priceBag(lines, couponCode) {
  const units = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0);
  const mrpTotal = lines.reduce((n, l) => n + l.mrp * l.qty, 0);
  const bulkRate = bulkRateFor(units);
  const bulkDiscount = Math.round(subtotal * bulkRate);
  const coupon = Object.hasOwn(COUPONS, couponCode ?? '') ? COUPONS[couponCode] : null;
  const couponDiscount =
    coupon && units > 0 && subtotal >= coupon.min
      ? Math.min(coupon.discount(subtotal - bulkDiscount), subtotal - bulkDiscount)
      : 0;
  const afterDiscounts = subtotal - bulkDiscount - couponDiscount;
  const shipping = units === 0 || afterDiscounts >= FREE_DELIVERY_MIN ? 0 : DELIVERY_FEE;
  return {
    units, subtotal, mrpTotal, bulkRate, bulkDiscount, couponDiscount, shipping,
    total: afterDiscounts + shipping,
    savings: mrpTotal - afterDiscounts
  };
}
