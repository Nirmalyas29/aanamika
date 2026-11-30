// Tiny hash router: URLs look like index.html#/shop?cat=cotton-jamdani. Works on any static host, no rewrites needed.
(function (AN) {
  const { useState, useEffect } = React;

  function parse() {
    const raw = window.location.hash.replace(/^#/, '') || '/';
    const i = raw.indexOf('?');
    const path = (i === -1 ? raw : raw.slice(0, i)) || '/';
    const qs = i === -1 ? '' : raw.slice(i + 1);
    const params = {};
    new URLSearchParams(qs).forEach((v, k) => { params[k] = v; });
    return { path, params };
  }

  const href = (path, params) => {
    const qs = new URLSearchParams(params || {}).toString();
    return '#' + path + (qs ? '?' + qs : '');
  };

  function navigate(path, params, replace) {
    const h = href(path, params);
    // Hash-only changes never reload the page and always fire "hashchange".
    if (replace) window.location.replace(h);
    else window.location.hash = h;
  }

  function useRoute() {
    const [route, setRoute] = useState(parse());
    useEffect(() => {
      const on = () => setRoute(parse());
      window.addEventListener('hashchange', on);
      return () => window.removeEventListener('hashchange', on);
    }, []);
    return route;
  }

  Object.assign(AN, { href, navigate, useRoute });
})(window.AN);
