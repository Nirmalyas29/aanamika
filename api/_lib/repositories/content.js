import { DEFAULT_CONTENT } from '../../../shared/content.js';
import { normalizeContent } from '../../../shared/content-schema.js';
import { isRedisConfigured, redis } from '../redis.js';

export const CONTENT_KEY = 'aanamika:content';

/** Saved content merged over the defaults. Anything broken in the database falls back to the default. */
export async function readContent() {
  if (!isRedisConfigured()) return DEFAULT_CONTENT;
  const raw = await redis('GET', CONTENT_KEY);
  if (!raw) return DEFAULT_CONTENT;
  try {
    return normalizeContent(JSON.parse(raw));
  } catch {
    return DEFAULT_CONTENT;
  }
}

export const writeContent = (content) => redis('SET', CONTENT_KEY, JSON.stringify(content));
export const resetContent = () => redis('DEL', CONTENT_KEY);
