import React, { useState } from 'react';
import { LuShoppingBag as ShoppingBag } from 'react-icons/lu';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import TextileArt from '../common/TextileArt.jsx';
import { COUPONS } from '../../../shared/pricing.js';
import { useShop } from '../../context/ShopContext.jsx';
import { formatINR } from '../../utils/format.js';

export default function BagStep({ onCheckout }) {
  const { lines, totals, changeQty, appliedCoupon, setAppliedCoupon } = useShop();
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');
  const apply = () => {
    const next = code.trim().toUpperCase();
    const valid = Object.hasOwn(COUPONS, next);
    setMessage(valid ? '' : 'That coupon code is not valid.');
    if (valid) setAppliedCoupon(next);
  };

  return (
    <>
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {lines.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto" />
            <div className="text-sm font-bold text-slate-700">Your WhatsApp Bag is empty</div>
            <p className="text-xs text-slate-500">
              Add handloom sarees or kurtas to send a consolidated order on WhatsApp.
            </p>
          </div>
        ) : (
          <>
            {lines.map((item) => (
              <div
                key={`${item.id}-${item.color}-${item.size}`}
                className="p-3 rounded-xl border border-slate-200 flex gap-3"
              >
                <div className="w-16 h-20 rounded-lg overflow-hidden shrink-0">
                  <TextileArt pattern={item.pattern} palette={item.palette} image={item.image} alt={item.title} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-slate-900 truncate">{item.title}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {item.color} • {item.size}
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs font-extrabold text-slate-900">
                      {formatINR(item.price * item.qty)}
                    </span>
                    <div className="flex items-center border border-slate-200 rounded-lg">
                      <button
                        onClick={() => changeQty(item, -1)}
                        className="px-2 py-1 text-xs hover:bg-slate-100"
                      >
                        -
                      </button>
                      <span className="px-2 text-xs font-bold">{item.qty}</span>
                      <button
                        onClick={() => changeQty(item, 1)}
                        className="px-2 py-1 text-xs hover:bg-slate-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Promo Code */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[11px] font-bold text-slate-700 mb-1.5">
                Apply Coupon (Try: WELCOME200, FESTIVE15, FIRST100)
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Enter coupon code"
                  className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs uppercase"
                />
                <button
                  onClick={apply}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold"
                >
                  Apply
                </button>
              </div>
              {message && <div className="text-[11px] text-rose-600 font-bold mt-1.5">{message}</div>}
            {appliedCoupon && totals.couponDiscount > 0 && (
              <div className="text-[11px] text-emerald-700 font-bold mt-1.5">✓ Coupon {appliedCoupon} applied!</div>
            )}
            {appliedCoupon && totals.couponDiscount === 0 && (
              <div className="text-[11px] text-amber-700 font-bold mt-1.5">
                {appliedCoupon} needs a subtotal of {formatINR(COUPONS[appliedCoupon].min)}.
              </div>
            )}
            </div>
          </>
        )}
      </div>

      {lines.length > 0 && (
        <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-3">
          <div className="space-y-1 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Total MRP</span>
              <span className="line-through">{formatINR(totals.mrpTotal)}</span>
            </div>
            <div className="flex justify-between text-slate-700 font-medium">
              <span>Bag Subtotal</span>
              <span>{formatINR(totals.subtotal)}</span>
            </div>
            {totals.bulkDiscount > 0 && (
              <div className="flex justify-between text-emerald-700 font-bold">
                <span>Multi-Piece Discount ({Math.round(totals.bulkRate * 100)}%)</span>
                <span>-{formatINR(totals.bulkDiscount)}</span>
              </div>
            )}
            {totals.couponDiscount > 0 && (
              <div className="flex justify-between text-emerald-700 font-bold">
                <span>Coupon ({appliedCoupon})</span>
                <span>-{formatINR(totals.couponDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-slate-200">
              <span>Payable on Delivery (COD)</span>
              <span>{formatINR(totals.total)}</span>
            </div>
          </div>

          <button
            onClick={() => onCheckout()}
            className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-sm transition"
          >
            <WhatsAppIcon monochrome className="w-5 h-5" />
            <span>Proceed to WhatsApp Order</span>
          </button>
        </div>
      )}
    </>
  );
}
