// Every editable piece of the storefront, with its default text.
// The admin panel (Site content) saves changes to Redis; anything not saved falls back to these values.
import { DEFAULT_BULK_TIERS, DEFAULT_COUPONS, DELIVERY_FEE, FREE_DELIVERY_MIN } from './pricing.js';

export const COLLECTION_KEYS = [
  'deals', 'best-sellers', 'new-arrivals', 'under-499', 'under-999', 'under-1999',
  'silk-mark', 'wedding', 'festive', 'summer', 'winter', 'gifting'
];

export const COLLECTION_TEXT = {
  deals: ['Mega Deals: 50% Off & More', 'Biggest discounts on handloom, straight from the weaver.'],
  'best-sellers': ['Best Sellers', 'The pieces our customers reorder and recommend.'],
  'new-arrivals': ['New Arrivals', 'Fresh from the looms this week.'],
  'under-499': ['Under ₹499', 'Small prices, big craftsmanship.'],
  'under-999': ['Under ₹999', 'Everyday handloom at pocket-friendly prices.'],
  'under-1999': ['Under ₹1,999', 'Festive-ready picks without the splurge.'],
  'silk-mark': ['Silk Mark Certified', 'Government-backed purity assurance on every piece.'],
  wedding: ['Wedding Shop', 'Silks, zari and bridal jewellery for the big day.'],
  festive: ['Festive Edit', 'Kurta sets, brocades and statement dupattas.'],
  summer: ['Summer Cotton Edit', 'Breathable cottons, linens and mulmuls.'],
  winter: ['Winter Warmers', 'Shawls, stoles and cosy home textiles.'],
  gifting: ['Gifting Under ₹1,499', 'Thoughtful gifts for every occasion.']
};

const collections = {};
for (const key of COLLECTION_KEYS) {
  collections[`${key}:title`] = COLLECTION_TEXT[key][0];
  collections[`${key}:sub`] = COLLECTION_TEXT[key][1];
}

