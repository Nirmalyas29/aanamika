(function (AN) {
  const html = AN.html;
  const { useState } = React;

  function Shop() {
    const { data, loading, error } = AN.useAsync(AN.fetchProducts, []);
    const { filters, set, clear, results, activeCount } = AN.useCatalogFilters(data || []);
    const [showFilters, setShowFilters] = useState(false);
    const counts = (data || []).reduce((a, p) => { a[p.category] = (a[p.category] || 0) + 1; a.all += 1; return a; }, { all: 0 });
    const cat = AN.getCategory(filters.cat);

    return html`
      <div className="container page">
        <nav aria-label="Breadcrumb" className="crumbs"><a href="#/">Home</a> / Collection</nav>
        <h1 className="page-title">${cat ? cat.name : 'All Jamdani'}</h1>
        <p lang="bn" className="page-title-bn">${cat ? cat.nameBn : 'সব জামদানি'}</p>
        ${cat && html`<p className="lede">${cat.blurb}</p>`}

        <div className="toolbar">
          <${AN.CategoryTabs} value=${filters.cat} onChange=${(v) => set('cat', v)} counts=${counts} />
          <${AN.NoCodNotice} compact=${true} />
          <div className="toolbar-row">
            <div className="grow"><${AN.SearchBar} value=${filters.q} onChange=${(v) => set('q', v)} /></div>
            <${AN.SortSelect} value=${filters.sort} onChange=${(v) => set('sort', v)} />
            <button className="btn btn-outline btn-sm filters-toggle" aria-expanded=${showFilters} onClick=${() => setShowFilters(!showFilters)}>
              Filters${activeCount ? ' (' + activeCount + ')' : ''}
            </button>
          </div>
        </div>

        <div className="shop-layout">
          <aside aria-label="Filters" className=${'shop-aside ' + (showFilters ? 'open' : '')}>
            <${AN.FilterPanel} filters=${filters} set=${set} clear=${clear} activeCount=${activeCount} />
          </aside>
          <section aria-live="polite">
            ${loading ? html`<${AN.Loading} />` : error ? html`<${AN.ErrorMsg} error=${error} />` : html`
              <div>
                <p className="muted count">${results.length} piece${results.length !== 1 ? 's' : ''}</p>
                <${AN.ProductGrid} products=${results} onReset=${clear} />
              </div>`}
          </section>
        </div>
      </div>`;
  }

  AN.Shop = Shop;
})(window.AN);
