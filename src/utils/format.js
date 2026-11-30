export const formatINR = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

export const discountPercent = (p) => Math.round(((p.mrp - p.price) / p.mrp) * 100);
