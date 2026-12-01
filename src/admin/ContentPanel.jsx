import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { SCHEMA } from '../../shared/content-schema.js';
import { adminApi } from './adminApi.js';
import { Field } from './ContentFields.jsx';
import { button, card, danger, primary } from './ui.js';

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

export default function ContentPanel({ database, onExpired }) {
  const [saved, setSaved] = useState(null);
  const [draft, setDraft] = useState(null);
  const [sectionKey, setSectionKey] = useState(SCHEMA[0].key);
  const [error, setError] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [query, setQuery] = useState('');

  const fail = useCallback((err) => (err.status === 401 ? onExpired() : setError(err.message)), [onExpired]);

  useEffect(() => {
    adminApi
      .getContent()
      .then(({ content }) => {
        setSaved(content);
        setDraft(content);
      })
      .catch(fail);
  }, [fail]);

  const dirty = useMemo(() => draft && saved && !same(draft, saved), [draft, saved]);

  // Warn before closing the tab with unsaved edits.
  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  if (!draft) return error ? <p role="alert" className="text-sm font-bold text-rose-600">{error}</p> : <p className="text-sm text-slate-500">Loading…</p>;

  const section = SCHEMA.find((s) => s.key === sectionKey);
  const setField = (sKey, key, value) => {
    setNote('');
    setDraft({ ...draft, [sKey]: { ...draft[sKey], [key]: value } });
  };
  const q = query.trim().toLowerCase();
  const hits = q
    ? SCHEMA.map((s) => ({ s, fields: s.fields.filter((f) => `${f.label} ${s.label} ${f.key}`.toLowerCase().includes(q)) })).filter((h) => h.fields.length)
    : [];

  const run = async (action, done) => {
    setBusy(true);
    setError('');
    setNote('');
    try {
      const { content } = await action();
      setSaved(content);
      setDraft(content);
      setNote(done);
    } catch (err) {
      fail(err);
    }
    setBusy(false);
  };

  const dot = (key) => (!same(draft[key], saved[key]) ? <span className="ml-1 text-amber-600" title="Unsaved changes">●</span> : null);

  return (
    <div className="grid lg:grid-cols-[220px_1fr] gap-4 pb-24">
      <nav aria-label="Site content sections" className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible no-scrollbar lg:sticky lg:top-4 lg:self-start">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search any text or setting…"
          aria-label="Search site content"
          className="min-w-[180px] lg:min-w-0 px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
        />
        {SCHEMA.map((s) => (
          <button
            key={s.key}
            onClick={() => { setSectionKey(s.key); setQuery(''); }}
            aria-current={s.key === sectionKey && !q}
            className={`text-left whitespace-nowrap lg:whitespace-normal px-3 py-2 rounded-lg text-xs font-bold border ${
              s.key === sectionKey && !q ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {s.label}{dot(s.key)}
          </button>
        ))}
      </nav>

      {q ? (
        <section className={`${card} space-y-5`}>
          <h2 className="font-bold">Search results for “{query.trim()}”</h2>
          {hits.length === 0 && <p className="text-xs text-slate-500">Nothing matches. Try another word, such as “button”, “cart” or “footer”.</p>}
          {hits.map(({ s, fields }) => (
            <div key={s.key} className="space-y-3">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">{s.label}</div>
              {fields.map((field) => (
                <Field key={`${s.key}-${field.key}`} field={{ ...field, key: `${s.key}-${field.key}` }} value={draft[s.key][field.key]} onChange={(v) => setField(s.key, field.key, v)} />
              ))}
            </div>
          ))}
        </section>
      ) : (
        <section className={`${card} space-y-4`}>
          <div>
            <h2 className="font-bold">{section.label}</h2>
            {section.help && <p className="text-xs text-slate-500 mt-1">{section.help}</p>}
          </div>
          {section.fields.map((field) => (
            <Field key={field.key} field={field} value={draft[sectionKey][field.key]} onChange={(v) => setField(sectionKey, field.key, v)} />
          ))}
        </section>
      )}

      <div className="fixed bottom-0 inset-x-0 z-10 bg-white/95 backdrop-blur border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center gap-2">
          <button disabled={!dirty || busy || !database} onClick={() => run(() => adminApi.saveContent(draft), 'Saved. The live store shows your changes now.')} className={`${primary} disabled:opacity-40`}>
            {busy ? 'Saving…' : 'Save changes'}
          </button>
          <button disabled={!dirty || busy} onClick={() => { setDraft(saved); setNote(''); setError(''); }} className={`${button} disabled:opacity-40`}>Discard</button>
          <a href="/" target="_blank" rel="noreferrer" className={button}>View store</a>
          <button
            disabled={busy || !database}
            onClick={() => window.confirm('Reset ALL site text, coupons and prices to the original defaults? Products, orders and reviews are not touched.') && run(() => adminApi.resetContent(), 'Everything is back to the defaults.')}
            className={`${danger} ml-auto disabled:opacity-40`}
          >
            Reset to defaults
          </button>
          <div className="w-full text-xs font-bold" role="status">
            {error && <span role="alert" className="text-rose-600">{error}</span>}
            {!error && note && <span className="text-emerald-700">{note}</span>}
            {!error && !note && dirty && <span className="text-amber-700">You have unsaved changes.</span>}
            {!database && <span className="text-amber-800"> Connect Redis to save.</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
