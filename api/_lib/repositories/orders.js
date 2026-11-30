import { redis } from '../redis.js';

export const ORDERS_KEY = 'aanamika:orders';
export const STATUSES = ['new', 'confirmed', 'shipped', 'delivered', 'cancelled'];

export async function nextOrderId() {
  const seq = await redis('INCR', 'aanamika:order:seq');
  return `ANM-${new Date().getFullYear()}-${1000 + seq}`;
}

export const saveOrder = (order) => redis('HSET', ORDERS_KEY, order.orderId, JSON.stringify(order));

export async function getOrder(orderId) {
  const raw = await redis('HGET', ORDERS_KEY, orderId);
  return raw ? JSON.parse(raw) : null;
}

export async function listOrders() {
  const rows = await redis('HVALS', ORDERS_KEY);
  return rows.map((row) => JSON.parse(row)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export const removeOrder = (orderId) => redis('HDEL', ORDERS_KEY, orderId);
