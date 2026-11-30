import { route, requireRedis, readBody, text, HttpError } from '../_lib/http.js';
import { requireAdmin } from '../_lib/auth.js';
import { listProducts, readCatalogue, writeCatalogue } from '../_lib/repositories/products.js';
import { validateProduct } from '../_lib/validate-product.js';

export default route({
  async GET(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    requireAdmin(req);
    res.status(200).json({ products: await listProducts() });
  },
  // Create (no id) or update (with id).
  async POST(req, res) {
    requireAdmin(req);
    requireRedis();
    const input = readBody(req).product ?? {};
    const catalogue = await readCatalogue();
    const existing = input.id ? catalogue.find((p) => p.id === input.id) : null;
    if (input.id && !existing) throw new HttpError(404, 'Product not found');
    const product = validateProduct(input, existing, catalogue);
    await writeCatalogue(
      existing ? catalogue.map((p) => (p.id === product.id ? product : p)) : [product, ...catalogue]
    );
    res.status(200).json({ product });
  },
  async DELETE(req, res) {
    requireAdmin(req);
    requireRedis();
    const id = text(req.query?.id, 60);
    await writeCatalogue((await readCatalogue()).filter((p) => p.id !== id));
    res.status(200).json({ ok: true });
  }
});
