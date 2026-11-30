(function (AN) {
  const digits = (n) => String(n).replace(/\D/g, '');
  const pageBase = () => window.location.href.split('#')[0];

  function buildOrderLink(p) {
    const lines = [
      'Namaskar Aanamika! I would like to order:',
      '',
      p.name + ' (' + p.nameBn + ')',
      'Code: ' + p.id,
      'Price: ' + AN.formatPrice(p.price),
      'Link: ' + pageBase() + '#/product/' + p.slug,
      '',
      'Please share colour availability and advance payment details. (I understand there is no COD.)',
    ];
    return 'https://wa.me/' + digits(AN.SITE.whatsappNumber) + '?text=' + encodeURIComponent(lines.join('\n'));
  }

  function buildGeneralLink(text) {
    const t = text || 'Namaskar Aanamika! I have a question about your Jamdani collection.';
    return 'https://wa.me/' + digits(AN.SITE.whatsappNumber) + '?text=' + encodeURIComponent(t);
  }

  Object.assign(AN, { buildOrderLink, buildGeneralLink });
})(window.AN);
