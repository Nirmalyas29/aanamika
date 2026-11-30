(function (AN) {
  const html = AN.html;

  function ProductPage({ slug }) {
    const { data: product, loading, error } = AN.useAsync(() => AN.fetchProductBySlug(slug), [slug]);
    const { data: all } = AN.useAsync(AN.fetchProducts, []);

    if (loading) return html`<${AN.Loading} />`;
    if (error) return html`<${AN.ErrorMsg} error=${error} />`;
    if (!product) {
      return html`
        <div className="container notfound">
          <h1 className="page-title">We couldn’t find this piece</h1>
          <a href="#/shop" className="btn btn-wine">Back to the collection</a>
        </div>`;
    }

    const cat = AN.getCategory(product.category);
    const av = AN.AVAILABILITY[product.availability];
    const accent = cat.accent === 'wine' ? 'c-wine' : 'c-gold';
    const related = (all || []).filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);
    const specs = [['Weave', product.weave], ['Motif', product.motif], ['Size', product.length], ['Weight', product.weight], ['Product code', product.id]];

    return html`
      <div className="product-page">
        <div className="container page">
          <nav aria-label="Breadcrumb" className="crumbs">
            <a href="#/">Home</a> / <a href=${AN.href('/shop', { cat: cat.id })}>${cat.name}</a>
          </nav>
          <div className="product-layout">
            <div>
              <div className="hero-panel loom">
                <${AN.WovenBorder} height=${16} className=${accent} />
                <div className="hero-panel-body">
                  <p className="muted">${cat.name} · ${product.garment}</p>
                  <h1 className="product-title">${product.name}</h1>
                  <p lang="bn" className="bn product-bn">${product.nameBn}</p>
                  <p className="product-desc">${product.description}</p>
                </div>
                <${AN.WovenBorder} height=${16} className=${accent} />
              </div>
              <h2 className="h3">Details</h2>
              <dl className="specs">
                ${specs.map((s) => html`<div key=${s[0]}><dt>${s[0]}</dt><dd>${s[1]}</dd></div>`)}
              </dl>
              <h2 className="h3">Care</h2>
              <p className="prose">${product.care}</p>
              <p className="prose muted">${product.weaveNote}</p>
            </div>

            <aside>
              <div className="buy-box">
                <p className="buy-price">${AN.formatPrice(product.price)}</p>
                <p className=${'avail ' + av.tone}>${av.label} <span lang="bn">· ${av.labelBn}</span> <span className="muted">— ${product.weaveTime}</span></p>
                <div>
                  <p className="muted">Colours</p>
                  <ul className="colors colors-lg">
                    ${product.colors.map((c) => html`<li key=${c.name}><span className="dot dot-lg" style=${{ background: c.hex }} aria-hidden="true"></span>${c.name}</li>`)}
                  </ul>
                </div>
                <${AN.WhatsAppButton} product=${product} size="lg" full=${true} />
                <${AN.NoCodNotice} />
                <p className="muted small">Colour shades can look different on screen. Ask us for a photo or video of the piece on WhatsApp before you pay.</p>
              </div>
            </aside>
          </div>

          ${related.length > 0 && html`
            <section className="section">
              <h2 className="h2">More from ${cat.name}</h2>
              <div className="mt"><${AN.ProductGrid} products=${related} /></div>
            </section>`}
        </div>

        <div className="mobile-order">
          <${AN.WhatsAppButton} product=${product} full=${true} />
          <p className="small muted center">No COD · <span lang="bn">ক্যাশ অন ডেলিভারি নেই</span></p>
        </div>
      </div>`;
  }

  AN.ProductPage = ProductPage;
})(window.AN);
