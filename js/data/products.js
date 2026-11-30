(function (AN) {
// Sample data only. Shape mirrors a future REST/GraphQL response (see services/productService.js).
// availability: 'in-stock' | 'made-to-order' | 'sold-out'
const c = (name, hex) => ({ name, hex });
const IVORY = c('Ivory', '#F3E8D2'), WINE = c('Wine', '#7A1520'), GOLD = c('Antique gold', '#A87A1E');
const CLAY = c('Terracotta', '#B4593B'), INDIGO = c('Indigo', '#2E3A63'), MUSTARD = c('Mustard', '#C99A2E');
const ROSE = c('Rose ash', '#C9A5A0'), GREY = c('Silver grey', '#A9A9A6'), BLACK = c('Charcoal', '#33302D');

const base = {
  care: 'Dry clean for the first wash. Afterwards, gentle hand wash in cold water with mild soap, shade dry, and iron on the reverse.',
  weaveNote: 'Each piece is woven on a handloom, so small variations in motif spacing are part of its character.',
};
const SHIP = 'Ships in 3–5 days';
const COT = 'Handwoven cotton', RES = 'Resham–cotton maslin, handwoven';
const SAREE = '6.3 m with blouse piece';

const P = (id, slug, name, nameBn, category, garment, price, colors, motif, length, weight, weave, availability, weaveTime, featured, addedAt, tags, description) =>
  ({ id, slug, name, nameBn, category, garment, price, colors, motif, length, weight, weave, availability, weaveTime, featured, addedAt, tags, description, ...base });

const PRODUCTS = [
  P('AJ-C-001', 'ivory-panna-hazar-cotton-saree', 'Ivory Panna Hazar Cotton Saree', 'পান্না হাজার সুতি শাড়ি', 'cotton-jamdani', 'Saree', 6800, [IVORY, WINE], 'Panna Hazar', SAREE, 'Approx. 480 g', COT, 'in-stock', SHIP, 1, '2026-10-12', ['festive', 'classic'],
    'Thousands of tiny floral dots, the “panna hazar”, scattered across a soft ivory ground, with a wine-maroon border that frames the drape. A saree for pujo mornings and quiet weddings alike.'),
  P('AJ-C-002', 'terracotta-terchha-cotton-saree', 'Terracotta Terchha Cotton Saree', 'তেরছা সুতি শাড়ি', 'cotton-jamdani', 'Saree', 7400, [CLAY, IVORY], 'Terchha (diagonal)', SAREE, 'Approx. 500 g', COT, 'in-stock', SHIP, 2, '2026-11-02', ['earthy', 'diagonal'],
    'Diagonal bands of ivory motifs travel across a warm terracotta body, the colour of fresh village clay. Easy to drape, easy to wear all day.'),
  P('AJ-C-003', 'indigo-butidar-cotton-saree', 'Indigo Butidar Cotton Saree', 'বুটিদার সুতি শাড়ি', 'cotton-jamdani', 'Saree', 6200, [INDIGO, IVORY], 'Butidar (scattered buti)', SAREE, 'Approx. 470 g', COT, 'made-to-order', 'Woven to order, 3–4 weeks', 5, '2026-09-20', ['indigo', 'everyday'],
    'Deep indigo with small ivory butis, evenly spaced and woven by hand. A dependable saree for work days and long journeys.'),
  P('AJ-C-004', 'mustard-phulwar-cotton-dupatta', 'Mustard Phulwar Cotton Dupatta', 'ফুলওয়ার সুতি ওড়না', 'cotton-jamdani', 'Dupatta', 2900, [MUSTARD, WINE], 'Phulwar (flower)', '2.4 m × 0.9 m', 'Approx. 190 g', COT, 'in-stock', SHIP, 7, '2026-10-25', ['gift'],
    'A mustard dupatta with a flowering vine woven along both ends. It lifts a plain kurta without trying too hard.'),
  P('AJ-C-005', 'wine-border-cotton-stole', 'Wine Border Cotton Stole', 'সুতি স্টোল', 'cotton-jamdani', 'Stole', 1650, [IVORY, WINE], 'Border jaal', '2.0 m × 0.6 m', 'Approx. 120 g', COT, 'in-stock', SHIP, 9, '2026-11-15', ['gift', 'light'],
    'A light ivory stole with a woven wine border. Wear it over a shirt, a saree or a winter coat.'),
  P('AJ-C-006', 'handwoven-cotton-kurta-fabric', 'Handwoven Cotton Kurta Fabric', 'সুতি কুর্তা কাপড়', 'cotton-jamdani', 'Fabric', 3200, [BLACK, GOLD], 'Butidar', '2.5 m × 1.1 m', 'Approx. 360 g', COT, 'in-stock', SHIP, 10, '2026-08-30', ['tailoring'],
    'Charcoal cotton with small gold butis, cut as a 2.5 m length for a kurta. Take it to your own tailor.'),
  P('AJ-R-001', 'gold-jaal-resham-maslin-saree', 'Gold Jaal Resham Maslin Saree', 'জাল রেশম মসলিন শাড়ি', 'resham-maslin-jamdani', 'Saree', 14500, [IVORY, GOLD], 'Jaal (net)', SAREE, 'Approx. 420 g', RES, 'made-to-order', 'Woven to order, 5–6 weeks', 3, '2026-11-20', ['bridal', 'signature'],
    'An all-over gold jaal on ivory maslin, light enough to fold into a small pouch. Our most-requested saree for weddings.'),
  P('AJ-R-002', 'rose-ash-butidar-resham-maslin-saree', 'Rose Ash Butidar Resham Maslin Saree', 'বুটিদার রেশম মসলিন শাড়ি', 'resham-maslin-jamdani', 'Saree', 12800, [ROSE, WINE], 'Butidar', SAREE, 'Approx. 410 g', RES, 'in-stock', SHIP, 4, '2026-10-05', ['pastel', 'festive'],
    'A muted rose-ash body with wine butis and a fine wine border. Soft, sheer and quietly festive.'),
  P('AJ-R-003', 'ivory-phulwar-resham-maslin-saree', 'Ivory Phulwar Resham Maslin Saree', 'ফুলওয়ার রেশম মসলিন শাড়ি', 'resham-maslin-jamdani', 'Saree', 15900, [IVORY, CLAY, GOLD], 'Phulwar', SAREE, 'Approx. 430 g', RES, 'made-to-order', 'Woven to order, 6–8 weeks', 6, '2026-09-02', ['bridal', 'heirloom'],
    'Phulwar blooms in terracotta and gold climb across ivory maslin. A heirloom design in a feather-light cloth.'),
  P('AJ-R-004', 'wine-resham-maslin-dupatta', 'Wine Resham Maslin Dupatta', 'রেশম মসলিন ওড়না', 'resham-maslin-jamdani', 'Dupatta', 4800, [WINE, GOLD], 'Butidar', '2.4 m × 0.9 m', 'Approx. 150 g', RES, 'in-stock', SHIP, 8, '2026-11-10', ['gift', 'festive'],
    'A wine-maroon dupatta scattered with gold butis. It sits well over plain silk, cotton or a simple lehenga.'),
  P('AJ-R-005', 'silver-grey-resham-maslin-stole', 'Silver Grey Resham Maslin Stole', 'রেশম মসলিন স্টোল', 'resham-maslin-jamdani', 'Stole', 3400, [GREY, IVORY], 'Border jaal', '2.0 m × 0.6 m', 'Approx. 90 g', RES, 'in-stock', SHIP, 11, '2026-10-18', ['gift', 'light'],
    'A cool silver-grey stole with a pale woven border. Light enough to carry in a handbag all year.'),
  P('AJ-R-006', 'resham-maslin-kurta-fabric', 'Resham Maslin Kurta Fabric', 'রেশম মসলিন কুর্তা কাপড়', 'resham-maslin-jamdani', 'Fabric', 5600, [CLAY, GOLD], 'Jaal', '2.5 m × 1.1 m', 'Approx. 280 g', RES, 'sold-out', 'Next batch: ask on WhatsApp', 12, '2026-07-14', ['tailoring'],
    'A terracotta resham maslin length with a fine gold jaal, cut for one kurta. Currently sold out; message us to reserve from the next batch.'),
];

Object.assign(AN, { PRODUCTS });
})(window.AN);
