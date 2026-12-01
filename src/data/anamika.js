// Anamika, the store assistant. This is the built-in brain: it works offline, with no key and no cost.
// It chats (greetings, jokes, time, simple sums) and answers about the store (products, prices, coupons,
// delivery, payment, exchange). When the optional AI service is set up (api/chat.js) the chat window
// asks that first and only falls back to this.
import { DEFAULT_CONTENT } from '../../shared/content.js';
import { DEFAULT_RULES } from '../../shared/pricing.js';
import { scrubCod } from '../../shared/content-schema.js';
import { pincodeInfo } from './pincodes.js';
import { fill } from '../utils/fill.js';
import { formatINR } from '../utils/format.js';

const COD = /cash[\s-]*on[\s-]*deliv|\bc\.?o\.?d\b/i;
const escape = (word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const any = (q, ...words) => words.some((w) => (w instanceof RegExp ? w.test(q) : q.includes(w)));
const pick = (list, n) => list[Math.abs(n) % list.length];

// ---------------------------------------------------------------- simple sums (no eval)
const WORD_OPS = [
  [/\b(plus|add|added to)\b/g, '+'], [/\b(minus|subtract|less)\b/g, '-'],
  [/\b(times|multiplied by|multiply|into)\b|(?<=\d)\s*[x×]\s*(?=\d)/g, '*'],
  [/\b(divided by|divide|over)\b|÷/g, '/'], [/\bto the power of\b/g, '^']
];

function parseSum(text) {
  let s = text.replace(/(what is|what's|whats|calculate|compute|solve|how much is|=|\?)/g, ' ');
  for (const [re, op] of WORD_OPS) s = s.replace(re, ` ${op} `);
  s = s.replace(/,/g, '').replace(/₹|rs\.?/g, '').trim();
  if (!/^[\d\s+\-*/().^%]+$/.test(s) || !/\d\s*[+\-*/^%)]\s*[\d(]/.test(s.replace(/\s+/g, ''))) return null;
  const tokens = s.match(/\d+\.?\d*|[+\-*/^()%]/g);
  let i = 0;
  const peek = () => tokens[i];
  const expr = () => {
    let v = term();
    while (peek() === '+' || peek() === '-') v = tokens[i++] === '+' ? v + term() : v - term();
    return v;
  };
  const term = () => {
    let v = power();
    while (peek() === '*' || peek() === '/' || peek() === '%') {
      const op = tokens[i++];
      const r = power();
      v = op === '*' ? v * r : op === '/' ? v / r : v % r;
    }
    return v;
  };
  const power = () => {
    const base = unary();
    return peek() === '^' ? (i++, base ** power()) : base;
  };
  const unary = () => {
    if (peek() === '-') return i++, -unary();
    if (peek() === '(') {
      i++;
      const v = expr();
      if (tokens[i++] !== ')') throw new Error('unbalanced');
      return v;
    }
    const n = Number(tokens[i++]);
    if (Number.isNaN(n)) throw new Error('number expected');
    return n;
  };
  try {
    const value = expr();
    return i === tokens.length && Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------- product search
const NOUNS = [
  [/\b(saree|sarees|sari|saris)\b/, /saree/i],
  [/\b(kurta|kurtas|kurti|kurtis)\b/, /kurt/i],
  [/\b(shawl|shawls|stole|stoles)\b/, /shawl|stole/i],
  [/\b(dupatta|dupattas)\b/, /dupatta/i],
  [/\b(jewellery|jewelry|necklace|earring|earrings|jhumka|bangle|bangles|choker)\b/, /necklace|earring|jhumka|bangle|choker|haram|jewel/i],
  [/\b(bag|bags|potli)\b/, /potli|bag/i],
  [/\b(lehenga|lehengas|sharara|gown)\b/, /lehenga|sharara|gown/i],
  [/\b(sherwani|pathani|dhoti|jacket)\b/, /sherwani|pathani|dhoti|jacket/i],
  [/\b(bedsheet|bedcover|blanket|dohar|cushion|rug|runner|home decor)\b/, /bedsheet|bedcover|blanket|dohar|cushion|rug|runner/i],
  [/\b(men|mens|men's|gents|groom)\b/, /men's ethnic/i],
  [/\b(kids|kid|girls|boys|child|children)\b/, /kids'/i]
];
const STOP = new Set(('show me find want need looking look for some any the a an of in on to is are do you have has with and or under below above ' +
  'over less than more best good nice please can could would should recommend suggest buy get give list all what which how much price cost rs rupees ' +
  'budget upto within between around about your from this that these those new top popular sellers seller selling trending ideas idea gift gifts item items piece pieces collection options please').split(' '));
// Occasion words that are not in product names, mapped to what to look for.
const OCCASIONS = [
  [/wedding|bridal|bride|shaadi/, /silk|zari|bridal|banarasi|kataan|lehenga|choker|haram|sherwani/i],
  [/festive|puja|pujo|diwali|durga|eid|navratri/, /silk|zari|festive|brocade|banarasi|kurta|lehenga|sharara/i],
  [/summer|hot|light ?weight/, /cotton|linen|mulmul|khadi|tant/i],
  [/winter|cold|warm/, /shawl|wool|stole|blanket|kullu|merino/i],
  [/office|work|daily|everyday/, /cotton|linen|khadi|tant|kurti/i]
];
const SHOP_WORDS = /\b(show|find|looking|look for|want|need|suggest|recommend|buy|get me|any|have you got|do you have|options|collection|budget)\b/;

function priceRange(q) {
  const num = (s) => Number(String(s).replace(/,/g, ''));
  let m = q.match(/between\s*(?:rs\.?|₹)?\s*([\d,]+)\s*(?:and|to|-)\s*(?:rs\.?|₹)?\s*([\d,]+)/);
  if (m) return [num(m[1]), num(m[2])];
  m = q.match(/(?:under|below|less than|within|upto|up to|max(?:imum)?|budget(?: of)?|around)\s*(?:rs\.?|₹)?\s*([\d,]+)(k)?/);
  if (m) return [0, num(m[1]) * (m[2] ? 1000 : 1)];
  m = q.match(/(?:above|over|more than|min(?:imum)?|starting)\s*(?:rs\.?|₹)?\s*([\d,]+)(k)?/);
  if (m) return [num(m[1]) * (m[2] ? 1000 : 1), Infinity];
  m = q.match(/(?:rs\.?|₹)\s*([\d,]{3,})|([\d,]{3,})\s*(?:rs|rupees|inr)/);
  if (m) return [0, num(m[1] || m[2])];
  return null;
}

export function searchProducts(products, query) {
  const q = query.toLowerCase();
  const range = priceRange(q);
  const nouns = NOUNS.filter(([ask]) => ask.test(q)).map(([, match]) => match);
  const words = (q.match(/[a-z]{3,}/g) || []).filter((w) => !STOP.has(w) && !NOUNS.some(([ask]) => ask.test(w)));
  const hay = (p) => `${p.title} ${p.category} ${p.fabric} ${p.weave} ${p.description}`.toLowerCase();
  const wantsBest = /best ?sell|popular|trending|top|recommend|suggest/.test(q);

  return products
    .filter((p) => nouns.every((n) => n.test(`${p.title} ${p.category}`)))
    .filter((p) => !range || (p.price >= range[0] && p.price <= range[1]))
    .map((p) => {
      const h = hay(p);
      let score = words.reduce((n, w) => n + (h.includes(w) ? 2 : 0), 0);
      score += OCCASIONS.reduce((n, [ask, look]) => n + (ask.test(q) && look.test(h) ? 2 : 0), 0);
      score += nouns.reduce((n, noun) => n + (noun.test(p.title) ? 3 : 0), 0);
      if (wantsBest && p.isBestSeller) score += 2;
      if (/silk mark/.test(q) && p.silkMark) score += 2;
      const unknown = words.filter((w) => !h.includes(w)).length; // typed words this piece does not mention
      return { p, score: score - unknown, relevant: score > 0 || (!words.length && !OCCASIONS.some(([ask]) => ask.test(q))) };
    })
    .filter(({ relevant }) => relevant)
    .sort((a, b) => b.score - a.score || Number(b.p.isBestSeller) - Number(a.p.isBestSeller) || a.p.price - b.p.price)
    .map(({ p }) => p);
}

// ---------------------------------------------------------------- matching the FAQ the admin wrote
const matcher = (keywords) => {
  const words = String(keywords || '').split(',').map((w) => w.trim().toLowerCase()).filter(Boolean);
  return words.length ? new RegExp(`\\b(${words.map(escape).join('|')})\\b`) : null;
};

const JOKES = [
  'Why did the saree go to school? To get a little more *pallu*-sophy! 😄',
  'What do you call a weaver who is always calm? A very loom-inous person.',
  'I tried to tell a cotton joke, but it was a bit too thread-bare. 🙈',
  'Why was the kurta so confident? It had great *sleeve*-lf esteem!'
];

const chip = (...list) => list;
const nav = (label, path) => ({ label, type: 'navigate', path });
const modal = (label, name) => ({ label, type: 'modal', name });
const whatsapp = (label, message) => ({ label, type: 'whatsapp', message });

/**
 * @param {string} message what the customer typed
 * @param {object} ctx { products, faq, rules, pincode, now, turn }
 * @returns {{ text: string, products?: object[], actions?: object[], chips?: string[], fallback?: boolean }}
 * `fallback` means the built-in brain had no real answer, so an AI service (if set up) should take over.
 */
export function anamikaReply(message, ctx = {}) {
  const { products = [], faq = DEFAULT_CONTENT.faq, rules = DEFAULT_RULES, pincode = '700156', now = new Date(), turn = 0 } = ctx;
  const raw = String(message || '').trim();
  const q = raw.toLowerCase().replace(/\s+/g, ' ');
  const reply = (text, extra = {}) => ({ text: scrubCod(text), ...extra });
  if (!q) return reply('Go ahead, I am listening. 😊');

  // --- simple sums
  const sum = /\d/.test(q) ? parseSum(q) : null;
  if (sum !== null) return reply(`That comes to ${Number(sum.toFixed(6)).toLocaleString('en-IN')}. 🧮`);

  // --- small talk
  if (/^(hi+|hello+|hey+|hii+|hola|yo|namaste|namaskar|nomoskar|good (morning|afternoon|evening)|sup)\b/.test(q) || /নমস্কার|হ্যালো|নমস্তে/.test(raw)) {
    const h = now.getHours();
    const part = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
    return reply(`${part}! Namaste 🙏 I am Anamika. I can help you find a saree, check prices and coupons, or just chat. What would you like?`,
      { chips: chip('Show best sellers', 'Sarees under ₹2,000', 'Any coupons?') });
  }
  if (any(q, /how are you|how r u|how do you do|how's it going|hows it going|kemon acho|কেমন আছ/)) {
    return reply('I am doing wonderfully, thank you for asking! 😊 Happy to help you find something beautiful. How are you?');
  }
  if (any(q, /^(i am|i'm|im) (fine|good|great|well|ok|okay)/, /^(fine|good|great|all good|nice)\b/)) {
    return reply('Lovely to hear that! Shall I show you our best sellers, or do you have something in mind?', { chips: chip('Show best sellers', 'Wedding sarees') });
  }
  if (any(q, /who are you|what are you|your name|who r u|tell me about yourself|introduce yourself/)) {
    return reply('I am Anamika, the virtual assistant of Aanamika. 🌸 I am an automated assistant, not a person. I can help with products, prices, coupons, delivery and payments, and I like a good chat too.');
  }
  if (any(q, /are you (a )?(real|human|bot|robot|ai|person)|am i talking to/)) {
    return reply('I am a virtual assistant, so not a human, but I do my best to be helpful and friendly. If you would like to talk to a person from our team, tap the WhatsApp button below.',
      { actions: [whatsapp('Chat with our team', 'Namaste Aanamika! I would like to speak with someone from your team.')] });
  }
  if (any(q, /who (made|created|built|developed) you/)) return reply('I was built for the Aanamika store to make shopping for handloom easier. 💜');
  if (any(q, /^(thanks|thank you|thankyou|thx|ty|dhonnobad|ধন্যবাদ)\b/, /thanks a lot/)) return reply('You are most welcome! 💛 Anything else I can help with?');
  if (any(q, /^(bye|goodbye|good night|see you|tata|cya|ok bye)\b/)) return reply('Goodbye, and happy shopping! Come back anytime. 👋');
  if (any(q, /^(ok|okay|k|cool|nice|great|awesome|wow|good|hmm+|alright|sure)\.?!?$/)) return reply('Great! Let me know if you would like me to suggest something. ✨', { chips: chip('Show best sellers', 'Any coupons?') });
  if (any(q, /\b(joke|funny|make me laugh)\b/)) return reply(pick(JOKES, turn));
  if (any(q, /love you|i like you|you are (great|awesome|sweet|nice|smart|amazing)|you're (great|awesome|sweet|nice|smart|amazing)/)) return reply('That is so kind of you, thank you! 🥰');
  if (any(q, /you are (stupid|dumb|useless|bad)|you're (stupid|dumb|useless|bad)/)) return reply('Sorry I could not help well. Tell me what you are looking for and I will try again, or tap WhatsApp to reach our team.', { actions: [whatsapp('Chat with our team', 'Namaste Aanamika! I need some help.')] });
  if (any(q, /i am bored|i'm bored|im bored/)) return reply('Let us fix that with some window shopping! 🛍️ Want to see what is trending?', { chips: chip('Show best sellers') });
  if (any(q, /what('s| is) the time|current time|time now|what time/)) return reply(`It is ${now.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })} right now. ⏰ Our studio is open 10 AM to 9 PM IST.`);
  if (any(q, /today'?s date|what('s| is) the date|what day|which day|today date/)) {
    return reply(`Today is ${now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}. 📅`);
  }
  if (any(q, /weather|temperature|rain\b/)) return reply('I cannot check live weather, but if it is hot, our breathable cotton and mulmul sarees are a lovely pick. ☀️', { chips: chip('Cotton sarees under ₹1,500') });

  // --- payment (also when someone asks about cash on delivery: we only describe what we accept)
  const payItem = faq.items.find((i) => /pay/.test(i.q.toLowerCase()) && !/gateway/.test(i.q.toLowerCase()));
  if (COD.test(raw) || any(q, /\b(pay|paying|payment|upi|gpay|phonepe|paytm|card|transfer|netbanking)\b/)) {
    return reply(payItem?.a || 'We share a UPI link or QR on WhatsApp once we confirm stock. Bank transfer works too.',
      { actions: [whatsapp('Pay via WhatsApp', 'Namaste Aanamika! I have a question about payment.')] });
  }

  // --- delivery and pincode
  const pin = q.match(/\b[1-9]\d{5}\b/)?.[0];
  const deliveryWords = matcher(faq.deliveryKeywords);
  if (pin && !/₹|rs\b|rupee/.test(q)) {
    const info = pincodeInfo(pin);
    return reply(`Yes, we deliver to ${info.known ? info.city + ' ' : ''}${pin}. Expected delivery: ${info.eta}. We confirm the exact dispatch timeline on WhatsApp.`,
      { actions: [modal('Check another pincode', 'pincode')] });
  }
  if (any(q, /(delivery|shipping|courier) (charge|fee|cost|free)|free (delivery|shipping)|how much.*(delivery|shipping)/)) {
    return reply(`Delivery is free on orders above ${formatINR(rules.freeDeliveryMin)}. Below that, a small fee of ${formatINR(rules.deliveryFee)} applies. Savings from coupons are counted before this check.`);
  }
  if (deliveryWords?.test(q)) {
    return reply(fill(faq.deliveryReply, { pincode }), { actions: [modal('Check my pincode', 'pincode')] });
  }

  // --- orders
  if (any(q, /track|where is my order|order status|my order|dispatch status/)) {
    return reply('You can track an order with its reference (like ANM-2026-1001). Open the tracker below, or message us on WhatsApp with your reference.',
      { actions: [modal('Track my order', 'track'), whatsapp('Ask on WhatsApp', 'Namaste Aanamika! Please share the dispatch status for my Order ID.')] });
  }
  if (any(q, /\b(cancel|change my order|wrong item|damaged|defect)\b/)) {
    return reply('I am sorry about that. Please message our team on WhatsApp with your Order ID, and we will sort it out quickly.',
      { actions: [whatsapp('Message our team', 'Namaste Aanamika! I need help with my order. Order ID: ')] });
  }
  if (any(q, /size|measure|blouse|fit\b/)) {
    return reply('Our sarees are free size (about 6.3 m with blouse piece), and kurtas have a size guide on each product page.', { actions: [modal('Open size guide', 'sizeGuide')] });
  }

  const pct = q.match(/(\d+\.?\d*)\s*%\s*(?:of|on)\s*₹?\s*([\d,]+\.?\d*)/);
  if (pct) return reply(`${pct[1]}% of ${pct[2]} is ${Number(((Number(pct[1]) * Number(pct[2].replace(/,/g, ''))) / 100).toFixed(2)).toLocaleString('en-IN')}. 🧮`);

  // --- coupons and offers
  if (any(q, /\b(coupon|coupons|offer|offers|discount|promo|code|deal|deals|sale)\b/) && !/\b(bulk|wholesale|reseller)\b/.test(q)) {
    const list = rules.coupons.slice(0, 4).map((c) => `• ${c.code}: ${c.title}${c.min ? ` (orders from ${formatINR(c.min)})` : ''}`).join('\n');
    return reply(`Here are some live offers:\n${list}\nAlso, buy 2 or more pieces for an automatic saving. Apply a code in your bag.`,
      { actions: [nav('See all offers', '/offers')] });
  }

  // --- shopping: products
  const hasNoun = NOUNS.some(([ask]) => ask.test(q));
  const certQuestion = /silk mark|certif|authentic|genuine|real silk|pure/.test(q) && !hasNoun && !SHOP_WORDS.test(q);
  const faqHit = faq.items.find((item) => matcher(item.keywords)?.test(q));
  const typed = (q.match(/[a-z]{4,}/g) || []).filter((w) => !STOP.has(w));
  const looksLikeProduct = !faqHit && q.split(' ').length <= 5 && typed.length > 0 &&
    products.some((p) => typed.some((w) => `${p.title} ${p.fabric} ${p.weave}`.toLowerCase().includes(w)));
  const shopping = hasNoun || SHOP_WORDS.test(q) || looksLikeProduct ||
    /best ?sell|popular|trending|gift|wedding|bridal|festive|puja|diwali|summer|winter|under \d|below \d|cheap/.test(q);
  if (shopping && !certQuestion && products.length) {
    const found = searchProducts(products, q);
    if (found.length) {
      const top = found.slice(0, 3);
      const range = priceRange(q);
      const intro = range && range[1] !== Infinity
        ? `I found ${found.length} piece${found.length > 1 ? 's' : ''} up to ${formatINR(range[1])}. Here are some picks:`
        : /best ?sell|popular|trending/.test(q) ? 'These are our best sellers right now:' : `Here ${top.length > 1 ? 'are my top picks' : 'is my pick'} for you:`;
      return reply(intro, { products: top, actions: [nav('See more in shop', '/shop')], chips: chip('Any coupons?', 'How do I pay?') });
    }
    return reply('I could not find an exact match for that. You can browse everything with filters, or tell me the type and budget, like "cotton saree under ₹1,500".',
      { actions: [nav('Browse all products', '/shop')], chips: chip('Show best sellers') });
  }

  // --- the questions and answers written in the admin panel
  if (faqHit) return reply(faqHit.a);

  if (any(q, /\b(whatsapp|human|agent|person|call me|talk to|speak to|contact|phone|number)\b/)) {
    return reply('Of course! Our team is on WhatsApp from 10 AM to 9 PM IST.', { actions: [whatsapp('Chat on WhatsApp', 'Namaste Aanamika! I would like some help.')] });
  }
  if (any(q, /\b(open|hours|timing|timings|studio|address|location|where are you|kolkata)\b/)) {
    return reply('Aanamika is a Kolkata-based handloom studio working with weavers across India. We sell online and over WhatsApp, and our team is available Mon to Sun, 10 AM to 9 PM IST.');
  }
  if (any(q, /help|what can you do|how can you help|menu/)) {
    return reply('I can show you sarees, kurtas, shawls and more by type and budget, share coupons, check delivery to your pincode, explain payments and exchange, and chat about anything light. Try one of these:',
      { chips: chip('Show best sellers', 'Sarees under ₹2,000', 'Any coupons?', 'How do I pay?') });
  }

  // --- general questions this offline brain cannot look up
  if (/\?$|^(what|why|how|when|where|who|which|can|could|is|are|do|does|will)\b/.test(q)) {
    return reply('Good question! I can only answer that one properly from what I know about Aanamika, and I do not have that. I am best with our products, prices, offers, delivery and payments. Would you like me to connect you with our team on WhatsApp?',
      { fallback: true, actions: [whatsapp('Ask our team', `Namaste Aanamika! ${raw}`)], chips: chip('Show best sellers', 'Any coupons?') });
  }
  return reply(faq.fallback, { fallback: true, actions: [whatsapp('Chat on WhatsApp', 'Namaste Aanamika! I would like some help.')], chips: chip('Show best sellers', 'Any coupons?') });
}
