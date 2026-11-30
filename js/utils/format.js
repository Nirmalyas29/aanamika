(function (AN) {
  const formatPrice = (n) =>
    new Intl.NumberFormat(AN.SITE.locale, { style: 'currency', currency: AN.SITE.currency, maximumFractionDigits: 0 }).format(n);

  const AVAILABILITY = {
    'in-stock': { label: 'In stock', labelBn: 'পাওয়া যাচ্ছে', tone: 'tone-in' },
    'made-to-order': { label: 'Made to order', labelBn: 'অর্ডারে বোনা হয়', tone: 'tone-mto' },
    'sold-out': { label: 'Sold out', labelBn: 'শেষ', tone: 'tone-out' },
  };

  Object.assign(AN, { formatPrice, AVAILABILITY });
})(window.AN);
