async function request(path, options) {
  const res = await fetch(path, { signal: AbortSignal.timeout(8000), ...options });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) {
    const error = new Error(data?.error || 'Service unavailable');
    error.status = res.status;
    throw error;
  }
  return data;
}

const post = (path, body) =>
  request(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

export const api = {
  getProducts: () => request('/api/products'),
  getContent: () => request('/api/get-content'),
  createOrder: (payload) => post('/api/orders', payload),
  getReviews: (productId) => request(`/api/reviews?productId=${encodeURIComponent(productId)}`),
  createReview: (payload) => post('/api/reviews', payload),
  chat: (payload) => request('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: AbortSignal.timeout(18000) })
};
