import React, { useState } from 'react';
import { adminApi } from './adminApi.js';
import { card, input, primary } from './ui.js';

export default function LoginForm({ initialMessage, onLogin }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(initialMessage);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      onLogin(await adminApi.login(password));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <form onSubmit={submit} className={`${card} w-full max-w-sm space-y-3`}>
        <h1 className="font-extrabold text-slate-900">Aanamika Admin</h1>
        <input
          type="password"
          required
          autoComplete="current-password"
          aria-label="Admin password"
          placeholder="Admin password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={input}
        />
        {error && <p role="alert" className="text-xs font-bold text-rose-600">{error}</p>}
        <button type="submit" disabled={busy} className={`${primary} w-full`}>
          {busy ? 'Checking…' : 'Log in'}
        </button>
      </form>
    </div>
  );
}
