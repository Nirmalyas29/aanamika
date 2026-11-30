import NoCodNotice from '../common/NoCodNotice.jsx';

const STEPS = [
  ['Choose a piece', 'পছন্দের পোশাক বাছুন', 'Browse the collection and open any product.'],
  ['Tap “Order on WhatsApp”', 'হোয়াটসঅ্যাপে বার্তা পাঠান', 'A message with the product name and code is ready for you to send.'],
  ['Pay in advance', 'অগ্রিম পেমেন্ট করুন', 'We share payment details on WhatsApp. There is no Cash on Delivery.'],
  ['We pack and ship', 'আমরা পাঠিয়ে দিই', 'You get tracking details on WhatsApp once your parcel leaves Bengal.'],
];

export default function OrderSteps() {
  return (
    <section className="container-x mt-20">
      <h2 className="text-4xl font-semibold text-wine-800">How ordering works</h2>
      <p lang="bn" className="text-gold-600">অর্ডার করার নিয়ম</p>
      <ol className="mt-8 grid gap-px bg-ivory-300 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map(([t, bn, d], i) => (
          <li key={t} className="bg-ivory-50 p-5">
            <span className="font-display text-4xl text-gold-500" aria-hidden="true">{i + 1}</span>
            <h3 className="mt-1 text-xl font-semibold">{t}</h3>
            <p lang="bn" className="text-gold-600">{bn}</p>
            <p className="mt-2 text-ink/75">{d}</p>
          </li>
        ))}
      </ol>
      <div className="mt-6"><NoCodNotice /></div>
    </section>
  );
}
