import React, { useState } from 'react';
import { LuShoppingBag as ShoppingBag, LuX as X } from 'react-icons/lu';
import { useShop } from '../../context/ShopContext.jsx';
import { useUI } from '../../context/UIContext.jsx';
import BagStep from './BagStep.jsx';
import AddressStep from './AddressStep.jsx';
import ReceiptStep from './ReceiptStep.jsx';

export default function BagDrawer() {
  const { totals, lines } = useShop();
  const { closeModal } = useUI();
  const [step, setStep] = useState(1); // 1: Bag, 2: Address, 3: Receipt
  const [order, setOrder] = useState(null);

  return (
    <div
      className="fixed inset-0 z-[60] bg-slate-950/60 flex justify-end"
      onClick={(e) => e.target === e.currentTarget && closeModal()}
    >
      <div role="dialog" aria-modal="true" aria-label="WhatsApp Bag" className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-blue-600" />
            <h2 className="font-extrabold text-base text-slate-900">
              {step === 1 && `WhatsApp Bag (${totals.units})`}
              {step === 2 && 'Delivery & WhatsApp Confirmation'}
              {step === 3 && 'Order Ready for WhatsApp'}
            </h2>
          </div>
          <button onClick={() => closeModal()} className="p-1.5 rounded-lg hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 1 && <BagStep onCheckout={() => setStep(2)} />}
        {step === 2 && lines.length > 0 && (
          <AddressStep
            onBack={() => setStep(1)}
            onDone={(placed) => {
              setOrder(placed);
              setStep(3);
            }}
          />
        )}
        {step === 3 && order && <ReceiptStep order={order} />}
      </div>
    </div>
  );
}
