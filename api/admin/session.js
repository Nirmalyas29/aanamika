import { route, readBody, rateLimit, HttpError } from '../_lib/http.js';
import { checkPassword, startSession, endSession, requireAdmin } from '../_lib/auth.js';
import { isRedisConfigured } from '../_lib/redis.js';

export default route({
  async GET(req, res) {
    requireAdmin(req);
    res.status(200).json({ database: isRedisConfigured() });
  },
  async POST(req, res) {
    const body = readBody(req);
    if (isRedisConfigured()) await rateLimit(req, 'login', 10, 900);
    if (!checkPassword(body.password)) {
      await new Promise((resolve) => setTimeout(resolve, 800)); // slow down guessing
      throw new HttpError(401, 'Wrong password');
    }
    startSession(req, res);
    res.status(200).json({ database: isRedisConfigured() });
  },
  async DELETE(req, res) {
    endSession(req, res);
    res.status(200).json({ ok: true });
  }
});
