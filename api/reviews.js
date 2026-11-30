import { route, requireRedis, readBody, rateLimit, text, HttpError } from './_lib/http.js';
import { listProducts } from './_lib/repositories/products.js';
import { listReviews, saveReview } from './_lib/repositories/reviews.js';

async function assertProduct(id) {
  const products = await listProducts();
  if (!products.some((p) => p.id === id)) throw new HttpError(404, 'Unknown product');
}

export default route({
  async GET(req, res) {
    requireRedis();
    const productId = text(req.query?.productId, 40);
    await assertProduct(productId);
    const reviews = await listReviews();
    res.status(200).json({ reviews: reviews.filter((r) => r.approved && r.productId === productId).slice(0, 50) });
  },

  // New reviews stay hidden until the admin approves them.
  async POST(req, res) {
    requireRedis();
    await rateLimit(req, 'reviews', 5, 3600);
    const body = readBody(req);
    const productId = text(body.productId, 40);
    await assertProduct(productId);

    const rating = Number(body.rating);
    const author = text(body.author, 60);
    const comment = text(body.comment, 600);
    if (!author || !comment || !Number.isInteger(rating) || rating < 1 || rating > 5) {
      throw new HttpError(400, 'Please add your name, rating and comment');
    }
    await saveReview({
      id: crypto.randomUUID(),
      productId,
      author,
      city: text(body.city, 60) || 'India',
      rating,
      comment,
      createdAt: new Date().toISOString(),
      approved: false
    });
    res.status(202).json({ ok: true });
  }
});
