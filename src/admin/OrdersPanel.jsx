import React, { useState } from 'react';
import { adminApi } from './adminApi.js';
import { useAdminList } from './useAdminList.js';
import OrderBreakdown from '../components/cart/OrderBreakdown.jsx';
import { formatINR, formatDateTime } from '../utils/format.js';
import { button, card, danger } from './ui.js';

const STATUSES = ['new', 'confirmed', 'shipped', 'delivered', 'cancelled'];
const BADGE = {
  new: 'bg-amber-100 text-amber-800 border-amber-300',
  confirmed: 'bg-sky-100 text-sky-800 border-sky-300',
  shipped: 'bg-violet-100 text-violet-800 border-violet-300',
  delivered: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  cancelled: 'bg-rose-100 text-rose-800 border-rose-300'
};

// Indian 10-digit numbers need the country code for WhatsApp links.
const waNumber = (phone) => {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 ? `91${digits}` : digits;
};

export default function OrdersPanel({ database, onExpired }) {
  const { items, error, run, refresh } = useAdminList(adminApi.orders, 'orders', onExpired);
  const [filter, setFilter] = useState('all');
  if (!database) return null;

  const count = (status) => items?.filter((o) => o.status === status).length ?? 0;
  const shown = items?.filter((o) => filter === 'all' || o.status === filter);

  return (
    <>
      <div className="flex items-center justify-between">
        <h2 className="font-bold">Orders {items && `(${items.length})`}</h2>
        <button onClick={refresh} className={button}>Refresh</button>
      </div>
      {items?.length > 0 && (
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter orders by status">
          {['all', ...STATUSES].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              aria-pressed={filter === s}
              className={`${button} capitalize ${filter === s ? 'ring-2 ring-fuchsia-400' : ''}`}
            >
              {s} {s === 'all' ? `(${items.length})` : `(${count(s)})`}
            </button>
          ))}
        </div>
      )}
      {error && <p role="alert" className="text-sm font-bold text-rose-600">{error}</p>}
      {items?.length === 0 && <p className="text-sm text-slate-500">No orders yet.</p>}
      {items?.length > 0 && shown.length === 0 && <p className="text-sm text-slate-500">No {filter} orders.</p>}
      {shown?.map((order) => (
        <article key={order.orderId} className={`${card} space-y-3 text-sm`}>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <strong className="text-base">{order.orderId}</strong>
              <div className="text-xs text-slate-500">{formatDateTime(order.createdAt)} • {order.items.reduce((n, i) => n + i.qty, 0)} item(s) • <b className="text-slate-900">{formatINR(order.totals.total)}</b></div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-1 rounded-full border text-[11px] font-extrabold uppercase tracking-wide ${BADGE[order.status] || BADGE.new}`}>{order.status}</span>
              <select
                aria-label={`Status of ${order.orderId}`}
                value={order.status}
                onChange={(e) => run(() => adminApi.setOrderStatus(order.orderId, e.target.value))}
                className="px-2 py-1 rounded-lg border border-slate-300 text-xs font-bold capitalize"
              >
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            <OrderBreakdown order={order} compact />
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700 space-y-1 self-start">
              <div className="font-extrabold text-slate-900 text-sm">{order.customer.name}</div>
              <div><a className="text-fuchsia-700 font-bold underline" href={`tel:${order.customer.phone}`}>{order.customer.phone}</a></div>
              <div>{order.customer.address}, {order.customer.city} - {order.customer.pincode}</div>
              {order.customer.preference && <div><b>Payment:</b> {order.customer.preference}</div>}
              {order.customer.notes && <div><b>Delivery notes:</b> {order.customer.notes}</div>}
              {order.coupon && <div><b>Coupon:</b> {order.coupon}</div>}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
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
