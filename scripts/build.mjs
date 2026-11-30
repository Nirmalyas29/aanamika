// Builds the website into dist/: JavaScript with esbuild, styles with Tailwind.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import { compile } from 'tailwindcss';

const root = fileURLToPath(new URL('..', import.meta.url));
const at = (...parts) => path.join(root, ...parts);
const require = createRequire(import.meta.url);

if (fs.existsSync(at('.env'))) process.loadEnvFile(at('.env'));
const whatsapp = (process.env.WHATSAPP_NUMBER || process.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '');
if (!whatsapp) console.warn('WARNING: WHATSAPP_NUMBER is not set. Orders will go to a placeholder number.');

fs.rmSync(at('dist'), { recursive: true, force: true });
fs.mkdirSync(at('dist/assets'), { recursive: true });
if (fs.existsSync(at('public'))) fs.cpSync(at('public'), at('dist'), { recursive: true });
fs.rmSync(at('dist/README.txt'), { force: true });

const js = await esbuild.build({
  entryPoints: [at('src/main.jsx')],
  bundle: true,
  minify: true,
  jsx: 'automatic',
  target: 'es2020',
  outdir: at('dist/assets'),
  entryNames: 'app-[hash]',
  define: {
    'process.env.NODE_ENV': '"production"',
    'process.env.WHATSAPP_NUMBER': JSON.stringify(whatsapp)
  },
  metafile: true,
  logLevel: 'warning'
});
const script = path.basename(Object.keys(js.metafile.outputs)[0]);

// Tailwind only emits the classes it finds in the source files.
const words = new Set(
  fs
    .readdirSync(at('src'), { recursive: true })
    .filter((file) => /\.(jsx?|html)$/.test(file))
    .flatMap((file) => fs.readFileSync(at('src', file), 'utf8').split(/[\s"'`{}]+/))
);
const tailwindDir = path.dirname(require.resolve('tailwindcss/package.json'));
const styles = await compile(fs.readFileSync(at('src/index.css'), 'utf8'), {
  base: at('src'),
  loadStylesheet: async () => ({
    base: tailwindDir,
    content: fs.readFileSync(path.join(tailwindDir, 'index.css'), 'utf8')
  })
});
fs.writeFileSync(at('dist/assets/app.css'), styles.build([...words]));

const html = fs
  .readFileSync(at('index.html'), 'utf8')
  .replace('</head>', '  <link rel="stylesheet" href="/assets/app.css" />\n  </head>')
  .replace('</body>', `  <script src="/assets/${script}" defer></script>\n  </body>`);
fs.writeFileSync(at('dist/index.html'), html);
console.log('Built dist/');
