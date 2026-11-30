export const PINCODES = {
  '700156': { city: 'New Town, Kolkata', eta: 'Tomorrow by 7 PM', cod: true },
  '700001': { city: 'BBD Bagh, Kolkata', eta: 'Tomorrow by 6 PM', cod: true },
  '110001': { city: 'Connaught Place, New Delhi', eta: '2–3 Days', cod: true },
  '400001': { city: 'Fort, Mumbai', eta: '2–3 Days', cod: true },
  '560001': { city: 'MG Road, Bengaluru', eta: '3–4 Days', cod: true }
};

export const pincodeInfo = (pin) =>
  PINCODES[pin] || { city: `Pincode ${pin}`, eta: '3–5 Business Days', cod: true };
