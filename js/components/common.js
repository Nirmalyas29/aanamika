// Small reusable pieces: woven border, WhatsApp button, No-COD notice, loading/error states.
(function (AN) {
  const html = AN.html;

  function WovenBorder({ className = '', height = 18, animate = false }) {
    const h = height, m = h / 2;
    return html`
      <svg aria-hidden="true" className=${'woven ' + (animate ? 'woven-animate ' : '') + className} height=${h} preserveAspectRatio="none">
        <defs>
          <pattern id="buti" width="28" height=${h} patternUnits="userSpaceOnUse">
            <path d=${'M14 2 L22 ' + m + ' L14 ' + (h - 2) + ' L6 ' + m + ' Z'} fill="none" stroke="currentColor" strokeWidth="1.2" />
            <path d=${'M14 ' + (m - 3) + ' L17 ' + m + ' L14 ' + (m + 3) + ' L11 ' + m + ' Z'} fill="currentColor" />
            <path d=${'M0 ' + m + ' H5 M23 ' + m + ' H28'} stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#buti)" />
      </svg>`;
  }

  const WaIcon = () => html`
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-2.9-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.7 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>`;

  // With a product: pre-filled order message. Without: general enquiry.
  function WhatsAppButton({ product, size = 'md', full = false, label }) {
    const soldOut = product && product.availability === 'sold-out';
    const text = label || (!product ? 'Chat on WhatsApp' : soldOut ? 'Ask about next batch' : 'Order on WhatsApp');
    return html`
      <a className=${'btn btn-wa ' + (size === 'lg' ? 'btn-lg ' : '') + (full ? 'btn-full' : '')}
         href=${product ? AN.buildOrderLink(product) : AN.buildGeneralLink()} target="_blank" rel="noopener noreferrer">
        <${WaIcon} />
        <span>${text}</span>
        ${product && html`<span lang="bn" className="btn-bn">· হোয়াটসঅ্যাপে অর্ডার</span>`}
      </a>`;
  }

  function NoCodNotice({ compact = false }) {
    return html`
      <div role="note" className=${'nocod ' + (compact ? 'nocod-compact' : '')}>
        <p className="nocod-en">${AN.SITE.noCod.en}</p>
        ${!compact && html`<p lang="bn" className="nocod-bn">${AN.SITE.noCod.bn}</p>`}
      </div>`;
  }

  const Loading = () => html`<p role="status" className="state">Loading…</p>`;
  const ErrorMsg = ({ error }) => html`<p role="alert" className="state state-error">Something went wrong: ${(error && error.message) || 'please try again.'}</p>`;

  Object.assign(AN, { WovenBorder, WhatsAppButton, NoCodNotice, Loading, ErrorMsg });
})(window.AN);
