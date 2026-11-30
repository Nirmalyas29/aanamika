import { redis } from '../redis.js';

export const REVIEWS_KEY = 'aanamika:reviews';

export const saveReview = (review) => redis('HSET', REVIEWS_KEY, review.id, JSON.stringify(review));

export async function getReview(id) {
  const raw = await redis('HGET', REVIEWS_KEY, id);
  return raw ? JSON.parse(raw) : null;
}

export async function listReviews() {
  const rows = await redis('HVALS', REVIEWS_KEY);
  return rows.map((row) => JSON.parse(row)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export const removeReview = (id) => redis('HDEL', REVIEWS_KEY, id);
