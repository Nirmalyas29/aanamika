// Filled in by scripts/build.mjs from the WHATSAPP_NUMBER environment variable.
export const WHATSAPP_NUMBER = process.env.WHATSAPP_NUMBER || '919830000000';

// A number saved in the admin panel (Site content > WhatsApp) wins over the Vercel variable.
let saved = '';
export const setSavedWhatsApp = (digits) => {
  saved = String(digits || '').replace(/\D/g, '');
};
export const whatsappNumber = () => saved || WHATSAPP_NUMBER;
