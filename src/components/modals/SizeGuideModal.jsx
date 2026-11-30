import React from 'react';
import Modal from '../common/Modal.jsx';
import { useUI } from '../../context/UIContext.jsx';

export default function SizeGuideModal() {
  const { closeModal } = useUI();

  return (
    <Modal title="Saree &amp; Kurta Size Guide" onClose={closeModal} className="max-w-md text-xs">
      <p className="text-slate-600">
        All full-length sarees measure <strong>5.50 meters</strong> plus an attached{' '}
        <strong>0.80-meter unstitched blouse piece</strong> (total 6.30m) unless noted otherwise.
      </p>
      <div className="border border-slate-200 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-100 font-bold">
            <tr>
              <th className="p-2">Kurta Size</th>
              <th className="p-2">Bust (in)</th>
              <th className="p-2">Waist (in)</th>
              <th className="p-2">Length (in)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr><td className="p-2 font-bold">S</td><td className="p-2">36"</td><td className="p-2">32"</td><td className="p-2">44"</td></tr>
            <tr><td className="p-2 font-bold">M</td><td className="p-2">38"</td><td className="p-2">34"</td><td className="p-2">44"</td></tr>
            <tr><td className="p-2 font-bold">L</td><td className="p-2">40"</td><td className="p-2">36"</td><td className="p-2">45"</td></tr>
            <tr><td className="p-2 font-bold">XL</td><td className="p-2">42"</td><td className="p-2">38"</td><td className="p-2">45"</td></tr>
            <tr><td className="p-2 font-bold">XXL</td><td className="p-2">44"</td><td className="p-2">40"</td><td className="p-2">46"</td></tr>
          </tbody>
        </table>
      </div>
    </Modal>
  );
}
