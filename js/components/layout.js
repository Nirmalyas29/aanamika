(function (AN) {
  const html = AN.html;
  const { useState } = React;

  function Header() {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    const links = [{ to: '/shop', params: {}, label: 'All Jamdani' }].concat(
      AN.CATEGORIES.map((c) => ({ to: '/shop', params: { cat: c.id }, label: c.name.replace('Handwoven ', '').replace('Bengal ', '') }))
    );
    return html`
      <header className="site-header">
        <div className="announce">
          <strong>No Cash on Delivery</strong>
          <span lang="bn"> ক্যাশ অন ডেলিভারি নেই</span>
          <span className="announce-extra"> · Order on WhatsApp, pay in advance</span>
        </div>
        <div className="container header-row">
          <a href="#/" className="brand" onClick=${close}>
            <span className="brand-en">${AN.SITE.name}</span>
            <span lang="bn" className="brand-bn">${AN.SITE.nameBn}</span>
          </a>
          <nav aria-label="Main" className="nav-desktop">
            ${links.map((l) => html`<a key=${l.label} href=${AN.href(l.to, l.params)}>${l.label}</a>`)}
            <a href="#/shop" className="btn btn-outline btn-sm">Search</a>
          </nav>
          <button className="menu-btn" aria-expanded=${open} aria-controls="mobile-nav" onClick=${() => setOpen(!open)}>
            ${open ? 'Close' : 'Menu'}
          </button>
        </div>
        ${open && html`
          <nav id="mobile-nav" aria-label="Mobile" className="container nav-mobile">
            ${links.map((l) => html`<a key=${l.label} href=${AN.href(l.to, l.params)} onClick=${close}>${l.label}</a>`)}
            <a href="#/shop" onClick=${close}>Search the collection</a>
          </nav>`}
        <${AN.WovenBorder} height=${10} className="c-gold-soft" />
      </header>`;
  }

  function Footer() {
    return html`
      <footer className="site-footer">
        <${AN.WovenBorder} height=${14} className="c-gold" />
        <div className="container footer-grid">
          <div>
            <p className="footer-brand">${AN.SITE.name} <span lang="bn">${AN.SITE.nameBn}</span></p>
            <p>${AN.SITE.taglineEn}.</p>
            <p lang="bn">${AN.SITE.taglineBn}।</p>
          </div>
          <div>
            <h2>Collections</h2>
            <ul>
              ${AN.CATEGORIES.map((c) => html`
                <li key=${c.id}><a href=${AN.href('/shop', { cat: c.id })}>${c.name} <span lang="bn">· ${c.nameBn}</span></a></li>`)}
            </ul>
          </div>
          <div>
            <h2>Ordering</h2>
            <p>All orders are placed on WhatsApp.</p>
            <p><strong>${AN.SITE.noCod.en}</strong></p>
            <div className="footer-cta"><${AN.WhatsAppButton} /></div>
          </div>
        </div>
        <p className="footer-copy">© ${new Date().getFullYear()} Aanamika অনামিকা. Handloom from Bengal.</p>
      </footer>`;
  }

  Object.assign(AN, { Header, Footer });
})(window.AN);
