export const FAQ_ITEMS = [
  {
    q: 'How do I place an order without a payment gateway?',
    a: 'Simply click "Order on WhatsApp" on any product or add items to your WhatsApp Bag and submit your delivery address. Our Aanamika concierge receives your exact SKU list on WhatsApp, confirms stock, and dispatches via Cash on Delivery (COD) or UPI-on-Confirmation.'
  },
  {
    q: 'Is Cash on Delivery (COD) available across India?',
    a: 'Yes! Cash on Delivery is available across 26,000+ Indian pincodes with zero advance payment required for standard retail orders.'
  },
  {
    q: 'Can I see the saree or fabric on a live video call before dispatch?',
    a: 'Absolutely. Select "Live Video Call / Fabric Check" during WhatsApp checkout or tap the Live Video button on any product page. Our studio team will show you the exact weave, pallu, and border in natural daylight.'
  },
  {
    q: 'Are your Banarasi and Tussar sarees Silk Mark certified?',
    a: 'Yes, all our pure silk weaves carry authentic Silk Mark certification tags verifying 100% pure natural mulberry or tussar silk.'
  },
  {
    q: 'What is your return and exchange policy?',
    a: 'We offer a hassle-free 7-day doorstep exchange or return if the item differs from what was shown on WhatsApp or has any weaving defect. Just message your Order ID (#ANM-2026-XXXX) on WhatsApp.'
  },
  {
    q: 'Do you offer wholesale or boutique reseller discounts?',
    a: 'Yes! Orders of 2–4 units automatically unlock 10% off, and 5+ units unlock 18% off boutique reseller pricing.'
  }
];

// Whole-word matching, so "pincode" is not mistaken for "cod".
const RULES = [
  [/\b(deliver\w*|ship\w*|pincode|days)\b/, null],
  [/\b(cod|cash|payment|gateway)\b/, `${FAQ_ITEMS[0].a} ${FAQ_ITEMS[1].a}`],
  [/\b(video|call|fabric|check)\b/, FAQ_ITEMS[2].a],
  [/\b(silk|pure|authentic|mark)\b/, FAQ_ITEMS[3].a],
  [/\b(return|exchange|refund)\w*/, FAQ_ITEMS[4].a],
  [/\b(bulk|wholesale|reseller|discount)\w*/, FAQ_ITEMS[5].a]
];

export function faqReply(question, pincode) {
  const rule = RULES.find(([pattern]) => pattern.test(question.toLowerCase()));
  if (!rule) {
    return 'Our handloom specialist can answer that right away on WhatsApp! Tap "WhatsApp Chat" below or ask about COD, Silk Mark, shipping, video calls, or bulk discounts.';
  }
  return (
    rule[1] ??
    `We deliver across 26,000+ Indian pincodes in 2–5 business days. Your current pincode (${pincode}) qualifies for Cash on Delivery & express dispatch!`
  );
}
