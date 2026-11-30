export const PINCODES = {
  '700156': { city: 'New Town, Kolkata', eta: 'Tomorrow by 7 PM' },
  '700001': { city: 'BBD Bagh, Kolkata', eta: 'Tomorrow by 6 PM' },
  '110001': { city: 'Connaught Place, New Delhi', eta: '2–3 Days' },
  '400001': { city: 'Fort, Mumbai', eta: '2–3 Days' },
  '560001': { city: 'MG Road, Bengaluru', eta: '3–4 Days' }
};

/** `known` is false for pincodes we have no area name for; their `city` is only a label, not a real city. */
export const pincodeInfo = (pin) =>
  PINCODES[pin]
    ? { ...PINCODES[pin], known: true }
    : { city: `Pincode ${pin}`, eta: '3–5 Business Days', known: false };
