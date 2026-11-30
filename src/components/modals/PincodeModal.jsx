import React, { useState } from 'react';
import Modal from '../common/Modal.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { useShop } from '../../context/ShopContext.jsx';
import { PINCODES } from '../../data/pincodes.js';

export default function PincodeModal() {
  const { closeModal } = useUI();
  const { pincode, setPincode } = useShop();
  const [pincodeInput, setPincodeInput] = useState(pincode);

  return (
    <Modal title="Check Delivery &amp; COD Pincode" onClose={closeModal} className="max-w-sm">
      <div className="flex gap-2">
        <input
          type="text"
          maxLength={6}
          value={pincodeInput}
          onChange={(e) => setPincodeInput(e.target.value.replace(/\D/g, ''))}
          placeholder="Enter 6-digit pincode"
          className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
        />
        <button
          onClick={() => {
            if (pincodeInput.length === 6) {
              setPincode(pincodeInput);
              closeModal();
            }
          }}
          className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold"
        >
          Apply
        </button>
      </div>
      <div className="flex flex-wrap gap-1.5 text-[11px]">
        {Object.entries(PINCODES).map(([pin, info]) => (
          <button
            key={pin}
            onClick={() => {
              setPincode(pin);
              setPincodeInput(pin);
              closeModal();
            }}
            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 font-semibold"
          >
            {pin} ({info.city.split(',')[0]})
          </button>
        ))}
      </div>
    </Modal>
  );
}
