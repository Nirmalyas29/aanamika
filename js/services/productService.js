// The only place that fetches product data. Swap in a backend by setting SITE.apiUrl.
(function (AN) {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  async function fetchProducts() {
    if (AN.SITE.apiUrl) {
      const res = await fetch(AN.SITE.apiUrl + '/products');
      if (!res.ok) throw new Error('Could not load products');
      return res.json();
    }
    await wait(100);
    return AN.PRODUCTS;
  }

  async function fetchProductBySlug(slug) {
    if (AN.SITE.apiUrl) {
      const res = await fetch(AN.SITE.apiUrl + '/products/' + encodeURIComponent(slug));
      if (res.status === 404) return null;
      if (!res.ok) throw new Error('Could not load product');
      return res.json();
    }
    await wait(60);
    return AN.PRODUCTS.find((p) => p.slug === slug) || null;
  }

  Object.assign(AN, { fetchProducts, fetchProductBySlug });
})(window.AN);
