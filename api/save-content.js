// Admin only: save (POST) or reset to the built-in defaults (DELETE) all editable site content.
import { route, requireRedis, readBody, HttpError } from './_lib/http.js';
import { requireAdmin } from './_lib/auth.js';
import { normalizeContent, ContentError } from '../shared/content-schema.js';
import { DEFAULT_CONTENT } from '../shared/content.js';
import { writeContent, resetContent } from './_lib/repositories/content.js';

const guard = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  requireAdmin(req);
  requireRedis();
};

export default route({
  async POST(req, res) {
    guard(req, res);
    let content;
    try {
      content = normalizeContent(readBody(req).content, { strict: true });
    } catch (err) {
      if (err instanceof ContentError) throw new HttpError(400, err.message);
      throw err;
    }
    await writeContent(content);
    res.status(200).json({ content });
  },
  async DELETE(req, res) {
    guard(req, res);
    await resetContent();
    res.status(200).json({ content: DEFAULT_CONTENT });
  }
});
