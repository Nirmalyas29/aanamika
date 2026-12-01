import React, { useState } from 'react';
import { LuStar as Star } from 'react-icons/lu';
import { api } from '../../services/api.js';
import { formatDate } from '../../utils/format.js';
import { useContent } from '../../context/ContentContext.jsx';

const EMPTY = { author: '', city: '', rating: 5, comment: '' };
const field = 'w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs';

export default function Reviews({ productId, reviews }) {
  const t = useContent().content.product;
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const bind = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.createReview({ ...form, rating: Number(form.rating), productId });
      setForm(EMPTY);
      setStatus(t.reviewThanks);
    } catch (err) {
      setStatus(err.status === 429 ? err.message : t.reviewError);
    }
    setBusy(false);
  };

  return (
    <div className="grid md:grid-cols-12 gap-6">
      <div className="md:col-span-7 space-y-3">
        {reviews.length === 0 && <p className="text-xs text-slate-500">{t.reviewsEmpty}</p>}
        {reviews.map((rev) => (
          <div key={rev.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <div className="font-bold text-slate-900">
                {rev.author} <span className="text-slate-400 font-normal">• {rev.city}</span>
              </div>
              <span className="text-slate-400">{formatDate(rev.createdAt)}</span>
            </div>
            <div className="flex items-center gap-1 mb-2" aria-label={`${rev.rating} out of 5`}>
              {Array.from({ length: rev.rating }, (_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{rev.comment}</p>
          </div>
        ))}
      </div>

      <form onSubmit={submit} className="md:col-span-5 p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3 self-start">
        <div className="text-xs font-extrabold text-slate-900">{t.reviewFormTitle}</div>
        <div className="grid grid-cols-2 gap-2">
          <input required maxLength={60} placeholder={t.reviewName} className={field} {...bind('author')} />
          <input maxLength={60} placeholder={t.reviewCity} className={field} {...bind('city')} />
        </div>
        <select aria-label={t.reviewRating} className={`${field} font-semibold`} {...bind('rating')}>
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {'★'.repeat(n) + '☆'.repeat(5 - n)} ({n}/5)
            </option>
          ))}
        </select>
        <textarea required rows={3} maxLength={600} placeholder={t.reviewComment} className={field} {...bind('comment')} />
        <button type="submit" disabled={busy} className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold">
          {busy ? t.reviewSending : t.reviewSubmit}
        </button>
        {status && <p role="status" className="text-xs font-semibold text-slate-700">{status}</p>}
      </form>
    </div>
  );
}
