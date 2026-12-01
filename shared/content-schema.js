// Describes every editable field. The admin editor draws its form from SCHEMA, and the server
// uses normalizeContent() to check what is saved, so the two can never disagree.
import { isDataImage, isValidDataImage } from './image-data.js';
import { COLLECTION_KEYS, COLLECTION_TEXT, DEFAULT_CONTENT } from './content.js';
import { THEME_NAMES } from './themes.js';

export class ContentError extends Error {}

const TONES = ['rose', 'amber', 'emerald', 'blue', 'indigo', 'fuchsia', 'slate'];
const BANNER_TONES = ['blue', 'rose', 'emerald', 'amber', 'indigo', 'fuchsia', 'slate'];

const HOME_SECTION_LABELS = {
  banners: 'Promo banners',
  usps: 'Four highlights (free delivery, UPI…)',
  categories: 'Shop by category circles',
  coupons: 'Coupons strip',
  deals: 'Deals of the day row',
  tiles: 'Collection tiles',
  tabs: 'Trending tabs with products',
  categoryRows: 'One product row per category',
  reviews: 'Customer quotes',
  more: 'More to love (all products)',
  help: 'Green WhatsApp help button'
};
const HOME_SECTIONS = Object.keys(HOME_SECTION_LABELS);
const COLLECTION_LABELS = Object.fromEntries(COLLECTION_KEYS.map((k) => [k, COLLECTION_TEXT[k][0]]));
const COLLECTION_TONES = ['default', ...BANNER_TONES];

const bool = (key, label, extra = {}) => ({ key, label, type: 'bool', default: true, ...extra });
const text = (key, label, extra = {}) => ({ key, label, type: 'text', max: 200, ...extra });
const area = (key, label, extra = {}) => ({ key, label, type: 'textarea', max: 800, rows: 3, ...extra });
const link = (key, label, extra = {}) => ({
  key, label, type: 'link', max: 300, placeholder: '/shop or https://…', ...extra
});
const image = (key, label, extra = {}) => ({
  key, label, type: 'image', max: 400, placeholder: '/logo.webp or https://…', ...extra
});
const int = (key, label, extra = {}) => ({ key, label, type: 'int', min: 0, max: 1000000, ...extra });
const list = (key, label, fields, extra = {}) => ({ key, label, type: 'list', fields, maxItems: 30, ...extra });
const lines = (key, label, extra = {}) => ({ key, label, type: 'lines', max: 200, maxItems: 20, ...extra });

