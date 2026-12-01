import { route, readBody, rateLimit, text, HttpError } from './_lib/http.js';
import { isRedisConfigured } from './_lib/redis.js';
import { listProducts } from './_lib/repositories/products.js';
import { readContent } from './_lib/repositories/content.js';
import { scrubCod } from '../shared/content-schema.js';

// Optional AI brain for Anamika. Set ANTHROPIC_API_KEY in Vercel to turn it on; without it this answers 503
// and the chat window quietly uses its built-in answers instead. Never put the key in the browser code.
const MODEL = () => process.env.CHAT_MODEL || 'claude-haiku-5-5';

async function storeFacts() {
  const [products, content] = await Promise.all([listProducts().catch(() => []), readContent().catch(() => null)]);
  const rules = content?.store;
  const faq = (content?.faq?.items || []).map((i) => `Q: ${i.q}\nA: ${i.a}`).join('\n');
  const coupons = (rules?.coupons || []).map((c) => `${c.code}: ${c.desc}`).join('; ');
  const catalogue = products
    .map((p) => `- ${p.title} | ${p.category} | ₹${p.price} (MRP ₹${p.mrp}) | /product/${p.slug}`)
    .join('\n');
  return `Free delivery above ₹${rules?.freeDeliveryMin ?? 799}, otherwise ₹${rules?.deliveryFee ?? 49}. Coupons: ${coupons}.\n\nFAQ:\n${faq}\n\nCATALOGUE:\n${catalogue}`;
}

const SYSTEM = (facts, pincode) => `You are Anamika, the friendly virtual assistant of Aanamika, a Kolkata handloom and handcraft store that sells over WhatsApp.
You can chat about anything the customer likes (general questions, small talk, jokes, simple help) in a warm, concise way, and you answer questions about the store accurately.
Rules:
- You are an AI assistant, never claim to be human.
- Use only the store facts below for prices, products, offers, delivery and policies. Never invent products, prices, stock or offers. If unsure, say so and suggest WhatsApp.
- Payment is by UPI or bank transfer after the order is confirmed on WhatsApp. Do not offer or mention any other payment mode.
- Keep replies short (under 90 words) and plain text. You may mention a product page path like /product/<slug>.
- Reply in the language the customer writes in (English, Bengali or Hindi).
- The customer's saved pincode is ${pincode || 'not set'}.

STORE FACTS
${facts}`;

export default route({
  async POST(req, res) {
    const key = process.env.ANTHROPIC_API_KEY;
    if (!key) throw new HttpError(503, 'Chat service is not configured');
    if (isRedisConfigured()) await rateLimit(req, 'chat', 30, 600);

    const body = readBody(req);
    const messages = (Array.isArray(body.messages) ? body.messages : [])
      .slice(-12)
      .map((m) => ({ role: m?.role === 'assistant' ? 'assistant' : 'user', content: text(m?.content, 600) }))
      .filter((m) => m.content);
    while (messages.length && messages[0].role !== 'user') messages.shift();
    if (!messages.length || messages[messages.length - 1].role !== 'user') throw new HttpError(400, 'Send a question');

    const upstream = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({
        model: MODEL(),
        max_tokens: 400,
        system: SYSTEM(await storeFacts(), text(body.pincode, 6)),
        messages
      }),
      signal: AbortSignal.timeout(15000)
    });
    if (!upstream.ok) throw new HttpError(502, 'Chat service is busy');
    const data = await upstream.json();
    const reply = scrubCod((data.content || []).map((part) => part.text || '').join('').trim());
    if (!reply) throw new HttpError(502, 'Chat service is busy');
    res.status(200).json({ reply });
  }
});
