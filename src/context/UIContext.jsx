import React, { createContext, useContext, useState } from 'react';

const UIContext = createContext(null);
export const useUI = () => useContext(UIContext);

/** Which overlay is open: 'bag' | 'pincode' | 'track' | 'compare' | 'sizeGuide' | null */
export function UIProvider({ children }) {
  const [modal, setModal] = useState(null);
  const [widget, setWidget] = useState(null); // 'chat' | 'whatsapp' | null
  const value = { modal, openModal: setModal, closeModal: () => setModal(null), widget, setWidget };
  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}
