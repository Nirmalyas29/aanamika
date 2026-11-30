// Paths starting with "/" are used as they are; others live under /api/admin/.
async function request(path, method = 'GET', body) {
  const url = path.startsWith('/') ? path : `/api/admin/${path}`;
  const res = await fetch(url, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(10000)
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw Object.assign(new Error(data?.error || 'Server unavailable'), { status: res.status });
  return data;
}

export const adminApi = {
  session: () => request('session'),
  login: (id, password) => request('session', 'POST', { id, password }),
  logout: () => request('session', 'DELETE'),
  orders: () => request('orders'),
  setOrderStatus: (orderId, status) => request('orders', 'PATCH', { orderId, status }),
  deleteOrder: (id) => request(`orders?id=${encodeURIComponent(id)}`, 'DELETE'),
  products: () => request('products'),
  saveProduct: (product) => request('products', 'POST', { product }),
  deleteProduct: (id) => request(`products?id=${encodeURIComponent(id)}`, 'DELETE'),
  reviews: () => request('reviews'),
  setReviewApproved: (id, approved) => request('reviews', 'PATCH', { id, approved }),
  deleteReview: (id) => request(`reviews?id=${encodeURIComponent(id)}`, 'DELETE'),
  getContent: () => request('/api/get-content'),
  saveContent: (content) => request('/api/save-content', 'POST', { content }),
  resetContent: () => request('/api/save-content', 'DELETE')
};
