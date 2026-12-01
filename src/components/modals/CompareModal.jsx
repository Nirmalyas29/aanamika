import React from 'react';
import Modal from '../common/Modal.jsx';
import { useUI } from '../../context/UIContext.jsx';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import TextileArt from '../common/TextileArt.jsx';
import { useShop } from '../../context/ShopContext.jsx';
import { formatINR } from '../../utils/format.js';
import { productOrderUrl } from '../../utils/whatsapp.js';
import { useContent } from '../../context/ContentContext.jsx';

export default function CompareModal() {
  const { closeModal } = useUI();
  const { products, compareIds, pincode } = useShop();
  const { popups: txt } = useContent().content;

  return (
    <Modal title={txt.compareTitle} onClose={closeModal} className="max-w-3xl">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {products.filter((p) => compareIds.includes(p.id)).map((p) => (
          <div key={p.id} className="p-3 rounded-xl border border-slate-200 space-y-2 text-xs">
            <div className="h-32 rounded-lg overflow-hidden">
              <TextileArt pattern={p.pattern} palette={p.palette} image={p.image} alt={p.title} />
            </div>
            <div className="font-bold text-slate-900">{p.title}</div>
            <div className="font-extrabold text-blue-600 text-sm">{formatINR(p.price)}</div>
            <div>
              <span className="text-slate-500">{txt.fabricLabel}</span> <strong>{p.fabric}</strong>
            </div>
            <div>
              <span className="text-slate-500">{txt.weaveLabel}</span> <strong>{p.weave}</strong>
            </div>
            <div>
              <span className="text-slate-500">{txt.originLabel}</span> <strong>{p.specs?.Origin}</strong>
            </div>
            <a
              href={productOrderUrl(p, pincode)}
              target="_blank"
              rel="noreferrer"
              className="w-full py-2 rounded-lg bg-[#25D366] text-slate-950 font-extrabold flex items-center justify-center gap-1"
            >
              <WhatsAppIcon monochrome className="w-3.5 h-3.5" />
              <span>{txt.orderOnWa}</span>
            </a>
          </div>
        ))}
      </div>
    </Modal>
  );
}
