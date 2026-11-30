import { DEFAULT_CONTENT } from '../../shared/content.js';
import { fill } from '../utils/fill.js';

export const FAQ_ITEMS = DEFAULT_CONTENT.faq.items;

const escape = (word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Whole-word matching, so "pincode" is not mistaken for "cod".
const matcher = (keywords) => {
  const words = String(keywords).split(',').map((w) => w.trim().toLowerCase()).filter(Boolean);
  return words.length ? new RegExp(`\\b(${words.map(escape).join('|')})\\b`) : null;
};

/** Answers from the FAQ the admin wrote (`faq` is content.faq). */
export function faqReply(question, pincode, faq = DEFAULT_CONTENT.faq) {
  const q = question.toLowerCase();
  if (matcher(faq.deliveryKeywords)?.test(q)) return fill(faq.deliveryReply, { pincode });
  const hit = faq.items.find((item) => matcher(item.keywords)?.test(q));
  return hit ? hit.a : faq.fallback;
}
