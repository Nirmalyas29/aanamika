import { route } from './_lib/http.js';
import { listProducts } from './_lib/repositories/products.js';

export default route({
  async GET(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ products: await listProducts() });
  }
});
