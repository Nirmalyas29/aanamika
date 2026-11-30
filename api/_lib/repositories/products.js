import { PRODUCTS } from '../../../shared/products.js';
import { isRedisConfigured, redis } from '../redis.js';

export const PRODUCTS_KEY = 'aanamika:products';

/** Strict read for admin changes: a database error must never be saved over. */
export async function readCatalogue() {
  const raw = await redis('GET', PRODUCTS_KEY);
  return raw ? JSON.parse(raw) : PRODUCTS;
}

export const writeCatalogue = (products) => redis('SET', PRODUCTS_KEY, JSON.stringify(products));

/** The default catalogue until Redis is connected. */
export const listProducts = async () => (isRedisConfigured() ? readCatalogue() : PRODUCTS);
