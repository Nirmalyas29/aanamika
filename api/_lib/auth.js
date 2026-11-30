// Single-admin login. Three environment variables, all set in Vercel:
//   ADMIN_ID        the login name (at least 3 characters)
//   ADMIN_PASSWORD  the password (at least 10 characters)
//   ADMIN_SECRET    a long random string (at least 32 characters) that signs the login cookie
// The secret never leaves the server. Changing any of the three signs every admin out.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { HttpError } from './http.js';

const COOKIE = 'aanamika_admin';
const HOURS = 12;
export const MIN_ID = 3;
export const MIN_PASSWORD = 10;
export const MIN_SECRET = 32;

function config() {
  const id = process.env.ADMIN_ID || '';
  const password = process.env.ADMIN_PASSWORD || '';
  const secret = process.env.ADMIN_SECRET || '';
  const problems = [];
  if (id.length < MIN_ID) problems.push(`ADMIN_ID (at least ${MIN_ID} characters)`);
  if (password.length < MIN_PASSWORD) problems.push(`ADMIN_PASSWORD (at least ${MIN_PASSWORD} characters)`);
  if (secret.length < MIN_SECRET) problems.push(`ADMIN_SECRET (at least ${MIN_SECRET} random characters)`);
  if (problems.length) throw new HttpError(503, `Set ${problems.join(', ')} in Vercel, then redeploy`);
  return { id, password, secret };
}

const digest = (value) => createHash('sha256').update(String(value)).digest();
const safeEqual = (a, b) => timingSafeEqual(digest(a), digest(b));

function sign(expires) {
  const { id, password, secret } = config();
  return createHmac('sha256', secret)
    .update(`admin:${id}:${expires}:${digest(password).toString('hex')}`)
    .digest('hex');
}

/** Checks both fields every time, so a wrong ID cannot be told apart from a wrong password. */
export function checkLogin(id, password) {
  const expected = config();
  const idOk = safeEqual(String(id ?? '').trim(), expected.id);
  const passwordOk = safeEqual(String(password ?? ''), expected.password);
  return idOk && passwordOk;
}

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
  config();
  const token = String(req.headers.cookie || '').match(new RegExp(`(?:^|;\\s*)${COOKIE}=(\\d+)\\.([a-f0-9]{64})`));
  if (!token || Number(token[1]) < Date.now() || !safeEqual(token[2], sign(token[1]))) {
    throw new HttpError(401, 'Please log in');
  }
}
