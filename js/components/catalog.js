// Product card, grid, search, sort, category tabs, filter panel.
(function (AN) {
  const html = AN.html;

  function ProductCard({ product }) {
    const cat = AN.getCategory(product.category);
    const av = AN.AVAILABILITY[product.availability];
    const url = '#/product/' + product.slug;
    return html`
      <article className="card">
        <${AN.WovenBorder} height=${12} className=${cat.accent === 'wine' ? 'c-wine' : 'c-gold'} />
        <div className="card-body">
          <p className="muted small">${cat.name} · ${product.garment}</p>
          <h3 className="card-title"><a href=${url}>${product.name}</a></h3>
          <p lang="bn" className="bn">${product.nameBn}</p>
          <p className="card-motif">Motif: ${product.motif}</p>
          <ul className="colors" aria-label="Colours">
            ${product.colors.map((c) => html`
              <li key=${c.name}><span className="dot" style=${{ background: c.hex }} aria-hidden="true"></span>${c.name}</li>`)}
          </ul>
          <div className="price-row">
            <p className="price">${AN.formatPrice(product.price)}</p>
            <p className=${'avail ' + av.tone}>${av.label} <span lang="bn">· ${av.labelBn}</span></p>
          </div>
          <p className="muted small">${product.weaveTime}</p>
          <div className="card-actions">
            <${AN.WhatsAppButton} product=${product} full=${true} />
            <a href=${url} className="link-center">View details</a>
          </div>
        </div>
        <p className="card-foot">No COD · <span lang="bn">ক্যাশ অন ডেলিভারি নেই</span></p>
      </article>`;
  }

  function ProductGrid({ products, onReset }) {
    if (!products.length) {
      return html`
        <div className="empty">
          <p>No pieces match these filters.</p>
          ${onReset && html`<button className="btn btn-outline" onClick=${onReset}>Clear all filters</button>`}
        </div>`;
    }
    return html`<div className="grid-products">${products.map((p) => html`<${ProductCard} key=${p.id} product=${p} />`)}</div>`;
  }

  const SearchBar = ({ value, onChange }) => html`
    <div>
      <label htmlFor="q" className="sr-only">Search the collection</label>
      <input id="q" type="search" className="field" value=${value}
        onChange=${(e) => onChange(e.target.value)}
        placeholder="Search by name, motif or colour, e.g. “indigo saree”" />
    </div>`;

  const SortSelect = ({ value, onChange }) => html`
    <label className="sort">
      <span className="muted">Sort</span>
      <select className="field field-auto" value=${value} onChange=${(e) => onChange(e.target.value)}>
        ${AN.SORTS.map((s) => html`<option key=${s.id} value=${s.id}>${s.label}</option>`)}
      </select>
    </label>`;

  function CategoryTabs({ value, onChange, counts }) {
    const tabs = [{ id: 'all', name: 'All Jamdani', nameBn: 'সব জামদানি' }].concat(AN.CATEGORIES);
    return html`
      <div role="tablist" aria-label="Collections" className="tabs">
        ${tabs.map((t) => html`
          <button key=${t.id} role="tab" aria-selected=${value === t.id} className=${'tab ' + (value === t.id ? 'on' : '')} onClick=${() => onChange(t.id)}>
            <span className="tab-en">${t.name} <span className="tab-count">(${counts[t.id] || 0})</span></span>
            <span lang="bn" className="tab-bn">${t.nameBn}</span>
          </button>`)}
      </div>`;
  }

  const Radio = ({ name, checked, onChange, label }) => html`
    <label className="opt"><input type="radio" name=${name} checked=${checked} onChange=${onChange} /> ${label}</label>`;

  function FilterPanel({ filters, set, clear, activeCount }) {
    return html`
      <div className="filters">
        <fieldset>
          <legend>Garment</legend>
          <${Radio} name="garment" label="All" checked=${filters.garment === 'all'} onChange=${() => set('garment', 'all')} />
          ${AN.GARMENTS.map((g) => html`<${Radio} key=${g} name="garment" label=${g} checked=${filters.garment === g} onChange=${() => set('garment', g)} />`)}
        </fieldset>
        <fieldset>
          <legend>Price</legend>
          <${Radio} name="price" label="Any price" checked=${filters.price === 'all'} onChange=${() => set('price', 'all')} />
          ${AN.PRICE_BUCKETS.map((b) => html`<${Radio} key=${b.id} name="price" label=${b.label} checked=${filters.price === b.id} onChange=${() => set('price', b.id)} />`)}
        </fieldset>
        <fieldset>
          <legend>Availability</legend>
          <label className="opt"><input type="checkbox" checked=${filters.stock} onChange=${(e) => set('stock', e.target.checked)} /> Hide sold-out pieces</label>
        </fieldset>
        ${activeCount > 0 && html`<button className="link-btn" onClick=${clear}>Clear ${activeCount} filter${activeCount > 1 ? 's' : ''}</button>`}
      </div>`;
  }

  Object.assign(AN, { ProductCard, ProductGrid, SearchBar, SortSelect, CategoryTabs, FilterPanel });
})(window.AN);
