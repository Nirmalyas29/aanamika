// One source of truth for prices: the browser shows it, the server re-checks it.
export const MAX_QTY = 50;

export const COUPONS = {
  WELCOME200: { min: 1499, discount: () => 200 },
  FESTIVE15: { min: 0, discount: (afterBulk) => Math.round(afterBulk * 0.15) },
  FIRST100: { min: 0, discount: () => 100 }
};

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
  const total = subtotal - bulkDiscount - couponDiscount;
  return { units, subtotal, mrpTotal, bulkRate, bulkDiscount, couponDiscount, total };
}
