// Single-admin login: password in ADMIN_PASSWORD, signed HttpOnly session cookie.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { HttpError } from './http.js';

const COOKIE = 'aanamika_admin';
const HOURS = 12;
export const MIN_PASSWORD = 10;

function password() {
  const value = process.env.ADMIN_PASSWORD || '';
  if (value.length < MIN_PASSWORD) {
    throw new HttpError(503, `Set ADMIN_PASSWORD (at least ${MIN_PASSWORD} characters) in Vercel, then redeploy`);
  }
  return value;
}

const digest = (value) => createHash('sha256').update(value).digest();
const safeEqual = (a, b) => timingSafeEqual(digest(a), digest(b));
// Changing the password signs everyone out.
const sign = (expires) => createHmac('sha256', password()).update(`admin:${expires}`).digest('hex');

export const checkPassword = (attempt) => safeEqual(String(attempt ?? ''), password());

function setCookie(req, res, value, maxAge) {
  const local = /^(localhost|127\.0\.0\.1)(:|$)/.test(req.headers.host || '');
  res.setHeader('Set-Cookie', `${COOKIE}=${value}; Path=/api; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${local ? '' : '; Secure'}`);
}

export function startSession(req, res) {
  const expires = Date.now() + HOURS * 3600 * 1000;
  setCookie(req, res, `${expires}.${sign(expires)}`, HOURS * 3600);
}

export const endSession = (req, res) => setCookie(req, res, '', 0);

export function requireAdmin(req) {
  password();
  const token = String(req.headers.cookie || '').match(new RegExp(`(?:^|;\\s*)${COOKIE}=(\\d+)\\.([a-f0-9]{64})`));
  if (!token || Number(token[1]) < Date.now() || !safeEqual(token[2], sign(token[1]))) {
    throw new HttpError(401, 'Please log in');
  }
}
