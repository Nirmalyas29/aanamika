// Default catalogue. The API serves Redis data instead once the admin panel writes it.
const BASE_PRODUCTS = [
  {
    id: 'anm-101',
    slug: 'royal-kanjivaram-kataan-silk-saree',
    sku: 'ANM-SLK-101',
    title: 'Royal Kataan Banarasi Pure Silk Saree with Zari Pallu',
    category: 'Banarasi & Silk Sarees',
    fabric: 'Pure Kataan Silk',
    weave: 'Handloom Kadwa Zari',
    price: 3499,
    mrp: 6999,
    isBestSeller: true,
    bestSellerRank: '#1 Best Seller in Silk Sarees',
    codAvailable: true,
    silkMark: true,
    fastDispatch: true,
    colors: ['Midnight Navy', 'Emerald Forest', 'Ivory Gold'],
    sizes: ['Free Size (6.3m with Blouse)'],
    pattern: 'banarasi',
    palette: ['#1E293B', '#2563EB', '#93C5FD'],
    description:
      'Handwoven in Varanasi using 100% pure mulberry kataan silk threads and tested silver-gilt zari motifs. Includes an unstitched 0.8m brocade blouse piece with matching border.',
    highlights: [
      'Silk Mark Certified 100% Pure Kataan Mulberry Silk',
      'Authentic Handloom Kadwa Meenakari & Zari Border',
      'Includes 0.80m Matching Unstitched Brocade Blouse Piece',
      'Live Video Fabric Verification Available on WhatsApp Before Dispatch'
    ],
    specs: {
      Length: '5.50 meters Saree + 0.80 meters Blouse',
      Weight: '640 grams (Lightweight Drape)',
      Origin: 'Varanasi Handloom Cluster, India',
      WashCare: 'Dry Clean Only • Store in Muslin Bag'
    }
  },
  {
    id: 'anm-102',
    slug: 'dhakai-jamdani-muslin-handloom-saree',
    sku: 'ANM-HND-102',
    title: 'Dhakai Jamdani Soft Cotton-Silk Muslin Saree',
    category: 'Handloom Cotton & Linen',
    fabric: 'Cotton Silk Muslin',
    weave: 'Fine Nakshi Jamdani',
    price: 1899,
    mrp: 3799,
    isBestSeller: true,
    bestSellerRank: '#1 Best Seller in Handloom',
    codAvailable: true,
    silkMark: false,
    fastDispatch: true,
    colors: ['Pearl Mist', 'Slate Blue', 'Sage Leaf'],
    sizes: ['Free Size (5.5m)'],
    pattern: 'jamdani',
    palette: ['#334155', '#0D9488', '#CCFBF1'],
    description:
      'Feather-light breathable Dhakai Jamdani woven by master artisans in Nadia & Shantipur. Features all-over floral butis and a heritage geometric temple pallu.',
    highlights: [
      'Ultra-Breathable 100-Count Cotton-Silk Muslin Weave',
      'Hand-inserted Jamdani Floral Butis Across Entire Body',
      'Zero Starch Stiffness — Easy All-Day Festive & Office Drape',
      'Direct Weaver-to-Wardrobe Pricing with COD'
    ],
    specs: {
      Length: '5.50 meters (Without Blouse Piece)',
      Weight: '380 grams (Featherlight)',
      Origin: 'Shantipur & Phulia, West Bengal',
      WashCare: 'Gentle Cold Hand Wash / Mild Dry Clean'
    }
  },
  {
    id: 'anm-103',
    slug: 'nakshi-kantha-stitch-tussar-silk-saree',
    sku: 'ANM-TSR-103',
    title: 'Hand-Embroidered Nakshi Kantha Pure Tussar Silk Saree',
    category: 'Banarasi & Silk Sarees',
    fabric: 'Ghicha Tussar Silk',
    weave: 'Hand Nakshi Kantha Stitch',
    price: 4299,
    mrp: 7999,
    isBestSeller: true,
    bestSellerRank: '#2 Trending Artisan Pick',
    codAvailable: true,
    silkMark: true,
    fastDispatch: true,
    colors: ['Natural Sand & Indigo', 'Charcoal & Silver'],
    sizes: ['Free Size (6.3m with Blouse)'],
    pattern: 'kantha',
    palette: ['#0F172A', '#475569', '#E2E8F0'],
    description:
      'Each saree takes 28 days of meticulous hand-stitching by rural women artisans in Birbhum on pure Bhagalpuri Tussar silk, depicting folk botanical vines.',
    highlights: [
      '28-Day Authentic Hand-Stitched Nakshi Kantha Craftsmanship',
      'Certified Pure Tussar Silk with Natural Organic Sheen',
      'Comes with Hand-Stitched Matching Tussar Blouse Piece',
      'Request Close-Up Stitch Video on WhatsApp'
    ],
    specs: {
      Length: '5.50 meters Saree + 0.80 meters Blouse',
      Weight: '520 grams',
      Origin: 'Santiniketan / Birbhum Cluster, West Bengal',
      WashCare: 'Dry Clean Only'
    }
  },
  {
    id: 'anm-104',
    slug: 'chanderi-silk-festive-anarkali-kurta-set',
    sku: 'ANM-KRT-104',
    title: 'Chanderi Silk Zari-Woven Kurta, Pant & Organza Dupatta Set',
    category: 'Festive Kurtas & Sets',
    fabric: 'Chanderi Silk & Mulmul',
    weave: 'Handloom Chanderi',
    price: 1599,
    mrp: 3299,
    isBestSeller: true,
    bestSellerRank: '#1 Best Seller in Ethnic Sets',
    codAvailable: true,
    silkMark: false,
    fastDispatch: true,
    colors: ['Steel Indigo', 'Emerald Mint', 'Classic Ivory'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    pattern: 'chanderi',
    palette: ['#1E3A8A', '#0284C7', '#BAE6FD'],
    description:
      'Tailored 3-piece festive ensemble crafted in pure Chanderi silk with soft 100% cotton mulmul lining, straight-fit trousers, and a scalloped zari organza dupatta.',
    highlights: [
      '3-Piece Set: Straight Kurta + Comfort Trousers + Zari Dupatta',
      'Breathable Pure Cotton Mulmul Inner Lining Included',
      'Intricate Neckline Zari Yoke & Scalloped Dupatta Borders',
      '7-Day Easy Size Exchange via WhatsApp Concierge'
    ],
    specs: {
      SetContents: '1 Kurta, 1 Trouser, 1 Dupatta (2.25m)',
      Lining: '100% Soft Cotton Mulmul',
      Origin: 'Chanderi, Madhya Pradesh',
      WashCare: 'Gentle Hand Wash / Dry Clean'
    }
  },
  {
    id: 'anm-105',
    slug: 'bhagalpuri-linen-zari-border-saree',
    sku: 'ANM-LIN-105',
    title: 'Pure Bhagalpuri Handloom Linen Saree with Silver Zari Border',
    category: 'Handloom Cotton & Linen',
    fabric: '100% Pure Linen',
    weave: 'Slub Linen Handloom',
    price: 1299,
    mrp: 2599,
    isBestSeller: false,
    bestSellerRank: 'Top Value Pick',
    codAvailable: true,
    silkMark: false,
    fastDispatch: true,
    colors: ['Cloud Grey', 'Teal Slate', 'Oatmeal'],
    sizes: ['Free Size (6.3m with Blouse)'],
    pattern: 'linen',
    palette: ['#334155', '#64748B', '#F1F5F9'],
    description:
      'Crisp, elegant pure flax linen saree woven in Bhagalpur with a subtle metallic zari temple border—ideal for workwear, daytime events, and summer celebrations.',
    highlights: [
      '100% Pure Breathable Flax Linen Yarn',
      'Elegant Silver Zari Tissue Border & Tassel Pallu',
      'Includes Contrasting Running Blouse Piece',
      'Available for Single & Boutique Bulk Orders'
    ],
    specs: {
      Length: '5.50 meters Saree + 0.80 meters Blouse',
      Weight: '450 grams',
      Origin: 'Bhagalpur, Bihar',
      WashCare: 'Mild Cold Wash • Steam Iron'
    }
  },
  {
    id: 'anm-106',
    slug: 'kashmiri-kani-weave-pashmina-shawl',
    sku: 'ANM-SHW-106',
    title: 'Kashmiri Kani Jamawar Woven Wool-Silk Heritage Shawl',
    category: 'Shawls & Dupattas',
    fabric: 'Fine Wool & Silk Blend',
    weave: 'Traditional Kani Loom',
    price: 2499,
    mrp: 4999,
    isBestSeller: false,
    bestSellerRank: 'Winter Heirloom Choice',
    codAvailable: true,
    silkMark: false,
    fastDispatch: true,
    colors: ['Deep Obsidian', 'Royal Cobalt', 'Almond Cream'],
    sizes: ['Full Wrap (100cm x 200cm)'],
    pattern: 'kani',
    palette: ['#0F172A', '#1D4ED8', '#DBEAFE'],
    description:
      'Intricately patterned Kani jamawar shawl featuring classic chinar and paisley motifs woven seamlessly into a warm, ultra-soft wool-silk drape.',
    highlights: [
      'Generous Full-Length 100cm x 200cm Heirloom Wrap',
      'Reversible Intricate Jamawar Paisley Weaving',
      'Zero-Itch Soft Wool-Silk Finish for Evening Occasions',
      'Gift-Ready Keepsake Box Packaging Included'
    ],
    specs: {
      Dimensions: '100 cm x 200 cm',
      Weight: '410 grams',
      Origin: 'Srinagar Cluster, Kashmir',
      WashCare: 'Dry Clean Only'
    }
  },
  {
    id: 'anm-107',
    slug: 'handcrafted-nakshi-kantha-quilt-bedcover',
    sku: 'ANM-HOM-107',
    title: 'King-Size Hand-Stitched Nakshi Kantha Cotton Bedcover Set',
    category: 'Home & Heirloom',
    fabric: '100% Pure Mulmul Cotton',
    weave: '3-Layer Hand Kantha',
    price: 2199,
    mrp: 4499,
    isBestSeller: false,
    bestSellerRank: '5-Star Home Favorite',
    codAvailable: true,
    silkMark: false,
    fastDispatch: true,
    colors: ['Indigo & Ivory', 'Slate & Mist'],
    sizes: ['King (90" x 108") + 2 Pillow Covers'],
    pattern: 'bedcover',
    palette: ['#1E293B', '#0F766E', '#CCFBF1'],
    description:
      'Three layers of breathable vintage-washed cotton mulmul hand-quilted with thousands of running kantha stitches. Includes two matching embroidered pillow shams.',
    highlights: [
      'Includes 1 King Bedcover (90"x108") + 2 Pillow Covers',
      '100% Hand-Stitched Running Kantha on 3-Layer Cotton',
      'Reversible Design — Gets Softer After Every Wash',
      'COD & Live Video Pattern Selection on WhatsApp'
    ],
    specs: {
      Dimensions: '90 x 108 inches (King Size)',
      SetContents: '1 Bedcover + 2 Pillow Covers (18"x27")',
      Origin: 'Bolpur, West Bengal',
      WashCare: 'Gentle Machine Wash Cold / Line Dry'
    }
  },
  {
    id: 'anm-108',
    slug: 'organza-silk-handpainted-floral-dupatta',
    sku: 'ANM-DUP-108',
    title: 'Hand-Painted Kalamkari & Zari Tissue Organza Dupatta',
    category: 'Shawls & Dupattas',
    fabric: 'Pure Silk Organza',
    weave: 'Hand-Painted & Zari',
    price: 899,
    mrp: 1799,
    isBestSeller: false,
    bestSellerRank: 'Under ₹999 Deal',
    codAvailable: true,
    silkMark: false,
    fastDispatch: true,
    colors: ['Pearl Silver', 'Sky Mist', 'Champagne'],
    sizes: ['2.50 Meters'],
    pattern: 'dupatta',
    palette: ['#334155', '#2563EB', '#E0F2FE'],
    description:
      'Elevate any solid kurta set with this translucent silk organza dupatta adorned with artisan brush-painted botanicals and four-sided gota-zari edging.',
    highlights: [
      'Full 2.50-Meter Length with 4-Side Zari Border',
      'Artisan Brush-Painted Botanical Motifs',
      'Pairs Effortlessly with White, Navy, or Black Kurtas',
      'Instant Dispatch within 24 Hours'
    ],
    specs: {
      Dimensions: '2.50 meters x 36 inches',
      Weight: '160 grams',
      Origin: 'Jaipur & Kolkata Studio',
      WashCare: 'Dry Clean Recommended'
    }
  }
];

import { EXTRA_PRODUCTS } from './more-products.js';

export const PRODUCTS = [...BASE_PRODUCTS, ...EXTRA_PRODUCTS];
