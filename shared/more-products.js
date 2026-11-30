// Extra catalogue entries, expanded from compact rows so the default shop feels full.
// Row: category | title | fabric | weave | price | mrp | pattern | palette | colours | sizes
const CATS = {
  s: ['Banarasi & Silk Sarees', 'SLK', 'Varanasi & Bengal weaver clusters', 'Dry Clean Only'],
  c: ['Handloom Cotton & Linen', 'HND', 'West Bengal & Odisha handloom clusters', 'Gentle Cold Hand Wash'],
  k: ['Festive Kurtas & Sets', 'KRT', 'Jaipur & Kolkata studio', 'Gentle Hand Wash / Dry Clean'],
  m: ["Men's Ethnic Wear", 'MEN', 'Lucknow & Kolkata studio', 'Dry Clean Recommended'],
  t: ["Kids' Ethnic Wear", 'KID', 'Kolkata studio', 'Gentle Hand Wash'],
  d: ['Shawls & Dupattas', 'DUP', 'Jaipur, Punjab & Kashmir clusters', 'Dry Clean Recommended'],
  h: ['Home & Heirloom', 'HOM', 'Bolpur & Jaipur artisan clusters', 'Gentle Machine Wash Cold'],
  j: ['Jewellery & Accessories', 'ACC', 'Jaipur & Kolkata artisans', 'Keep Dry • Store in Pouch']
};
const SIZES = {
  saree: ['Free Size (6.3m with Blouse)'], w: ['S', 'M', 'L', 'XL', 'XXL'], m: ['M', 'L', 'XL', 'XXL'],
  t: ['2-3 Yrs', '4-5 Yrs', '6-7 Yrs', '8-9 Yrs'], one: ['Free Size'], dup: ['2.50 Meters'],
  wrap: ['Full Wrap (100cm x 200cm)'], throw: ['Single (60" x 90")', 'Double (90" x 100")'],
  bed: ['Double (90" x 100")', 'King (108" x 108")'], cush: ['16" x 16" (Set of 5)'],
  tbl: ['Runner + 6 Mats'], rug: ['3 x 5 ft', '4 x 6 ft'], bang: ['2.4', '2.6', '2.8']
};
const PAL = [
  ['#7F1D1D', '#B91C1C', '#FECACA'], ['#1E293B', '#2563EB', '#93C5FD'], ['#14532D', '#16A34A', '#BBF7D0'],
  ['#581C87', '#9333EA', '#E9D5FF'], ['#78350F', '#D97706', '#FDE68A'], ['#0F172A', '#475569', '#E2E8F0'],
  ['#831843', '#DB2777', '#FBCFE8'], ['#134E4A', '#0D9488', '#CCFBF1'], ['#7C2D12', '#EA580C', '#FED7AA'],
  ['#1E3A8A', '#0284C7', '#BAE6FD']
];
const ROWS = `
s|Katan Silk Banarasi Saree with Meenakari Border|Katan Silk|Kadwa Meenakari|4999|9999|banarasi|0|Wine Red,Royal Blue,Bottle Green|saree
s|Soft Silk Temple Border Saree with Rich Pallu|Soft Silk|Temple Zari|2799|5999|banarasi|4|Mustard Gold,Maroon|saree
s|Baluchari Silk Saree with Mythological Pallu|Baluchari Silk|Baluchari Brocade|5499|10999|kantha|3|Plum Purple,Rust Orange|saree
s|Tussar Silk Saree with Madhubani Hand Paint|Tussar Silk|Hand-Painted|3899|7499|kantha|5|Sand Beige,Charcoal|saree
s|Organza Silk Saree with Sequin Zari Border|Silk Organza|Sequin Zari|1999|4299|jamdani|6|Rose Pink,Peach,Mint|saree
s|Paithani Silk Saree with Peacock Pallu|Paithani Silk|Peacock Meenakari|5999|12999|banarasi|7|Teal Green,Magenta|saree
s|Uppada Pattu Silk Saree with Jamdani Buti|Pattu Silk|Uppada Jamdani|4199|8499|jamdani|9|Sky Blue,Lilac|saree
c|Bengal Tant Cotton Saree with Woven Border|Tant Cotton|Bengal Tant|899|1799|jamdani|1|Red & White,Navy,Yellow|saree
c|Kota Doria Cotton Saree with Zari Checks|Kota Doria|Kota Checks|1499|2999|linen|4|Beige Gold,Pastel Green|saree
c|Maheshwari Cotton-Silk Saree with Reversible Border|Cotton Silk|Maheshwari|2199|4399|chanderi|8|Coral,Teal|saree
c|Khadi Handspun Cotton Saree|Khadi Cotton|Handspun Khadi|1199|2399|linen|5|Natural White,Grey|saree
c|Chikankari Hand-Embroidered Mulmul Saree|Mulmul Cotton|Lucknowi Chikankari|1799|3599|jamdani|7|White,Powder Blue|saree
c|Sambalpuri Ikat Cotton Saree with Tribal Motifs|Sambalpuri Cotton|Ikat|1699|3399|kantha|0|Maroon,Indigo|saree
c|Block-Print Mulmul Cotton Saree|Mulmul Cotton|Hand Block Print|799|1599|dupatta|2|Leaf Green,Orange|saree
k|Anarkali Cotton-Silk Kurta Set with Dupatta|Cotton Silk|Gota Patti|1799|3599|chanderi|6|Rose,Mustard,Teal|w
k|Banarasi Brocade Kurta with Organza Dupatta|Brocade|Banarasi Weave|2299|4599|banarasi|0|Wine,Navy|w
k|Straight Cotton Kurti with Palazzo Pant|Pure Cotton|Screen Print|899|1999|dupatta|7|Mint,Peach,Grey|w
k|Chikankari Georgette Kurta Set|Georgette|Chikankari|1999|4199|jamdani|9|White,Lemon|w
k|Kalamkari Cotton Kurta Set|Pure Cotton|Kalamkari Print|1299|2599|dupatta|8|Rust,Indigo|w
k|Silk Lehenga Choli with Net Dupatta|Art Silk|Zari Embroidery|3999|8999|banarasi|3|Magenta,Bottle Green|w
k|Sharara Set with Mirror-Work Dupatta|Georgette|Mirror Work|2499|5499|chanderi|4|Mustard,Pink|w
k|Indo-Western Co-ord Set in Handloom Cotton|Handloom Cotton|Ikat Border|1399|2799|linen|1|Indigo,Olive|w
m|Silk-Blend Kurta Pyjama Set|Silk Blend|Self Jacquard|1599|3199|chanderi|1|Navy,Cream,Maroon|m
m|Cotton Linen Nehru Jacket|Cotton Linen|Plain Weave|1299|2999|linen|5|Black,Beige,Grey|m
m|Handloom Khadi Kurta|Khadi Cotton|Handspun Khadi|999|1999|linen|2|White,Sage|m
m|Jacquard Sherwani with Stole|Jacquard Silk|Woven Jacquard|4999|10999|banarasi|4|Gold,Ivory|m
m|Printed Pathani Suit|Pure Cotton|Block Print|1399|2799|dupatta|9|Sky,Olive|m
m|Dhoti Kurta Set with Angavastram|Cotton Silk|Kasavu Border|1799|3599|chanderi|4|Off-White Gold|m
t|Girls Silk Lehenga Choli Set|Art Silk|Zari Border|1099|2499|banarasi|6|Pink,Orange|t
t|Boys Kurta Pyjama Set with Jacket|Cotton Silk|Plain Weave|899|1999|chanderi|1|Navy,Maroon|t
t|Girls Anarkali Gown with Dupatta|Georgette|Sequin Work|999|2299|dupatta|3|Purple,Teal|t
t|Girls Pattu Pavadai Set|Pattu Silk|Temple Border|1299|2799|banarasi|8|Green,Red|t
d|Bandhani Georgette Dupatta|Georgette|Tie-Dye Bandhani|699|1499|dupatta|8|Red,Yellow,Pink|dup
d|Phulkari Embroidered Chinon Dupatta|Chinon|Phulkari|799|1699|dupatta|6|Magenta,Green|dup
d|Kantha Stitch Silk Dupatta|Pure Silk|Kantha Stitch|1099|2199|kantha|5|Black,Ivory|dup
d|Merino Wool Embroidered Stole|Merino Wool|Aari Embroidery|1299|2799|kani|3|Grey,Burgundy|wrap
d|Kullu Woollen Shawl with Geometric Border|Pure Wool|Kullu Handloom|1799|3599|kani|7|Maroon,Navy|wrap
d|Ajrakh Block-Print Cotton Dupatta|Pure Cotton|Ajrakh|599|1299|dupatta|1|Indigo,Madder Red|dup
h|Kantha Throw Blanket, Reversible|Cotton Mulmul|Hand Kantha|1599|3199|bedcover|1|Indigo,Mustard|throw
h|Hand Block-Print Cotton Bedsheet Set|Pure Cotton|Block Print|999|2199|dupatta|2|Green,Blue|bed
h|Reversible Cotton Dohar|Mulmul Cotton|Jaipuri Quilt|1199|2499|bedcover|8|Rust,Teal|bed
h|Handloom Cushion Covers, Set of 5|Cotton|Ikat Weave|599|1299|kantha|0|Maroon,Multicolour|cush
h|Jamdani Table Runner & Mats Set|Cotton|Jamdani|599|1199|jamdani|5|Ivory,Charcoal|tbl
h|Handwoven Cotton Dhurrie Rug|Cotton|Flat Weave|1799|3599|linen|4|Rust,Indigo|rug
j|Kundan Choker Necklace Set with Earrings|Kundan & Alloy|Gold Plated|999|2499|banarasi|4|Gold,Rose Gold|one
j|Oxidised Silver Jhumka Earrings|Oxidised Alloy|Hand Finished|399|999|kani|5|Silver|one
j|Temple Jewellery Haram Set|Brass Antique|Temple Craft|1499|3499|banarasi|4|Antique Gold|one
j|Pearl & Kundan Bridal Choker Set|Pearl & Kundan|Hand Set|799|1799|jamdani|6|Ivory,Pink|one
j|Embroidered Silk Potli Bag|Pure Silk|Zardozi|599|1299|chanderi|0|Maroon,Navy|one
j|Silk Thread Bangles, Set of 12|Silk Thread|Hand Wrapped|349|899|dupatta|6|Red,Green,Multicolour|bang
`;

