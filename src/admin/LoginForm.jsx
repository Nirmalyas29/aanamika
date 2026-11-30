import React, { useState } from 'react';
import { LuEye as Eye, LuEyeOff as EyeOff, LuLock as Lock } from 'react-icons/lu';
import { adminApi } from './adminApi.js';
import { card, input, primary } from './ui.js';

export default function LoginForm({ initialMessage, onLogin }) {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState(initialMessage);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      onLogin(await adminApi.login(id, password));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <form onSubmit={submit} className={`${card} w-full max-w-sm space-y-4`}>
        <div className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center"><Lock className="w-4 h-4" /></span>
          <div>
            <h1 className="font-extrabold text-slate-900 leading-tight">Aanamika Admin</h1>
            <p className="text-[11px] text-slate-500">Log in to edit your store</p>
          </div>
        </div>

        <label className="block text-xs font-bold text-slate-700 space-y-1">
          <span>Admin ID</span>
          <input
            type="text"
            required
            autoFocus
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="Admin ID"
            value={id}
            onChange={(e) => setId(e.target.value)}
            className={input}
          />
        </label>

        <label className="block text-xs font-bold text-slate-700 space-y-1">
          <span>Password</span>
          <div className="relative">
            <input
              type={show ? 'text' : 'password'}
              required
              autoComplete="current-password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${input} pr-11`}
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              aria-label={show ? 'Hide password' : 'Show password'}
              aria-pressed={show}
              title={show ? 'Hide password' : 'Show password'}
              className="absolute inset-y-0 right-0 px-3 flex items-center text-slate-500 hover:text-slate-900 focus:outline-none focus-visible:text-slate-900"
            >
              {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </label>

        {error && <p role="alert" className="text-xs font-bold text-rose-600">{error}</p>}
        <button type="submit" disabled={busy} className={`${primary} w-full py-2.5`}>
          {busy ? 'Checking…' : 'Log in'}
        </button>
      </form>
    </div>
  );
}
