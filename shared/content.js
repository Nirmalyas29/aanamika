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
  collections[`${key}:tone`] = 'default';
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
    searchAria: 'Search products',
    deliverTo: 'Deliver to {pincode}',
    ordersLabel: 'Orders ({count})',
    wishlistTitle: 'Saved Wishlist',
    cartLabel: 'Cart',
    showCategoryStrip: true,
    showQuickLinks: true,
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
    addToCartLabel: 'Add to Cart',
    saveLabel: 'Save {amount}',
    slides: 4,
    seconds: 6,
    showPanel: true
  },
  layout: {
    showTopBar: true,
    showHero: true,
    sections: [
      { id: 'banners', show: true },
      { id: 'usps', show: true },
      { id: 'categories', show: true },
      { id: 'coupons', show: true },
      { id: 'deals', show: true },
      { id: 'tiles', show: true },
      { id: 'tabs', show: true },
      { id: 'categoryRows', show: true },
      { id: 'reviews', show: true },
      { id: 'more', show: true },
      { id: 'help', show: true }
    ],
    tabs: [
      { collection: 'best-sellers', label: 'Top Picks' },
      { collection: 'new-arrivals', label: 'New Arrivals' },
      { collection: 'deals', label: 'Hot Deals' },
      { collection: 'under-999', label: 'Under ₹999' },
      { collection: 'silk-mark', label: 'Silk Mark' }
    ],
    tabProducts: 8,
    tiles: [
      { collection: 'wedding' },
      { collection: 'festive' },
      { collection: 'summer' },
      { collection: 'winter' },
      { collection: 'gifting' },
      { collection: 'under-499' }
    ],
    couponCount: 6,
    categoryRows: 6,
    moreStart: 12,
    moreStep: 12
  },
  cardText: {
    bestSellerBadge: 'Best Seller',
    offBadge: '{percent}% OFF',
    offText: '{percent}% off',
    viewDetails: 'View Details',
    wishlistTitle: 'Save to Wishlist',
    compareTitle: 'Compare Weave',
    freeDelivery: 'Free Delivery',
    extraDelivery: '+ {fee} delivery',
    onlyLeft: 'Only {left} left',
    goToCart: 'Go to Cart',
    addToCart: 'Add to Cart',
    buyNow: 'Buy Now',
    categoryTag: 'Category',
    collectionTag: 'Collection',
    productsCount: '{count} products',
    allTab: 'All',
    sortBy: 'Sort By',
    sortPopular: 'Popular',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    sortDiscount: 'Biggest Discount',
    loadingText: 'Loading…',
    emptyText: 'Nothing here yet. Check back soon.',
    bestAcrossTitle: 'Best sellers across the store'
  },
  sizeGuide: {
    title: 'Saree & Kurta Size Guide',
    intro: 'All full-length sarees measure 5.50 meters plus an attached 0.80-meter unstitched blouse piece (total 6.30m) unless noted otherwise.',
    columns: ['Kurta Size', 'Bust (in)', 'Waist (in)', 'Length (in)'],
    rows: [
      { size: 'S', bust: '36"', waist: '32"', length: '44"' },
      { size: 'M', bust: '38"', waist: '34"', length: '44"' },
      { size: 'L', bust: '40"', waist: '36"', length: '45"' },
      { size: 'XL', bust: '42"', waist: '38"', length: '45"' },
      { size: 'XXL', bust: '44"', waist: '40"', length: '46"' }
    ],
    note: ''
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
    copiedLabel: 'Copied!',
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
    multiText: 'Buy 2 or more pieces and save 10%; buy 5 or more and save 18%. Applied before your coupon.',
    copyApply: 'Copy & apply',
    appliedNote: '{code} applied to your cart.',
    copiedNote: '{code} copied. {message}',
    goToCart: 'Go to cart',
    startShopping: 'Start shopping'
  },
  store: {
    freeDeliveryMin: FREE_DELIVERY_MIN,
    deliveryFee: DELIVERY_FEE,
    bulkTiers: DEFAULT_BULK_TIERS,
    coupons: DEFAULT_COUPONS
  },
  contact: {
    whatsapp: '',
    floatingFaqLabel: 'Anamika',
    floatingChatLabel: 'Chat on WhatsApp',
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
    title: 'Anamika',
    subtitle: 'Your Aanamika assistant • Online',
    welcome: 'Namaste! I am Anamika, your Aanamika assistant. Ask me about sarees, prices, coupons, delivery or payments, or just say hello and chat with me.',
    chips: ['Show best sellers', 'Sarees under ₹2,000', 'How do I pay?', 'Any coupons?'],
    deliveryKeywords: 'deliver, delivery, ship, shipping, pincode, days',
    deliveryReply: 'We deliver across 26,000+ Indian pincodes in 2–5 business days. Your current pincode ({pincode}) is serviceable, and we confirm the exact dispatch timeline on WhatsApp.',
    inputPlaceholder: 'Message Anamika…',
    fallback: 'I am not sure about that one, but our handloom specialist can help right away on WhatsApp. You can also ask me about products, prices, coupons, payments, Silk Mark, delivery, video calls or bulk discounts.',
    items: [
      {
        q: 'How do I place an order without a payment gateway?',
        a: 'Simply click "Order on WhatsApp" on any product or add items to your WhatsApp Bag and submit your delivery address. Our Aanamika concierge receives your exact SKU list on WhatsApp, confirms stock, and shares a UPI link or QR code so you can pay before dispatch.',
        keywords: 'gateway, order, place'
      },
      {
        q: 'How can I pay for my order?',
        a: 'Once you send your order on WhatsApp and we confirm stock, we share a UPI link or QR code (bank transfer also works). Your order is dispatched after payment is received.',
        keywords: 'pay, payment, upi, transfer'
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
  shop: {
    countLabel: 'Showing {count} Handloom Pieces',
    filtersTitle: 'Filters',
    resetLabel: 'Reset',
    budgetLabel: 'Max Budget',
    allPricesLabel: 'All prices',
    badgesTitle: 'Assurance & Badges',
    bestSellersLabel: 'Best Sellers Only',
    silkMarkLabel: 'Silk Mark Certified',
    savedLabel: 'Saved Items Only',
    sortFeatured: 'Sort: Featured & Best Sellers',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    sortDiscount: 'Biggest Discount',
    loadingText: 'Loading the collection…',
    emptyText: 'No pieces match these filters.',
    showMoreLabel: 'Show more ({left} left)'
  },
  product: {
    inStock: 'In Stock • Ready to Ship',
    shareLabel: 'Share',
    copiedLabel: 'Link Copied',
    freeDelivery: 'FREE Delivery',
    deliveryLabel: 'Delivery',
    deliveringTo: 'Delivering to',
    changeLabel: 'Change',
    quantityLabel: 'Quantity:',
    addToCartLabel: 'Add to Cart',
    buyNowLabel: 'Buy Now',
    offersTitle: 'Available offers',
    viewCouponsLabel: 'View all coupons',
    videoCheckLabel: 'Request Live Video Fabric Check',
    videoCheckMessage: 'Namaste Aanamika! Can I get a quick live video call / daylight video of "{title}" ({sku}) in shade {color}?',
    whatsappShareLabel: 'Share on WhatsApp',
    whatsappShareMessage: 'Look at this handloom piece from Aanamika: {title}',
    trustPayment: 'Secure UPI Payment',
    trustExchange: '7-Day Easy Exchange',
    homeLabel: 'Home',
    highlightsTab: 'Artisan Highlights',
    specsTab: 'Fabric & Loom Specifications',
    reviewsTab: 'Customer Reviews ({count})',
    similarTitle: 'Similar products',
    recentTitle: 'Recently viewed',
    skuLabel: 'SKU',
    priceNote: 'Inclusive of all taxes • Direct weaver price • Pay via UPI on WhatsApp',
    shadeLabel: 'Select Weave Shade:',
    sizeLabel: 'Size / Cut:',
    sizeGuideLink: 'Size & Drape Guide',
    bulkTitle: 'Multi-Piece & Boutique Bulk Savings',
    oneUnit: '1 Unit',
    tierLabel: '{units}+ Units ({percent}% Off)',
    perPiece: '/pc',
    reviewCountOne: '{count} Customer Review',
    reviewCountMany: '{count} Customer Reviews',
    silkMarkBadge: 'Silk Mark Certified',
    thumbnails: ['Full Drape', 'Zari Zoom', 'Weave Detail', 'Pallu View'],
    shareTitle: 'Copy Product Link',
    reviewsEmpty: 'No reviews yet. Be the first to share yours.',
    reviewFormTitle: 'Share Your Review',
    reviewName: 'Your Name',
    reviewCity: 'City',
    reviewRating: 'Rating',
    reviewComment: 'Tell other shoppers about the fabric, drape and service...',
    reviewSubmit: 'Post Review',
    reviewSending: 'Sending…',
    reviewThanks: 'Thank you! Your review will appear once it is approved.',
    reviewError: 'Could not send your review right now. Please try again later.'
  },
  cart: {
    emptyTitle: 'Your cart is empty',
    emptyText: 'Add handloom sarees, kurtas or home textiles to get started.',
    shopNowLabel: 'Shop now',
    deliverTo: 'Deliver to {city} - {pincode}',
    changeLabel: 'Change',
    title: 'My Cart ({count})',
    sellerLine: 'Seller: Aanamika Handloom',
    saveForLater: 'Save for later',
    removeLabel: 'Remove',
    placeOrderLabel: 'Place Order',
    savedTitle: 'Saved for later ({count})',
    moveToCart: 'Move to cart',
    alsoLovedTitle: 'Customers also loved',
    drawerEmptyLabel: 'Start shopping',
    viewCartLabel: 'View Cart',
    checkoutLabel: 'Checkout',
    wishlistTitle: 'My Wishlist ({count})',
    wishlistEmpty: 'Tap the heart on any product to save it here.',
    wishlistBrowse: 'Browse products',
    notFoundText: 'We could not find that page.',
    notFoundButton: 'Back to the store',
    loadingText: 'Loading…',
    itemDelivery: 'Delivery {eta}',
    itemFreeOver: 'Free over {amount}',
    priceTitle: 'Price Details',
    priceOne: 'Price ({count} item)',
    priceMany: 'Price ({count} items)',
    discountLabel: 'Discount',
    bulkSavings: 'Multi-piece savings ({percent}%)',
    couponLine: 'Coupon ({code})',
    couponPending: 'Coupon {code} is not applied yet. Add {amount} more to use it.',
    deliveryCharges: 'Delivery Charges',
    freeWord: 'FREE',
    totalAmount: 'Total Amount',
    youSave: 'You will save {amount} on this order',
    freeBarLocked: 'Add {amount} more for free delivery',
    freeBarUnlocked: 'You have unlocked free delivery!',
    drawerTotal: 'Total',
    couponBoxTitle: 'Offers & Coupons',
    couponPlaceholder: 'Enter coupon code',
    couponApply: 'Apply',
    couponListApply: 'APPLY',
    couponRemove: 'Remove',
    couponUnlock: 'Add {amount} more to unlock',
    couponInvalid: 'That coupon code is not valid.',
    couponMin: 'Add items worth {amount} more to use {code}.',
    couponApplied: 'Coupon {code} applied!',
    subtotalLabel: 'Subtotal',
    bulkShort: 'Multi-piece savings',
    couponShort: 'Coupon {code}',
    deliveryShort: 'Delivery',
    orderTotal: 'Order total'
  },
  checkout: {
    emptyText: 'Your cart is empty.',
    continueShopping: 'Continue shopping',
    step1Title: 'Delivery Address',
    step2Title: 'Order Summary',
    step3Title: 'Payment & WhatsApp Confirmation',
    changeLabel: 'CHANGE',
    editCartLabel: 'Edit cart',
    continueLabel: 'Continue',
    qtyLabel: 'Qty',
    nameLabel: 'Full Name',
    namePlaceholder: 'e.g., Nirmalya Sengupta',
    phoneLabel: 'Mobile Number',
    phonePlaceholder: '+91 98300 XXXXX',
    addressLabel: 'Address (House No., Street, Landmark)',
    cityLabel: 'City',
    pincodeLabel: 'Pincode',
    notesLabel: 'Delivery notes (optional)',
    deliverButton: 'Deliver to this address',
    paymentOptions: [
      { label: 'Pay via WhatsApp (UPI / bank transfer)', hint: 'Send your order on WhatsApp and we share a UPI link or QR to pay.' },
      { label: 'Live Video Call Fabric Check Before Dispatch', hint: 'We show you the exact piece on a video call, then you pay by UPI or bank transfer.' }
    ],
    placeOrderLabel: 'Place Order • {total}',
    placingLabel: 'Placing order…',
    receiptRef: 'Order Reference: {id}',
    receiptSaved: 'Your order is saved with Aanamika. Send it on WhatsApp now so we can confirm stock and share the payment link.',
    receiptUnsaved: 'We could not reach our order desk, so this order is not saved online yet. Please send it on WhatsApp to place it.',
    sendWhatsApp: 'Send Order on WhatsApp Now',
    copyLabel: 'Copy Order Summary',
    copiedLabel: 'Copied Order Summary!'
  },
  popups: {
    trackTitle: 'Track Order via WhatsApp',
    trackPlaceholder: 'Enter Order Ref (e.g., ANM-2026-4821)',
    trackButton: 'Track',
    trackMessage: 'Namaste Aanamika! Please share the live tracking status for Order ID: {id}',
    recentOrders: 'Your Recent Orders',
    openInWhatsApp: 'Open in WA',
    pincodeTitle: 'Check Delivery Pincode',
    pincodePlaceholder: 'Enter 6-digit pincode',
    applyLabel: 'Apply',
    compareBarText: '{count} Selected to Compare',
    compareNow: 'Compare Now',
    compareTitle: 'Compare Handloom Weaves',
    fabricLabel: 'Fabric:',
    weaveLabel: 'Weave:',
    originLabel: 'Origin:',
    orderOnWa: 'Order on WA'
  },
  theme: {
    palette: 'blue'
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
    faqLabel: 'Chat with Anamika',
    pincodeLabel: 'Check Pincode Delivery',
    policiesHeading: 'Boutique Studio & Policies',
    policies: [
      '7-Day Hassle-Free Exchange & Return',
      'Silk Mark & Handloom Authenticity Guarantee',
      'Wholesale & Boutique Reseller Desk (Up to 18% Off)'
    ],
    studioHours: 'Studio Hours: Mon–Sun, 10:00 AM – 9:00 PM IST',
    copyright: 'Aanamika Handloom & Handcraft. All rights reserved.',
    bottomTagline: 'Zero Payment Gateway • WhatsApp Direct Checkout • UPI Payment',
    links: [],
    social: []
  }
};
