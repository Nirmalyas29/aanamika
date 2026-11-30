// Public: the storefront (and the admin editor) read all editable site text from here.
import { route } from './_lib/http.js';
import { DEFAULT_CONTENT } from '../shared/content.js';
import { readContent } from './_lib/repositories/content.js';
import { isRedisConfigured } from './_lib/redis.js';

export default route({
  async GET(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    let content = DEFAULT_CONTENT;
    try {
      content = await readContent();
    } catch (err) {
      console.error('get-content: using defaults', err); // never leave the shop blank
    }
    res.status(200).json({ content, database: isRedisConfigured() });
  }
});
