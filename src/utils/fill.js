/** Replaces {name} markers, e.g. fill('Free over {freeDelivery}', { freeDelivery: '₹799' }). */
export const fill = (template, values) => String(template ?? '').replace(/\{(\w+)\}/g, (m, key) => values[key] ?? m);