const slugify = (v) => v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export const EXTRA_PRODUCTS = ROWS.trim().split('\n').map((row, i) => {
  const [key, title, fabric, weave, price, mrp, pattern, pal, colors, sizes] = row.split('|');
  const [category, code, origin, washCare] = CATS[key];
  const n = 201 + i;
  const isSilkSaree = key === 's' && /silk|pattu/i.test(fabric);
  const best = i % 6 === 0;
  return {
    id: `anm-${n}`,
    slug: slugify(title),
    sku: `ANM-${code}-${n}`,
    title, category, fabric, weave,
    price: Number(price),
    mrp: Number(mrp),
    isBestSeller: best,
    bestSellerRank: best ? 'Customer Favourite' : '',
    codAvailable: true,
    silkMark: isSilkSaree,
    fastDispatch: true,
    colors: colors.split(','),
    sizes: SIZES[sizes],
    pattern,
    palette: PAL[Number(pal)],
    description: `${title}, made in ${fabric.toLowerCase()} with ${weave.toLowerCase()} detailing. Sourced from weaver and artisan families, quality-checked and packed in our Kolkata studio.`,
    highlights: [
      `Premium ${fabric} with ${weave} craftsmanship`,
      'Direct from artisan clusters, no middlemen',
      'Cash on Delivery and 7-day easy exchange',
      'Live video check on WhatsApp before dispatch'
    ],
    specs: { Fabric: fabric, Craft: weave, Origin: origin, WashCare: washCare }
  };
});
