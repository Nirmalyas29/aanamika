// Single place to configure brand + ordering. Set VITE_WHATSAPP_NUMBER in .env (digits only, with country code).
export const SITE = {
  name: 'Aanamika',
  nameBn: 'অনামিকা',
  taglineEn: 'Handwoven in Bengal, one thread at a time',
  taglineBn: 'বাংলার তাঁতে, হাতে বোনা',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '919000000000',
  currency: 'INR',
  locale: 'en-IN',
  noCod: {
    en: 'No Cash on Delivery. Every order is confirmed with advance payment, shared with you on WhatsApp.',
    bn: 'ক্যাশ অন ডেলিভারি নেই। হোয়াটসঅ্যাপে অগ্রিম পেমেন্টের পর অর্ডার নিশ্চিত হয়।',
    short: 'No COD · ক্যাশ অন ডেলিভারি নেই',
  },
};
