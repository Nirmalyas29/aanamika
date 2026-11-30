import React from 'react';
import { adminApi } from './adminApi.js';
import { useAdminList } from './useAdminList.js';
import { formatINR, formatDate } from '../utils/format.js';
import { button, card, danger } from './ui.js';

const STATUSES = ['new', 'confirmed', 'shipped', 'delivered', 'cancelled'];

// Indian 10-digit numbers need the country code for WhatsApp links.
const waNumber = (phone) => {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 ? `91${digits}` : digits;
};

export default function OrdersPanel({ database, onExpired }) {
  const { items, error, run, refresh } = useAdminList(adminApi.orders, 'orders', onExpired);
  if (!database) return null;

  return (
    <>
      <div className="flex items-center justify-between">
        <h2 className="font-bold">Orders {items && `(${items.length})`}</h2>
        <button onClick={refresh} className={button}>Refresh</button>
      </div>
      {error && <p role="alert" className="text-sm font-bold text-rose-600">{error}</p>}
      {items?.length === 0 && <p className="text-sm text-slate-500">No orders yet.</p>}
      {items?.map((order) => (
        <article key={order.orderId} className={`${card} space-y-2 text-sm`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <strong>{order.orderId}</strong>
              <span className="text-slate-500"> • {formatDate(order.createdAt)} • {formatINR(order.totals.total)}</span>
            </div>
            <select
              aria-label={`Status of ${order.orderId}`}
              value={order.status}
              onChange={(e) => run(() => adminApi.setOrderStatus(order.orderId, e.target.value))}
              className="px-2 py-1 rounded-lg border border-slate-300 text-xs font-bold capitalize"
            >
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <ul className="text-xs text-slate-700">
            {order.items.map((i) => (
              <li key={`${i.id}-${i.color}-${i.size}`}>
                {i.qty} × {i.title} [{i.sku}] ({i.color}, {i.size})
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-600">
            {order.customer.name} • {order.customer.phone}
            <br />
            {order.customer.address}, {order.customer.city} - {order.customer.pincode}
            <br />
            {order.customer.preference}
            {order.coupon && ` • Coupon ${order.coupon}`}
          </p>
          <div className="flex gap-2">
            <a href={`https://wa.me/${waNumber(order.customer.phone)}`} target="_blank" rel="noreferrer" className={button}>
              WhatsApp customer
            </a>
            <button
              onClick={() => window.confirm(`Delete order ${order.orderId}?`) && run(() => adminApi.deleteOrder(order.orderId))}
              className={danger}
            >
              Delete
            </button>
          </div>
        </article>
      ))}
    </>
  );
}
