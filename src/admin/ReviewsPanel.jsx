import React from 'react';
import { adminApi } from './adminApi.js';
import { useAdminList } from './useAdminList.js';
import { formatDate } from '../utils/format.js';
import { button, card, danger, primary } from './ui.js';

export default function ReviewsPanel({ database, onExpired }) {
  const { items, error, run, refresh } = useAdminList(adminApi.reviews, 'reviews', onExpired);
  const products = useAdminList(adminApi.products, 'products', onExpired);
  if (!database) return null;
  const title = (id) => products.items?.find((p) => p.id === id)?.title ?? id;

  return (
    <>
      <div className="flex items-center justify-between">
        <h2 className="font-bold">Reviews {items && `(${items.filter((r) => !r.approved).length} waiting)`}</h2>
        <button onClick={refresh} className={button}>Refresh</button>
      </div>
      {error && <p role="alert" className="text-sm font-bold text-rose-600">{error}</p>}
      {items?.length === 0 && <p className="text-sm text-slate-500">No reviews yet.</p>}
      {items?.map((r) => (
        <article key={r.id} className={`${card} space-y-2 text-sm`}>
          <p className="text-xs text-slate-500">{title(r.productId)}</p>
          <p>
            <strong>{r.author}</strong> ({r.city}) • {r.rating}/5 • {formatDate(r.createdAt)} •{' '}
            <span className={r.approved ? 'text-emerald-700 font-bold' : 'text-amber-700 font-bold'}>
              {r.approved ? 'Visible' : 'Waiting'}
            </span>
          </p>
          <p className="text-slate-700">{r.comment}</p>
          <div className="flex gap-2">
            <button onClick={() => run(() => adminApi.setReviewApproved(r.id, !r.approved))} className={primary}>
              {r.approved ? 'Hide' : 'Approve'}
            </button>
            <button
              onClick={() => window.confirm('Delete this review?') && run(() => adminApi.deleteReview(r.id))}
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
