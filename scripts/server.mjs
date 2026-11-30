// Small local server that behaves like Vercel: static files, /api functions, SPA fallback.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png' };
const isFile = (file) => fs.existsSync(file) && fs.statSync(file).isFile();

export function startServer(port) {
  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname.startsWith('/api/')) {
      const file = path.join(root, `${url.pathname}.js`);
      if (url.pathname.includes('_') || !file.startsWith(path.join(root, 'api')) || !isFile(file)) {
        res.statusCode = 404;
        return res.end();
      }
      let body = '';
      for await (const chunk of req) body += chunk;
      Object.assign(req, { body, query: Object.fromEntries(url.searchParams) });
      res.status = (code) => ((res.statusCode = code), res);
      res.json = (data) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify(data));
      };
      return (await import(file)).default(req, res);
    }
    let file = path.join(root, 'dist', url.pathname);
    if (!file.startsWith(path.join(root, 'dist')) || !isFile(file)) file = path.join(root, 'dist/index.html');
    res.setHeader('Content-Type', `${TYPES[path.extname(file)] || 'application/octet-stream'}; charset=utf-8`);
    res.end(fs.readFileSync(file));
  });
  return new Promise((resolve) => server.listen(port, () => resolve(server)));
}
