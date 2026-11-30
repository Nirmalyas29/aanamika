// Entry point: picks the page from the URL hash and mounts React. Loaded last.
(function (AN) {
  const html = AN.html;
  const { useEffect } = React;

  function NotFound() {
    return html`
      <div className="container notfound">
        <h1 className="page-title">This page isn’t here</h1>
        <a href="#/shop" className="btn btn-wine">Browse the collection</a>
      </div>`;
  }

  function App() {
    const { path } = AN.useRoute();
    useEffect(() => { window.scrollTo(0, 0); }, [path]);

    let page;
    const m = path.match(/^\/product\/(.+)$/);
    if (path === '/' || path === '') page = html`<${AN.Home} />`;
    else if (path === '/shop') page = html`<${AN.Shop} />`;
    else if (m) page = html`<${AN.ProductPage} slug=${decodeURIComponent(m[1])} />`;
    else page = html`<${NotFound} />`;

    return html`
      <div className="app">
        <${AN.Header} />
        <main>${page}</main>
        <${AN.Footer} />
      </div>`;
  }

  ReactDOM.createRoot(document.getElementById('root')).render(html`<${App} />`);
})(window.AN);