export const DEFAULT_CONTENT = {
  brand: {
    name: 'Aanamika',
    badge: 'Direct',
    tagline: 'Silk Mark & Artisan Handloom Store',
    logo: '/logo.webp',
    favicon: '/favicon.webp'
  },
  seo: {
    title: 'Aanamika | Authentic Handloom & Boutique Marketplace — Order on WhatsApp',
    productTitleSuffix: '— Aanamika WhatsApp Store',
    description: 'Aanamika handloom sarees, kurtas, shawls and home textiles. Order on WhatsApp and pay by UPI.'
  },
  announcement: {
    text: '',
    linkLabel: '',
    link: ''
  },
  topbar: {
    badge: 'WhatsApp Direct Store',
    message: 'Free delivery over ₹799 • Easy UPI payment • Use code WELCOME200 for ₹200 off',
    trackLabel: 'Track Order ID',
    chatLabel: 'Chat on WhatsApp',
    chatMessage: 'Namaste Aanamika! I would like assistance choosing a handloom piece.'
  },
  header: {
    searchPlaceholder: 'Search Silk Mark Banarasi, Dhakai Jamdani, Nakshi Kantha, Kurtas...',
    searchButton: 'Search',
    quickLinks: [
      { label: 'Deals', link: '/collection/deals', tone: 'rose' },
      { label: 'Coupons', link: '/offers', tone: 'amber' },
      { label: 'Under ₹999', link: '/collection/under-999', tone: 'emerald' },
      { label: 'Silk Mark Certified', link: '/collection/silk-mark', tone: 'blue' }
    ]
  },
  hero: {
    fallbackBadge: 'Featured',
    buyNowLabel: 'Buy Now',
    viewLabel: 'View Product Page',
    panelTitle: 'Current Best-Selling Weaves',
    panelTag: 'Studio Picks',
    rankLabel: 'Best Seller',
    addToCartLabel: 'Add to Cart'
  },
  home: {
    banners: [],
    usps: [
      { title: 'Free Delivery', sub: 'On orders over ₹799' },
      { title: 'Easy UPI Payment', sub: 'Pay securely on WhatsApp' },
      { title: '7-Day Exchange', sub: 'Easy size & colour swaps' },
      { title: 'Silk Mark & Handloom', sub: 'Authenticity guaranteed' }
    ],
    categoriesTitle: 'Shop by Category',
    couponsTitle: 'Coupons for You',
    couponsLink: 'All offers',
    dealsTitle: 'Deals of the Day',
    dealsSubtitle: 'Biggest discounts, ending tonight',
    moreTitle: 'More to Love',
    loadMoreLabel: 'Load more',
    browseLabel: 'Browse with filters',
    viewAllLabel: 'View all',
    reviewsTag: 'Verified buyer',
    reviews: [
      { who: 'Priya S., Kolkata', text: 'The Dhakai Jamdani was exactly like the video call. Light, soft and true to colour.' },
      { who: 'Anita R., Pune', text: 'Ordered for a wedding, arrived in 4 days. The Banarasi zari work is beautiful.' },
      { who: 'Meera D., Delhi', text: 'The WhatsApp confirmation and simple UPI payment made me comfortable ordering for the first time.' }
    ],
    helpButton: 'Need help choosing? Chat with us on WhatsApp',
    helpMessage: 'Namaste Aanamika! I would like help choosing a handloom piece.'
  },
  collections: {
    ...collections,
    categorySubtitle: 'Shop {category} direct from artisans, with free delivery over {freeDelivery}.'
  },
  offers: {
    title: 'Offers & Coupons',
    intro: 'Stack multi-piece savings with a coupon. Delivery is free on orders over {freeDelivery}.',
    multiTitle: 'Multi-piece savings (automatic)',
    multiText: 'Buy 2 or more pieces and save 10%; buy 5 or more and save 18%. Applied before your coupon.'
  },
  store: {
    freeDeliveryMin: FREE_DELIVERY_MIN,
    deliveryFee: DELIVERY_FEE,
    bulkTiers: DEFAULT_BULK_TIERS,
    coupons: DEFAULT_COUPONS
  },
  contact: {
    whatsapp: '',
    floatingFaqLabel: 'FAQ Help',
    floatingChatLabel: 'WhatsApp Chat',
    menuTitle: 'Aanamika WhatsApp Desk',
    menuStatus: 'Online • Replies in ~2 mins',
    menuItems: [
      { label: 'Check Delivery for my Pincode', message: 'Namaste Aanamika! Please check delivery availability and timeline for pincode {pincode}.' },
      { label: 'Request Live Fabric Video', message: 'Namaste Aanamika! I would like to see a live video of your best-selling silk sarees.' },
      { label: 'Track My Order ID', message: 'Namaste Aanamika! Please share the dispatch status for my Order ID.' },
      { label: 'Bulk / Boutique Enquiry', message: 'Namaste Aanamika! Please share wholesale & boutique reseller catalog pricing.' }
    ]
  },
  faq: {
    title: 'Aanamika FAQ Assistant',
    subtitle: 'Instant answers • 24/7 Automated Help',
    welcome: 'Namaste! Welcome to Aanamika. Ask me anything about payment options, Silk Mark purity, live video fabric checks, or wholesale pricing.',
    chips: ['How do I pay?', 'Live Video Call?', 'Silk Mark Pure?', 'Bulk Discount?'],
    deliveryKeywords: 'deliver, delivery, ship, shipping, pincode, days',
    deliveryReply: 'We deliver across 26,000+ Indian pincodes in 2–5 business days. Your current pincode ({pincode}) is serviceable, and we confirm the exact dispatch timeline on WhatsApp.',
    fallback: 'Our handloom specialist can answer that right away on WhatsApp! Tap "WhatsApp Chat" below or ask about payments, Silk Mark, shipping, video calls, or bulk discounts.',
    items: [
      {
        q: 'How do I place an order without a payment gateway?',
        a: 'Simply click "Order on WhatsApp" on any product or add items to your WhatsApp Bag and submit your delivery address. Our Aanamika concierge receives your exact SKU list on WhatsApp, confirms stock, and shares a UPI link or QR code so you can pay before dispatch.',
        keywords: 'gateway, order, place'
      },
      {
        q: 'How can I pay for my order?',
        a: 'Once you send your order on WhatsApp and we confirm stock, we share a UPI link or QR code (bank transfer also works). Your order is dispatched after payment is received. Cash on Delivery is not available.',
        keywords: 'pay, payment, upi, cod, cash, transfer'
      },
      {
        q: 'Can I see the saree or fabric on a live video call before dispatch?',
        a: 'Absolutely. Select "Live Video Call / Fabric Check" during WhatsApp checkout or tap the Live Video button on any product page. Our studio team will show you the exact weave, pallu, and border in natural daylight.',
        keywords: 'video, call, fabric, check'
      },
      {
        q: 'Are your Banarasi and Tussar sarees Silk Mark certified?',
        a: 'Yes, all our pure silk weaves carry authentic Silk Mark certification tags verifying 100% pure natural mulberry or tussar silk.',
        keywords: 'silk, pure, authentic, mark, certified'
      },
      {
        q: 'What is your return and exchange policy?',
        a: 'We offer a hassle-free 7-day doorstep exchange or return if the item differs from what was shown on WhatsApp or has any weaving defect. Just message your Order ID (#ANM-2026-XXXX) on WhatsApp.',
        keywords: 'return, returns, exchange, refund'
      },
      {
        q: 'Do you offer wholesale or boutique reseller discounts?',
        a: 'Yes! Orders of 2–4 units automatically unlock 10% off, and 5+ units unlock 18% off boutique reseller pricing.',
        keywords: 'bulk, wholesale, reseller, discount'
      }
    ]
  },
  footer: {
    trust: [
      { title: '100% WhatsApp Verified Ordering', text: 'No payment gateway friction. Confirm directly with our Kolkata studio team.' },
      { title: 'Delivery Across India', text: '26,000+ serviceable pincodes with order updates on WhatsApp.' },
      { title: 'Live Daylight Fabric Video', text: 'Preview weave texture, pallu & border on WhatsApp video before shipping.' },
      { title: 'Silk Mark & Artisan Direct', text: 'Certified pure Kataan, Tussar, Jamdani & Nakshi Kantha clusters.' }
    ],
    backToTop: 'Back to Top',
    about: 'Aanamika connects discerning wardrobes directly with master handloom weavers across Varanasi, Shantipur, Santiniketan, and Chanderi—backed by personal WhatsApp concierge care.',
    chatLabel: 'Chat on WhatsApp',
    chatMessage: 'Namaste Aanamika! I visited your online store and have an enquiry.',
    shopHeading: 'Shop Collections',
    bestSellersLabel: 'Current Best Sellers',
    careHeading: 'Customer Care & Orders',
    trackLabel: 'Track My WhatsApp Order ID',
    faqLabel: 'Open FAQ Help Assistant',
    pincodeLabel: 'Check Pincode Delivery',
    policiesHeading: 'Boutique Studio & Policies',
    policies: [
      '7-Day Hassle-Free Exchange & Return',
      'Silk Mark & Handloom Authenticity Guarantee',
      'Wholesale & Boutique Reseller Desk (Up to 18% Off)'
    ],
    studioHours: 'Studio Hours: Mon–Sun, 10:00 AM – 9:00 PM IST',
    copyright: 'Aanamika Handloom & Handcraft. All rights reserved.',
    bottomTagline: 'Zero Payment Gateway • WhatsApp Direct Checkout • UPI Payment'
  }
};
