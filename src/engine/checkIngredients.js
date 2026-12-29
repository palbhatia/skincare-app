// Checks a pasted ingredient list against the "may make it worse" list.
import { INGREDIENTS } from '../data/culprits.js';
import { riskFor } from './routine.js';

const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function checkIngredients(text, tags = new Set(['all'])) {
  const t = new Set(tags);
  t.add('all');
  const items = String(text || '').replace(/^\s*ingredients?\s*:?/i, '').split(/[,;\n•·]+/).map(s => s.trim().toLowerCase().replace(/\.$/, '')).filter(Boolean);
  const found = [];
  for (const ing of INGREDIENTS) {
    const at = items.findIndex(item =>
      ing.exact?.includes(item) || ing.match.some(m => new RegExp(`(^|[^a-z])${escape(m)}($|[^a-z])`).test(item)));
    if (at < 0) continue;
    const risk = riskFor(ing, t);
    if (risk) found.push({ ...ing, risk, asWritten: items[at], position: at + 1 });
  }
  const rank = { high: 0, medium: 1, low: 2 };
  found.sort((a, b) => rank[a.risk] - rank[b.risk] || a.position - b.position);
  return { count: items.length, found };
}