export const SCHEMA = [
  {
    key: 'brand',
    label: 'Brand & logo',
    help: 'Photos are links: either a file you added to the public folder (like /logo.webp) or an https:// link.',
    fields: [
      text('name', 'Store name', { max: 60, required: true }),
      text('badge', 'Small badge beside the name', { max: 20 }),
      text('tagline', 'Tagline under the name', { max: 100 }),
      image('logo', 'Logo image'),
      image('favicon', 'Browser tab icon (favicon)')
    ]
  },
  {
    key: 'seo',
    label: 'Page title & search description',
    fields: [
      text('title', 'Browser tab title', { max: 120, required: true }),
      text('productTitleSuffix', 'Text after the product name on product pages', { max: 80 }),
      area('description', 'Description shown on Google', { max: 300, rows: 2 })
    ]
  },
  {
    key: 'announcement',
    label: 'Announcement bar',
    help: 'A thin bar above the whole site. Leave the text empty to hide it.',
    fields: [
      text('text', 'Announcement text', { max: 160 }),
      text('linkLabel', 'Link label (optional)', { max: 40 }),
      link('link', 'Link (optional)')
    ]
  },
  {
    key: 'topbar',
    label: 'Top bar',
    fields: [
      text('badge', 'Green badge text', { max: 40 }),
      text('message', 'Offer line', { max: 200 }),
      text('trackLabel', '"Track order" label', { max: 40 }),
      text('chatLabel', '"Chat on WhatsApp" label', { max: 40 }),
      area('chatMessage', 'Message sent when the customer taps chat', { rows: 2 })
    ]
  },
  {
    key: 'header',
    label: 'Header & menu',
    fields: [
      text('searchPlaceholder', 'Search box hint', { max: 140 }),
      text('searchButton', 'Search button label', { max: 20 }),
      text('searchAria', 'Search box name for screen readers', { max: 60 }),
      text('deliverTo', '"Deliver to" line (use {pincode})', { max: 60 }),
      text('ordersLabel', 'Orders button (use {count})', { max: 40 }),
      text('wishlistTitle', 'Heart icon tooltip', { max: 40 }),
      text('cartLabel', 'Cart button label', { max: 20 }),
      bool('showCategoryStrip', 'Show the category strip under the header'),
      bool('showQuickLinks', 'Show the quick links on the right of that strip'),
      list('quickLinks', 'Quick links (right side of the category strip)', [
        text('label', 'Label', { max: 30, required: true }),
        link('link', 'Link', { required: true }),
        { key: 'tone', label: 'Colour', type: 'select', options: TONES, default: 'blue' }
      ], { itemLabel: 'label', maxItems: 8 })
    ]
  },
  {
    key: 'hero',
    label: 'Home hero banner',
    help: 'The big spotlight uses your best-seller products (tick "Best seller" on a product). These are its labels.',
    fields: [
      text('fallbackBadge', 'Badge when a product has no badge text', { max: 30 }),
      text('buyNowLabel', 'Buy button', { max: 30 }),
      text('viewLabel', 'View button', { max: 30 }),
      text('panelTitle', 'Right panel heading', { max: 60 }),
      text('panelTag', 'Right panel tag', { max: 30 }),
      text('rankLabel', 'Label after #1, #2… on the cards', { max: 30 }),
      text('addToCartLabel', 'Add to cart button', { max: 30 }),
      text('saveLabel', 'Saving line (use {amount})', { max: 40 }),
      int('slides', 'How many best sellers to rotate', { min: 1, max: 8, default: 4 }),
      int('seconds', 'Seconds before the next product', { min: 2, max: 60, default: 6 }),
      bool('showPanel', 'Show the right-hand panel of best sellers')
    ]
  },
  {
    key: 'layout',
    label: 'Home page layout',
    help: 'Choose which parts of the home page show and in what order. Use the arrows to move a section, untick "Show" to hide it.',
    fields: [
      bool('showTopBar', 'Show the top bar (offer strip above the logo)'),
      bool('showHero', 'Show the big hero banner'),
      list('sections', 'Home page sections, top to bottom', [
        { key: 'id', label: 'Section', type: 'select', options: HOME_SECTIONS, optionLabels: HOME_SECTION_LABELS, default: 'banners' },
        bool('show', 'Show')
      ], { itemLabel: 'id', maxItems: 14 }),
      list('tabs', 'Trending tabs (in the "tabs" section)', [
        { key: 'collection', label: 'Products shown', type: 'select', options: COLLECTION_KEYS, optionLabels: COLLECTION_LABELS, default: 'best-sellers' },
        text('label', 'Tab name', { max: 30, required: true })
      ], { itemLabel: 'label', maxItems: 6 }),
      int('tabProducts', 'Products shown under the tabs', { min: 1, max: 24, default: 8 }),
      list('tiles', 'Collection tiles (in the "tiles" section)', [
        { key: 'collection', label: 'Collection', type: 'select', options: COLLECTION_KEYS, optionLabels: COLLECTION_LABELS, default: 'wedding' }
      ], { itemLabel: 'collection', maxItems: 9 }),
      int('couponCount', 'Coupons shown in the coupons strip', { min: 1, max: 12, default: 6 }),
      int('categoryRows', 'Category rows shown', { min: 0, max: 20, default: 6 }),
      int('moreStart', '"More to love": products shown first', { min: 4, max: 60, default: 12 }),
      int('moreStep', '"More to love": products added by "Load more"', { min: 4, max: 60, default: 12 })
    ]
  },
  {
    key: 'cardText',
    label: 'Product cards & category pages',
    help: 'Labels on every product card and on category / collection pages. Use {percent}, {fee}, {left}, {count} where shown.',
    fields: [
      text('bestSellerBadge', 'Best seller badge', { max: 30 }),
      text('offBadge', 'Discount badge on the photo (use {percent})', { max: 30 }),
      text('offText', 'Discount text beside the price (use {percent})', { max: 30 }),
      text('viewDetails', '"View details" tag on the photo', { max: 30 }),
      text('wishlistTitle', 'Heart button tooltip', { max: 40 }),
      text('compareTitle', 'Compare button tooltip', { max: 40 }),
      text('freeDelivery', 'Free delivery line', { max: 40 }),
      text('extraDelivery', 'Delivery fee line (use {fee})', { max: 40 }),
      text('onlyLeft', 'Low stock line (use {left})', { max: 40 }),
      text('goToCart', 'Button when already in cart', { max: 30 }),
      text('addToCart', 'Add to cart button', { max: 30 }),
      text('buyNow', 'Buy now button', { max: 30 }),
      text('categoryTag', 'Small word above a category page title', { max: 30 }),
      text('collectionTag', 'Small word above a collection page title', { max: 30 }),
      text('productsCount', 'Product count under the title (use {count})', { max: 40 }),
      text('allTab', 'First fabric tab', { max: 20 }),
      text('sortBy', '"Sort by" label', { max: 20 }),
      text('sortPopular', 'Sort: popular', { max: 30 }),
      text('sortPriceAsc', 'Sort: price low to high', { max: 40 }),
      text('sortPriceDesc', 'Sort: price high to low', { max: 40 }),
      text('sortDiscount', 'Sort: biggest discount', { max: 40 }),
      text('loadingText', 'Loading message', { max: 40 }),
      text('emptyText', 'Message when a page has no products', { max: 100 }),
      text('bestAcrossTitle', 'Heading of the best-sellers row on category pages', { max: 60 })
    ]
  },
  {
    key: 'sizeGuide',
    label: 'Size guide',
    help: 'The pop-up that opens from "Size & Drape Guide" on product pages. Four columns; add or remove rows freely.',
    fields: [
      text('title', 'Pop-up title', { max: 60, required: true }),
      area('intro', 'Text above the table', { max: 400, rows: 3 }),
      lines('columns', 'Table headings (4, one per line)', { max: 30, maxItems: 4 }),
      list('rows', 'Table rows', [
        text('size', 'First column', { max: 20, required: true }),
        text('bust', 'Second column', { max: 20 }),
        text('waist', 'Third column', { max: 20 }),
        text('length', 'Fourth column', { max: 20 })
      ], { itemLabel: 'size', maxItems: 15 }),
      area('note', 'Note under the table (optional)', { max: 300, rows: 2 })
    ]
  },
  {
    key: 'home',
    label: 'Home page',
    fields: [
      list('banners', 'Promo banners (shown under the hero)', [
        text('title', 'Heading', { max: 80, required: true }),
        area('text', 'Text', { max: 240, rows: 2 }),
        text('buttonLabel', 'Button label', { max: 30 }),
        link('link', 'Button link'),
        image('image', 'Background image (optional)'),
        { key: 'tone', label: 'Colour (when no image)', type: 'select', options: BANNER_TONES, default: 'blue' }
      ], { itemLabel: 'title', maxItems: 6 }),
      list('usps', 'Four highlights under the hero', [
        text('title', 'Title', { max: 40, required: true }),
        text('sub', 'Small text', { max: 60 })
      ], { itemLabel: 'title', maxItems: 4 }),
      text('categoriesTitle', '"Shop by category" heading', { max: 60 }),
      text('couponsTitle', 'Coupons heading', { max: 60 }),
      text('couponsLink', 'Coupons link label', { max: 30 }),
      text('copiedLabel', 'Text on a coupon after copying', { max: 20 }),
      text('dealsTitle', 'Deals row heading', { max: 60 }),
      text('dealsSubtitle', 'Deals row sub-heading', { max: 100 }),
      text('moreTitle', '"More to love" heading', { max: 60 }),
      text('loadMoreLabel', 'Load more button', { max: 30 }),
      text('browseLabel', 'Browse button', { max: 30 }),
      text('viewAllLabel', 'View all button', { max: 30 }),
      text('reviewsTag', 'Tag under customer quotes', { max: 30 }),
      list('reviews', 'Customer quotes', [
        text('who', 'Name & city', { max: 60, required: true }),
        area('text', 'Quote', { max: 300, rows: 2, required: true })
      ], { itemLabel: 'who', maxItems: 9 }),
      text('helpButton', 'Green help button', { max: 80 }),
      area('helpMessage', 'Message sent from the help button', { rows: 2 })
    ]
  },
  {
    key: 'collections',
    label: 'Collection & category pages',
    help: 'Titles and descriptions of the deals, wedding, festive… pages. Use {category} and {freeDelivery} in the category sentence.',
    fields: [
      text('categorySubtitle', 'Sentence under every category page title', { max: 200 }),
      ...COLLECTION_KEYS.flatMap((key) => [
        text(`${key}:title`, `${COLLECTION_TEXT[key][0]} · title`, { max: 80, required: true }),
        text(`${key}:sub`, `${COLLECTION_TEXT[key][0]} · description`, { max: 160 }),
        { key: `${key}:tone`, label: `${COLLECTION_TEXT[key][0]} · banner colour`, type: 'select', options: COLLECTION_TONES, default: 'default' }
      ])
    ]
  },
  {
    key: 'offers',
    label: 'Offers page',
    fields: [
      text('title', 'Heading', { max: 60, required: true }),
      area('intro', 'Intro (use {freeDelivery} for the free-delivery amount)', { max: 300, rows: 2 }),
      text('multiTitle', 'Multi-piece box heading', { max: 80 }),
      area('multiText', 'Multi-piece box text', { max: 300, rows: 2 }),
      text('copyApply', 'Copy & apply button', { max: 30 }),
      text('appliedNote', 'Note when applied (use {code})', { max: 80 }),
      text('copiedNote', 'Note when only copied (use {code}, {message})', { max: 100 }),
      text('goToCart', 'Button when the cart has items', { max: 30 }),
      text('startShopping', 'Button when the cart is empty', { max: 30 })
    ]
  },
  {
    key: 'store',
    label: 'Prices, delivery & coupons',
    help: 'These rules are used by the shop and re-checked by the server on every order.',
    fields: [
      int('freeDeliveryMin', 'Free delivery from (₹)'),
      int('deliveryFee', 'Delivery fee below that (₹)', { max: 10000 }),
      list('bulkTiers', 'Multi-piece savings', [
        int('units', 'Pieces (or more)', { min: 2, max: 500, default: 2 }),
        int('percent', 'Discount %', { min: 1, max: 90, default: 10 })
      ], { maxItems: 6, itemLabel: 'units' }),
      list('coupons', 'Coupons', [
        text('code', 'Code (letters & numbers)', { max: 20, required: true }),
        { key: 'type', label: 'Type', type: 'select', options: ['flat', 'percent'], default: 'flat' },
        int('value', 'Value (₹ for flat, % for percent)', { min: 1, max: 100000, default: 100 }),
        int('cap', 'Max discount ₹ (percent type, 0 = none)', { max: 100000 }),
        int('min', 'Minimum bag ₹', { max: 1000000 }),
        text('title', 'Big label (e.g. ₹200 OFF)', { max: 30, required: true }),
        text('desc', 'Description', { max: 160 })
      ], { itemLabel: 'code', maxItems: 20 })
    ]
  },
  {
    key: 'contact',
    label: 'WhatsApp & floating buttons',
    fields: [
      {
        key: 'whatsapp', label: 'WhatsApp number (country code + number, digits only)', type: 'digits',
        help: 'Leave empty to use the WHATSAPP_NUMBER set in Vercel.', placeholder: '919830000000'
      },
      text('floatingFaqLabel', 'Anamika chatbot button label', { max: 30 }),
      text('floatingChatLabel', 'WhatsApp button label', { max: 30 }),
      text('menuTitle', 'WhatsApp menu title', { max: 60 }),
      text('menuStatus', 'WhatsApp menu status line', { max: 60 }),
      list('menuItems', 'WhatsApp menu choices (use {pincode} in the message)', [
        text('label', 'Button text', { max: 50, required: true }),
        area('message', 'Message sent', { max: 300, rows: 2, required: true })
      ], { itemLabel: 'label', maxItems: 8 })
    ]
  },
  {
    key: 'faq',
    label: 'Anamika chatbot',
    help: 'Anamika chats freely and answers store questions. For store questions she uses the first question below whose keywords appear in what the customer types.',
    fields: [
      text('title', 'Window title', { max: 60 }),
      text('subtitle', 'Window sub-title', { max: 80 }),
      area('welcome', 'First message', { rows: 3 }),
      lines('chips', 'Quick question buttons (one per line)', { max: 40, maxItems: 8 }),
      text('deliveryKeywords', 'Delivery keywords (comma separated)', { max: 200 }),
      area('deliveryReply', 'Delivery answer (use {pincode})', { rows: 3 }),
      area('fallback', 'Answer when nothing matches', { rows: 3 }),
      text('inputPlaceholder', 'Message box hint', { max: 60 }),
      list('items', 'Questions & answers', [
        text('q', 'Question', { max: 160, required: true }),
        area('a', 'Answer', { max: 700, rows: 4, required: true }),
        text('keywords', 'Keywords (comma separated)', { max: 200 })
      ], { itemLabel: 'q', maxItems: 30 })
    ]
  },
  {
    key: 'shop',
    label: 'Shop page & filters',
    help: 'Words on the shop page, the sort menu and the filter panel. Use {count} and {left} where shown.',
    fields: [
      text('countLabel', 'Result count line (use {count})', { max: 80 }),
      text('filtersTitle', 'Filter panel title', { max: 30 }),
      text('resetLabel', 'Reset link', { max: 20 }),
      text('budgetLabel', 'Price slider label', { max: 40 }),
      text('allPricesLabel', 'Slider text when there is no price limit', { max: 30 }),
      text('badgesTitle', 'Badges heading', { max: 40 }),
      text('bestSellersLabel', 'Best sellers tick-box', { max: 40 }),
      text('silkMarkLabel', 'Silk Mark tick-box', { max: 40 }),
      text('savedLabel', 'Saved items tick-box', { max: 40 }),
      text('sortFeatured', 'Sort option: featured', { max: 60 }),
      text('sortPriceAsc', 'Sort option: price low to high', { max: 60 }),
      text('sortPriceDesc', 'Sort option: price high to low', { max: 60 }),
      text('sortDiscount', 'Sort option: biggest discount', { max: 60 }),
      text('loadingText', 'Loading message', { max: 80 }),
      text('emptyText', 'Message when nothing matches', { max: 120 }),
      text('showMoreLabel', 'Show more button (use {left})', { max: 60 })
    ]
  },
  {
    key: 'product',
    label: 'Product page',
    help: 'The buy box, tabs and shelves on every product page. Use {title}, {sku}, {color}, {count} where shown.',
    fields: [
      text('homeLabel', 'Breadcrumb "Home"', { max: 30 }),
      text('inStock', 'Stock line', { max: 60 }),
      text('shareLabel', 'Share link button', { max: 30 }),
      text('copiedLabel', 'Share link, after copying', { max: 30 }),
      text('freeDelivery', 'Free delivery line', { max: 40 }),
      text('deliveryLabel', 'Delivery line', { max: 40 }),
      text('deliveringTo', '"Delivering to" text', { max: 40 }),
      text('changeLabel', 'Change pincode link', { max: 30 }),
      text('quantityLabel', 'Quantity label', { max: 30 }),
      text('addToCartLabel', 'Add to cart button', { max: 30 }),
      text('buyNowLabel', 'Buy now button', { max: 30 }),
      text('offersTitle', 'Offers box heading', { max: 40 }),
      text('viewCouponsLabel', 'View coupons link', { max: 40 }),
      text('videoCheckLabel', 'Live video button', { max: 60 }),
      area('videoCheckMessage', 'Message sent from the live video button', { rows: 2 }),
      text('whatsappShareLabel', 'WhatsApp share button', { max: 40 }),
      text('whatsappShareMessage', 'WhatsApp share message (the page link is added after it)', { max: 200 }),
      text('trustPayment', 'Trust note 1', { max: 40 }),
      text('trustExchange', 'Trust note 2', { max: 40 }),
      text('highlightsTab', 'Tab: highlights', { max: 40 }),
      text('specsTab', 'Tab: specifications', { max: 50 }),
      text('reviewsTab', 'Tab: reviews (use {count})', { max: 50 }),
      text('similarTitle', 'Similar products heading', { max: 50 }),
      text('recentTitle', 'Recently viewed heading', { max: 50 }),
      text('skuLabel', '"SKU" label', { max: 20 }),
      text('priceNote', 'Small note under the price', { max: 160 }),
      text('shadeLabel', 'Colour chooser label', { max: 40 }),
      text('sizeLabel', 'Size chooser label', { max: 40 }),
      text('sizeGuideLink', 'Size guide link', { max: 40 }),
      text('bulkTitle', 'Multi-piece savings box heading', { max: 80 }),
      text('oneUnit', 'Multi-piece box: one piece', { max: 20 }),
      text('tierLabel', 'Multi-piece box: tier (use {units}, {percent})', { max: 60 }),
      text('perPiece', 'Per piece suffix', { max: 12 }),
      text('reviewCountOne', 'Review count, one review (use {count})', { max: 40 }),
      text('reviewCountMany', 'Review count, many reviews (use {count})', { max: 40 }),
      text('silkMarkBadge', 'Silk Mark badge on the photo', { max: 40 }),
      lines('thumbnails', 'Names of the 4 small photos (one per line)', { max: 20, maxItems: 4 }),
      text('shareTitle', 'Share button tooltip', { max: 40 }),
      text('reviewsEmpty', 'Text when there are no reviews', { max: 100 }),
      text('reviewFormTitle', 'Review form heading', { max: 50 }),
      text('reviewName', 'Review form: name hint', { max: 40 }),
      text('reviewCity', 'Review form: city hint', { max: 40 }),
      text('reviewRating', 'Review form: rating label', { max: 30 }),
      text('reviewComment', 'Review form: comment hint', { max: 120 }),
      text('reviewSubmit', 'Review form: send button', { max: 30 }),
      text('reviewSending', 'Review form: button while sending', { max: 30 }),
      text('reviewThanks', 'Review form: thank-you message', { max: 140 }),
      text('reviewError', 'Review form: error message', { max: 140 })
    ]
  },
  {
    key: 'cart',
    label: 'Cart, wishlist & 404',
    help: 'Text on the cart drawer, cart page, wishlist page and the "page not found" screen. Use {count}, {city}, {pincode} where shown.',
    fields: [
      text('emptyTitle', 'Empty cart heading', { max: 60 }),
      text('emptyText', 'Empty cart text', { max: 160 }),
      text('shopNowLabel', 'Empty cart button', { max: 30 }),
      text('drawerEmptyLabel', 'Empty cart drawer button', { max: 30 }),
      text('deliverTo', 'Deliver-to line', { max: 60 }),
      text('changeLabel', 'Change pincode button', { max: 30 }),
      text('title', 'Cart heading (use {count})', { max: 40 }),
      text('sellerLine', 'Seller line', { max: 60 }),
      text('saveForLater', 'Save for later button', { max: 30 }),
      text('removeLabel', 'Remove button', { max: 30 }),
      text('placeOrderLabel', 'Place order button', { max: 30 }),
      text('viewCartLabel', 'Drawer: view cart button', { max: 30 }),
      text('checkoutLabel', 'Drawer: checkout button', { max: 30 }),
      text('savedTitle', 'Saved items heading (use {count})', { max: 50 }),
      text('moveToCart', 'Move to cart button', { max: 30 }),
      text('alsoLovedTitle', 'Suggestions heading', { max: 60 }),
      text('wishlistTitle', 'Wishlist heading (use {count})', { max: 50 }),
      text('wishlistEmpty', 'Empty wishlist text', { max: 140 }),
      text('wishlistBrowse', 'Empty wishlist button', { max: 30 }),
      text('notFoundText', 'Page-not-found message', { max: 100 }),
      text('notFoundButton', 'Page-not-found button', { max: 40 }),
      text('loadingText', 'Loading message', { max: 60 }),
      text('itemDelivery', 'Cart line: delivery (use {eta})', { max: 60 }),
      text('itemFreeOver', 'Cart line: free delivery note (use {amount})', { max: 60 }),
      text('priceTitle', 'Price box heading', { max: 40 }),
      text('priceOne', 'Price line, one item (use {count})', { max: 40 }),
      text('priceMany', 'Price line, many items (use {count})', { max: 40 }),
      text('discountLabel', 'Discount line', { max: 30 }),
      text('bulkSavings', 'Multi-piece line (use {percent})', { max: 60 }),
      text('couponLine', 'Coupon line (use {code})', { max: 40 }),
      text('couponPending', 'Coupon not yet valid note (use {code}, {amount})', { max: 160 }),
      text('deliveryCharges', 'Delivery charges line', { max: 40 }),
      text('freeWord', 'Word shown when delivery is free', { max: 20 }),
      text('totalAmount', 'Total line', { max: 40 }),
      text('youSave', 'Savings line (use {amount})', { max: 80 }),
      text('freeBarLocked', 'Free delivery bar (use {amount})', { max: 80 }),
      text('freeBarUnlocked', 'Free delivery bar when unlocked', { max: 80 }),
      text('drawerTotal', 'Cart drawer total label', { max: 20 }),
      text('couponBoxTitle', 'Coupon box heading', { max: 40 }),
      text('couponPlaceholder', 'Coupon code box hint', { max: 40 }),
      text('couponApply', 'Coupon apply button', { max: 20 }),
      text('couponListApply', 'Apply link on a listed coupon', { max: 20 }),
      text('couponRemove', 'Remove coupon link', { max: 20 }),
      text('couponUnlock', 'Coupon locked note (use {amount})', { max: 80 }),
      text('couponInvalid', 'Message: coupon not valid', { max: 100 }),
      text('couponMin', 'Message: bag too small (use {amount}, {code})', { max: 120 }),
      text('couponApplied', 'Message: coupon applied (use {code})', { max: 80 }),
      text('subtotalLabel', 'Receipt: subtotal', { max: 30 }),
      text('bulkShort', 'Receipt: multi-piece savings', { max: 40 }),
      text('couponShort', 'Receipt: coupon (use {code})', { max: 40 }),
      text('deliveryShort', 'Receipt: delivery', { max: 30 }),
      text('orderTotal', 'Receipt: order total', { max: 30 })
    ]
  },
  {
    key: 'checkout',
    label: 'Checkout & receipt',
    help: 'The three checkout steps, the payment choices and the order receipt. Use {total} and {id} where shown.',
    fields: [
      text('emptyText', 'Empty cart message', { max: 100 }),
      text('continueShopping', 'Empty cart button', { max: 40 }),
      text('step1Title', 'Step 1 title', { max: 60 }),
      text('step2Title', 'Step 2 title', { max: 60 }),
      text('step3Title', 'Step 3 title', { max: 80 }),
      text('changeLabel', 'Change link', { max: 20 }),
      text('editCartLabel', 'Edit cart button', { max: 30 }),
      text('continueLabel', 'Continue button', { max: 30 }),
      text('qtyLabel', 'Quantity word in the summary', { max: 20 }),
      text('nameLabel', 'Address form: name', { max: 40 }),
      text('namePlaceholder', 'Address form: name example', { max: 60 }),
      text('phoneLabel', 'Address form: mobile', { max: 40 }),
      text('phonePlaceholder', 'Address form: mobile example', { max: 40 }),
      text('addressLabel', 'Address form: address', { max: 80 }),
      text('cityLabel', 'Address form: city', { max: 30 }),
      text('pincodeLabel', 'Address form: pincode', { max: 30 }),
      text('notesLabel', 'Address form: notes', { max: 60 }),
      text('deliverButton', 'Address form: button', { max: 40 }),
      list('paymentOptions', 'Payment choices', [
        text('label', 'Choice', { max: 80, required: true }),
        area('hint', 'Explanation', { max: 200, rows: 2 })
      ], { itemLabel: 'label', maxItems: 5, minItems: 1 }),
      text('placeOrderLabel', 'Place order button (use {total})', { max: 60 }),
      text('placingLabel', 'Button text while placing', { max: 40 }),
      text('receiptRef', 'Receipt heading (use {id})', { max: 60 }),
      area('receiptSaved', 'Receipt note: order saved', { rows: 2 }),
      area('receiptUnsaved', 'Receipt note: order not saved', { rows: 2 }),
      text('sendWhatsApp', 'Send on WhatsApp button', { max: 60 }),
      text('copyLabel', 'Copy summary button', { max: 40 }),
      text('copiedLabel', 'Copy summary, after copying', { max: 40 })
    ]
  },
  {
    key: 'popups',
    label: 'Track order, pincode & compare',
    fields: [
      text('trackTitle', 'Track order window title', { max: 60 }),
      text('trackPlaceholder', 'Order reference box hint', { max: 80 }),
      text('trackButton', 'Track button', { max: 20 }),
      area('trackMessage', 'Message sent when tracking (use {id})', { rows: 2 }),
      text('recentOrders', 'Recent orders heading', { max: 40 }),
      text('openInWhatsApp', 'Open order button', { max: 30 }),
      text('pincodeTitle', 'Pincode window title', { max: 60 }),
      text('pincodePlaceholder', 'Pincode box hint', { max: 60 }),
      text('applyLabel', 'Apply button', { max: 20 }),
      text('compareBarText', 'Compare bar text (use {count})', { max: 60 }),
      text('compareNow', 'Compare button', { max: 30 }),
      text('compareTitle', 'Compare window title', { max: 60 }),
      text('fabricLabel', 'Compare: fabric', { max: 20 }),
      text('weaveLabel', 'Compare: weave', { max: 20 }),
      text('originLabel', 'Compare: origin', { max: 20 }),
      text('orderOnWa', 'Compare: order button', { max: 30 })
    ]
  },
  {
    key: 'theme',
    label: 'Colours',
    help: 'Pick the main colour of the whole site: buttons, links, banners and the top bar.',
    fields: [
      { key: 'palette', label: 'Main colour', type: 'select', options: THEME_NAMES, default: 'blue' }
    ]
  },
  {
    key: 'footer',
    label: 'Footer',
    fields: [
      list('trust', 'Four trust points', [
        text('title', 'Title', { max: 60, required: true }),
        area('text', 'Text', { max: 160, rows: 2 })
      ], { itemLabel: 'title', maxItems: 4 }),
      text('backToTop', 'Back to top label', { max: 30 }),
      area('about', 'About text', { max: 500, rows: 4 }),
      text('chatLabel', 'Chat button label', { max: 40 }),
      area('chatMessage', 'Chat button message', { rows: 2 }),
      text('shopHeading', 'Column 1 heading', { max: 40 }),
      text('bestSellersLabel', 'Best sellers link', { max: 40 }),
      text('careHeading', 'Column 2 heading', { max: 50 }),
      text('trackLabel', 'Track order link', { max: 50 }),
      text('faqLabel', 'Anamika chat link', { max: 50 }),
      text('pincodeLabel', 'Pincode link', { max: 50 }),
      text('policiesHeading', 'Column 3 heading', { max: 50 }),
      lines('policies', 'Policy lines (one per line)', { max: 120, maxItems: 8 }),
      text('studioHours', 'Studio hours line', { max: 120 }),
      text('copyright', 'Copyright text (the year is added automatically)', { max: 120 }),
      text('bottomTagline', 'Bottom right line', { max: 160 }),
      list('links', 'Extra links (added under Customer Care)', [
        text('label', 'Label', { max: 50, required: true }),
        link('link', 'Link', { required: true })
      ], { itemLabel: 'label', maxItems: 10 }),
      list('social', 'Social links (shown under the about text)', [
        text('label', 'Name (Instagram, Facebook…)', { max: 30, required: true }),
        link('link', 'Link', { required: true })
      ], { itemLabel: 'label', maxItems: 8 })
    ]
  }
];

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const LINK = /^(https:\/\/|\/(?!\/)|tel:|mailto:|#)\S*$/;
const IMAGE = /^(https:\/\/|\/(?!\/))\S*$/;

function cleanValue(field, value, fallback, strict, where) {
  const fail = (message) => {
    if (strict) throw new ContentError(`${where}: ${message}`);
    return fallback;
  };
  if (value === undefined) return fallback;

  switch (field.type) {
    case 'text':
    case 'textarea': {
      if (typeof value !== 'string' && typeof value !== 'number') return fail('must be text');
      const clean = String(value).replace(/\r/g, '').trim();
      const result = (field.type === 'text' ? clean.replace(/\s*\n\s*/g, ' ') : clean).slice(0, field.max);
      return field.required && !result ? fail('cannot be empty') : result;
    }
    case 'link':
    case 'image': {
      const clean = String(value ?? '').trim();
      if (!clean) return field.required ? fail('cannot be empty') : '';
      if (field.type === 'image' && isDataImage(clean)) {
        return isValidDataImage(clean) ? clean : fail('uploaded picture must be a WebP under about 90 KB');
      }
      if (clean.length > field.max) return fail('is too long');
      if (!(field.type === 'link' ? LINK : IMAGE).test(clean)) {
        return fail(field.type === 'link' ? 'must start with https://, / or #' : 'must be an https:// link or a /file in the public folder');
      }
      return clean;
    }
    case 'bool':
      return typeof value === 'boolean' ? value : fail('must be on or off');
    case 'digits': {
      const clean = String(value ?? '').replace(/\D/g, '');
      if (clean && (clean.length < 10 || clean.length > 15)) return fail('needs country code + number (10 to 15 digits)');
      return clean;
    }
    case 'int': {
      const n = Number(value);
      if (!Number.isInteger(n) || n < field.min || n > field.max) return fail(`must be a whole number from ${field.min} to ${field.max}`);
      return n;
    }
    case 'select':
      return field.options.includes(value) ? value : fail('is not an allowed choice');
    case 'lines': {
      if (!Array.isArray(value)) return fail('must be a list');
      return value.map((v) => String(v ?? '').trim().slice(0, field.max)).filter(Boolean).slice(0, field.maxItems);
    }
    case 'list': {
      if (!Array.isArray(value)) return fail('must be a list');
      if (value.length > field.maxItems) return fail(`can have at most ${field.maxItems} entries`);
      if (field.minItems && value.length < field.minItems) return fail(`needs at least ${field.minItems} entry`);
      const items = [];
      value.forEach((entry, index) => {
        if (!isObject(entry)) {
          fail('has an invalid entry');
          return;
        }
        try {
          items.push(
            Object.fromEntries(
              field.fields.map((sub) => [
                sub.key,
                cleanValue(sub, entry[sub.key], emptyFor(sub), true, `${where} #${index + 1} › ${sub.label}`)
              ])
            )
          );
        } catch (err) {
          if (strict) throw err;
        }
      });
      return items;
    }
    default:
      return fallback;
  }
}

function emptyFor(field) {
  if (field.default !== undefined) return field.default;
  if (field.type === 'bool') return false;
  if (field.type === 'int') return field.min ?? 0;
  if (field.type === 'select') return field.options[0];
  return '';
}

/** A fresh, empty entry for the "Add" button in the editor. */
export const blankItem = (field) => Object.fromEntries(field.fields.map((sub) => [sub.key, emptyFor(sub)]));

/**
 * Turns anything into valid content. strict: throw ContentError on the first bad value (used when saving).
 * Not strict: quietly use the default for anything broken (used when reading from the database).
 */

// ---------------------------------------------------------------------------
// The store does not offer cash on delivery, so that wording must never show.
// Text saved earlier in the admin panel is cleaned here, so old content is fixed too.
// ---------------------------------------------------------------------------
const COD = /cash[\s-]*on[\s-]*deliv\w*|\bc\.?o\.?d\b/i;
const COD_ALL = new RegExp(COD.source, 'gi');

export function scrubCod(value) {
  if (typeof value !== 'string' || !COD.test(value)) return value;
  let out = value;
  // 1. drop "•", "|" or "·" separated pieces (top bar messages)
  const parts = out.split(/\s*[•|·]\s*/);
  if (parts.length > 1) out = parts.filter((part) => !COD.test(part)).join(' • ');
  // 2. drop whole sentences
  const sentences = out.split(/(?<=[.!?])\s+/);
  if (COD.test(out) && sentences.length > 1) out = sentences.filter((sentence) => !COD.test(sentence)).join(' ');
  // 3. drop what is left inside a sentence or a keyword list
  if (COD.test(out)) {
    out = out
      .replace(new RegExp(`(?:${COD.source})\\s*(?:(?:is|are)\\s+)?(?:not\\s+)?(?:available|accepted|offered|allowed)[^.!?]*`, 'gi'), '')
      .replace(new RegExp(`\\s*\\(\\s*(?:${COD.source})[^)]*\\)`, 'gi'), '')
      .replace(new RegExp(`,?\\s*(?:\\b(?:or|and|&)\\s+)?(?:${COD.source})`, 'gi'), '')
      .replace(COD_ALL, '')
      .replace(/\s{2,}/g, ' ')
      .replace(/\s+([,.;!?])/g, '$1')
      .replace(/^(?:\s*(?:,|&|\+|\/|and|or)\s*)+|(?:\s*(?:,|&|\+|\/|and|or)\s*)+$/gi, '')
      .trim();
  }
  return /^[\s.,;!?/&+-]*$/.test(out) ? '' : out;
}

// Older saved names of the chatbot, replaced by the new defaults.
const LEGACY = {
  'contact.floatingFaqLabel': ['FAQ Help'],
  'faq.title': ['Aanamika FAQ Assistant', 'FAQ Help'],
  'faq.subtitle': ['Instant answers • 24/7 Automated Help'],
  'footer.faqLabel': ['Open FAQ Help Assistant', 'FAQ Help']
};

function cleanDeep(node) {
  if (typeof node === 'string') return scrubCod(node);
  if (Array.isArray(node)) return node.map(cleanDeep);
  if (isObject(node)) return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, cleanDeep(v)]));
  return node;
}

