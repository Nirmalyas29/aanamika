(function (AN) {
const CATEGORIES = [
  {
    id: 'cotton-jamdani',
    name: 'Handwoven Cotton Jamdani',
    nameBn: 'হস্তবুনা কটন জামদানি',
    blurb: 'Breathable everyday cotton with motifs woven in by hand, thread by thread. Soft after the first wash, lighter than it looks.',
    accent: 'gold',
  },
  {
    id: 'resham-maslin-jamdani',
    name: 'Bengal Resham Maslin Jamdani',
    nameBn: 'বাংলা রেশম মসলিন জামদানি',
    blurb: 'A fine silk-and-cotton blend with a cool, airy drape. Made for weddings, festivals and slow evenings.',
    accent: 'wine',
  },
];
const GARMENTS = ['Saree', 'Dupatta', 'Stole', 'Fabric'];
const PRICE_BUCKETS = [
  { id: 'u3', label: 'Under ₹3,000', min: 0, max: 3000 },
  { id: '3-7', label: '₹3,000 – ₹7,000', min: 3000, max: 7000 },
  { id: '7-12', label: '₹7,000 – ₹12,000', min: 7000, max: 12000 },
  { id: 'o12', label: '₹12,000 and above', min: 12000, max: Infinity },
];
const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest first' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'name', label: 'Name: A to Z' },
];
const getCategory = (id) => CATEGORIES.find((c) => c.id === id);

Object.assign(AN, { CATEGORIES, GARMENTS, PRICE_BUCKETS, SORTS, getCategory });
})(window.AN);
