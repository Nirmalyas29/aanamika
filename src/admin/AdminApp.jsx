import React, { useCallback, useEffect, useState } from 'react';
import { adminApi } from './adminApi.js';
import LoginForm from './LoginForm.jsx';
import OrdersPanel from './OrdersPanel.jsx';
import ProductsPanel from './ProductsPanel.jsx';
import ReviewsPanel from './ReviewsPanel.jsx';
import ContentPanel from './ContentPanel.jsx';
import { button, primary } from './ui.js';

const TABS = { Orders: OrdersPanel, Products: ProductsPanel, Reviews: ReviewsPanel, 'Site content': ContentPanel };
const KEEP_MOUNTED = 'Site content'; // stays loaded while hidden, so unsaved edits survive a tab switch

export default function AdminApp() {
  const [session, setSession] = useState(undefined); // undefined: checking, null: logged out
  const [message, setMessage] = useState('');
  const [tab, setTab] = useState('Orders');
  const expired = useCallback(() => setSession(null), []);

  useEffect(() => {
    document.title = 'Aanamika Admin';
    adminApi
      .session()
      .then(setSession)
      .catch((err) => {
        if (err.status !== 401) setMessage(err.message);
        setSession(null);
      });
  }, []);

  if (session === undefined) return <p className="p-8 text-sm text-slate-500">Loading…</p>;
  if (!session) return <LoginForm initialMessage={message} onLogin={setSession} />;

  const Panel = TABS[tab];
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-extrabold">Aanamika Admin</h1>
          <nav className="flex gap-2">
            {Object.keys(TABS).map((name) => (
              <button key={name} onClick={() => setTab(name)} className={name === tab ? primary : button}>
                {name}
              </button>
            ))}
          </nav>
          <div className="flex gap-2">
            <a href="/" target="_blank" rel="noreferrer" className={button}>View store</a>
            <button onClick={() => adminApi.logout().finally(expired)} className={button}>Log out</button>
          </div>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-5 space-y-3">
        {!session.database && (
          <p className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm font-semibold">
            Redis is not connected yet. You can view the built-in products, but nothing can be saved, and there are no
            stored orders or reviews.
          </p>
        )}
        {tab !== KEEP_MOUNTED && <Panel database={session.database} onExpired={expired} />}
        <div hidden={tab !== KEEP_MOUNTED}>
          <ContentPanel database={session.database} onExpired={expired} />
        </div>
      </main>
    </div>
  );
}
