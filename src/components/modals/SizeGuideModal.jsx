import React from 'react';
import Modal from '../common/Modal.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { useContent } from '../../context/ContentContext.jsx';

export default function SizeGuideModal() {
  const { closeModal } = useUI();
  const { sizeGuide: g } = useContent().content;

  return (
    <Modal title={g.title} onClose={closeModal} className="max-w-md text-xs">
      {g.intro && <p className="text-slate-600">{g.intro}</p>}
      {g.rows.length > 0 && (
        <div className="border border-slate-200 rounded-xl overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-100 font-bold">
              <tr>{g.columns.map((c, i) => <th key={i} className="p-2">{c}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {g.rows.map((r, i) => (
                <tr key={i}>
                  <td className="p-2 font-bold">{r.size}</td><td className="p-2">{r.bust}</td><td className="p-2">{r.waist}</td><td className="p-2">{r.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {g.note && <p className="text-slate-500">{g.note}</p>}
    </Modal>
  );
}
