import { route, requireRedis, readBody, text, HttpError } from '../_lib/http.js';
import { requireAdmin } from '../_lib/auth.js';
import { listReviews, getReview, saveReview, removeReview } from '../_lib/repositories/reviews.js';

const guard = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  requireAdmin(req);
  requireRedis();
};

export default route({
  async GET(req, res) {
    guard(req, res);
    res.status(200).json({ reviews: await listReviews() });
  },
  async PATCH(req, res) {
    guard(req, res);
    const { id, approved } = readBody(req);
    const review = await getReview(text(id, 60));
    if (!review) throw new HttpError(404, 'Review not found');
    await saveReview({ ...review, approved: approved === true });
    res.status(200).json({ ok: true });
  },
  async DELETE(req, res) {
    guard(req, res);
    await removeReview(text(req.query?.id, 60));
    res.status(200).json({ ok: true });
  }
});
