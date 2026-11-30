import { isRedisConfigured, redis } from './redis.js';

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

/** Wraps a route: method check, JSON errors, no leaked internals. */
export function route(handlers) {
  return async (req, res) => {
    const handler = handlers[req.method];
    if (!handler) {
      res.setHeader('Allow', Object.keys(handlers).join(', '));
      return res.status(405).json({ error: 'Method not allowed' });
    }
    try {
      await handler(req, res);
    } catch (err) {
      if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
      console.error(err);
      return res.status(500).json({ error: 'Something went wrong' });
    }
  };
}

export function requireRedis() {
  if (!isRedisConfigured()) throw new HttpError(503, 'Database is not configured yet');
}

export function readBody(req) {
  // JSON only: other websites cannot send it without permission (blocks form-based forgery).
  if (!String(req.headers['content-type'] || '').startsWith('application/json')) {
    throw new HttpError(415, 'Send JSON');
  }
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    if (body && typeof body === 'object') return body;
  } catch {
    // fall through
  }
  throw new HttpError(400, 'Invalid JSON body');
}

export const text = (value, max) => String(value ?? '').trim().slice(0, max);

export async function rateLimit(req, bucket, limit, windowSeconds) {
  const ip = String(req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
  const key = `aanamika:rate:${bucket}:${ip}`;
  const hits = await redis('INCR', key);
  if (hits === 1) await redis('EXPIRE', key, windowSeconds);
  if (hits > limit) throw new HttpError(429, 'Too many requests. Please try again later.');
}
