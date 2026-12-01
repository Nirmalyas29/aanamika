import React, { useState } from 'react';
import {
  LuEye as Eye,
  LuEyeOff as EyeOff,
  LuUser as User,
  LuLock as Lock,
  LuShieldCheck as ShieldCheck,
  LuPackage as Package,
  LuShirt as Shirt,
  LuSettings2 as Settings,
  LuArrowLeft as ArrowLeft,
  LuTriangleAlert as Alert
} from 'react-icons/lu';
import { adminApi } from './adminApi.js';

const FEATURES = [
  [Package, 'Orders', 'Track and update every customer order'],
  [Shirt, 'Products', 'Add pieces, prices and photos'],
  [Settings, 'Site content', 'Edit offers, banners and contact details']
];

const field =
  'w-full pl-10 pr-3 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder-slate-400 ' +
  'focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100';

export default function LoginForm({ initialMessage, onLogin }) {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [caps, setCaps] = useState(false);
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
  const checkCaps = (e) => setCaps(Boolean(e.getModifierState?.('CapsLock')));

  return (
    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-2">
      {/* Brand panel */}
      <aside className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 text-white p-12">
        <div className="flex items-center gap-3">
          <img src="/logo.webp" alt="" className="w-11 h-11 rounded-lg bg-white/95 object-contain p-0.5" />
          <span className="text-lg font-bold tracking-tight">Aanamika</span>
        </div>
        <div>
          <h2 className="text-3xl font-bold leading-tight">Store management,<br />all in one place.</h2>
          <p className="mt-3 text-sm text-blue-100/90 max-w-sm">Everything you need to run the shop day to day.</p>
          <ul className="mt-8 space-y-5">
            {FEATURES.map(([Icon, title, text]) => (
              <li key={title} className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0"><Icon className="w-4 h-4" /></span>
                <span><span className="block text-sm font-semibold">{title}</span><span className="block text-xs text-blue-100/80">{text}</span></span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-blue-100/70">© {new Date().getFullYear()} Aanamika. All rights reserved.</p>
      </aside>

      {/* Form */}
      <main className="flex flex-col items-center justify-center p-5 sm:p-8 min-h-screen lg:min-h-0">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <img src="/logo.webp" alt="" className="w-9 h-9 rounded-lg border border-slate-200 bg-white object-contain p-0.5" />
            <span className="font-bold text-slate-900">Aanamika</span>
          </div>

          <h1 className="text-2xl font-bold text-slate-900">Admin sign in</h1>
          <p className="text-sm text-slate-500 mt-1">Enter your credentials to manage the store.</p>

          <form onSubmit={submit} className="mt-7 space-y-4">
            <div>
              <label htmlFor="admin-id" className="block text-xs font-semibold text-slate-700 mb-1.5">Admin ID</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-id"
                  type="text"
                  required
                  autoFocus
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="Enter your admin ID"
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  className={field}
                />
              </div>
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-semibold text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-password"
                  type={show ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyUp={checkCaps}
                  onKeyDown={checkCaps}
                  className={`${field} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  aria-label={show ? 'Hide password' : 'Show password'}
                  aria-pressed={show}
                  title={show ? 'Hide password' : 'Show password'}
                  className="btn-flat absolute inset-y-0 right-0 px-3 flex items-center text-slate-500 hover:text-slate-900 focus:outline-none focus-visible:text-slate-900"
                >
                  {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {caps && <p className="mt-1.5 text-xs text-amber-700 flex items-center gap-1"><Alert className="w-3.5 h-3.5" /> Caps Lock is on</p>}
            </div>

            {error && (
              <div role="alert" className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs font-medium text-rose-700">
                <Alert className="w-4 h-4 shrink-0 mt-px" />
                <span>{error}</span>
              </div>
            )}

            <button type="submit" disabled={busy} className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold flex items-center justify-center gap-2">
              {busy && <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" aria-hidden="true" />}
              {busy ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p className="mt-6 flex items-center gap-1.5 text-xs text-slate-500"><ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" /> Authorised staff only. Sessions are encrypted.</p>
          <a href="/" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline"><ArrowLeft className="w-3.5 h-3.5" /> Back to store</a>
        </div>
      </main>
    </div>
  );
}
