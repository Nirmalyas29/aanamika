(function (AN) {
  const html = AN.html;

  function Hero() {
    const jump = (e) => {
      e.preventDefault();
      const el = document.getElementById('weaves');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };
    return html`
      <section className="hero loom">
        <div className="container hero-grid">
          <div>
            <h1 className="hero-title">${AN.SITE.name}</h1>
            <p lang="bn" className="hero-bn">${AN.SITE.nameBn}</p>
            <p className="hero-tag">${AN.SITE.taglineEn}.</p>
            <p lang="bn" className="hero-tag-bn">${AN.SITE.taglineBn}।</p>
            <p className="hero-copy">Jamdani sarees, dupattas, stoles and fabric from Bengal’s looms. Pick a piece, message us on WhatsApp, and we’ll take it from there.</p>
            <div className="btn-row">
              <a href="#/shop" className="btn btn-wine">Browse the collection</a>
              <a href="#weaves" className="btn btn-outline" onClick=${jump}>The two weaves</a>
            </div>
          </div>
          <aside id="weaves" aria-label="Our two weaves" className="weaves">
            ${AN.CATEGORIES.map((c) => html`
              <a key=${c.id} href=${AN.href('/shop', { cat: c.id })} className="weave-card">
                <h2>${c.name}</h2>
                <p lang="bn" className="bn">${c.nameBn}</p>
                <p>${c.blurb}</p>
              </a>`)}
          </aside>
        </div>
        <${AN.WovenBorder} height=${22} animate=${true} className="c-wine" />
      </section>`;
  }

  const STEPS = [
    ['Choose a piece', 'পছন্দের পোশাক বাছুন', 'Browse the collection and open any product.'],
    ['Tap “Order on WhatsApp”', 'হোয়াটসঅ্যাপে বার্তা পাঠান', 'A message with the product name and code is ready for you to send.'],
    ['Pay in advance', 'অগ্রিম পেমেন্ট করুন', 'We share payment details on WhatsApp. There is no Cash on Delivery.'],
    ['We pack and ship', 'আমরা পাঠিয়ে দিই', 'You get tracking details on WhatsApp once your parcel leaves Bengal.'],
  ];

  function OrderSteps() {
    return html`
      <section className="container section">
        <h2 className="h2">How ordering works</h2>
        <p lang="bn" className="bn">অর্ডার করার নিয়ম</p>
        <ol className="steps">
          ${STEPS.map((s, i) => html`
            <li key=${s[0]}>
              <span className="step-no" aria-hidden="true">${i + 1}</span>
              <h3>${s[0]}</h3>
              <p lang="bn" className="bn">${s[1]}</p>
              <p className="muted">${s[2]}</p>
            </li>`)}
        </ol>
        <div className="mt"><${AN.NoCodNotice} /></div>
      </section>`;
  }

  function Home() {
    const { data, loading, error } = AN.useAsync(AN.fetchProducts, []);
    const featured = (data || []).filter((p) => p.availability !== 'sold-out').sort((a, b) => a.featured - b.featured).slice(0, 6);
    return html`
      <div>
        <${Hero} />
        <section className="container section">
          <div className="section-head">
            <div>
              <h2 className="h2">Selected pieces</h2>
              <p lang="bn" className="bn">বাছাই করা সংগ্রহ</p>
            </div>
            <a href="#/shop" className="link">See all pieces</a>
          </div>
          <div className="mt">
            ${loading ? html`<${AN.Loading} />` : error ? html`<${AN.ErrorMsg} error=${error} />` : html`<${AN.ProductGrid} products=${featured} />`}
          </div>
        </section>
        <${OrderSteps} />
      </div>`;
  }

  AN.Home = Home;
})(window.AN);