export function normalizeContent(input, { strict = false } = {}) {
  const out = {};
  for (const section of SCHEMA) {
    const source = isObject(input?.[section.key]) ? input[section.key] : {};
    out[section.key] = {};
    for (const field of section.fields) {
      out[section.key][field.key] = cleanValue(
        field, source[field.key], DEFAULT_CONTENT[section.key][field.key], strict, `${section.label} › ${field.label}`
      );
    }
  }

  const seen = new Set();
  out.store.coupons = out.store.coupons.flatMap((c) => {
    const code = c.code.toUpperCase();
    if (!/^[A-Z0-9]{3,20}$/.test(code)) {
      if (strict) throw new ContentError(`Coupon code "${c.code}" must be 3 to 20 letters or numbers`);
      return [];
    }
    if (seen.has(code)) {
      if (strict) throw new ContentError(`Coupon code ${code} is used twice`);
      return [];
    }
    seen.add(code);
    return [{ ...c, code }];
  });
  if (strict && out.store.coupons.some((c) => c.type === 'percent' && c.value > 100)) {
    throw new ContentError('A percent coupon cannot be above 100%');
  }
  const clean = cleanDeep(out);
  for (const [path, olds] of Object.entries(LEGACY)) {
    const [section, key] = path.split('.');
    if (olds.includes(clean[section][key])) clean[section][key] = DEFAULT_CONTENT[section][key];
  }
  // A list item whose answer was only the cash-on-delivery sentence would now be empty.
  clean.faq.items = clean.faq.items.filter((item) => item.q && item.a);
  return clean;
}
