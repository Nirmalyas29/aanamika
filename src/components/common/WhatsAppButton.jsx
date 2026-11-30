import { buildOrderLink, buildGeneralLink } from '../../utils/whatsapp.js';

const Icon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-2.9-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.7 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
  </svg>
);

/** product → pre-filled order message. No product → general enquiry. */
export default function WhatsAppButton({ product, size = 'md', full = false, label }) {
  const soldOut = product?.availability === 'sold-out';
  const text = label ?? (!product ? 'Chat on WhatsApp' : soldOut ? 'Ask about next batch' : 'Order on WhatsApp');
  return (
    <a
      href={product ? buildOrderLink(product) : buildGeneralLink()}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-sm bg-wa font-medium text-white transition-colors hover:bg-[#176540] ${
        size === 'lg' ? 'px-6 py-3.5 text-lg' : 'px-4 py-2.5 text-base'
      } ${full ? 'w-full' : ''}`}
    >
      <Icon />
      <span>{text}</span>
      {product && <span lang="bn" className="text-sm opacity-90">· হোয়াটসঅ্যাপে অর্ডার</span>}
    </a>
  );
}
