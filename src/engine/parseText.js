// Reads what someone typed ("oily, get red pimples on my chin, don't have dark spots") and turns it into answers.
// Works on the phone with no internet. The person always gets to check the result before it is used.

const RULES = [
  ['concerns', 'blackheads', /black ?heads?|clogged|closed comedones?|comedones?|congest|tiny bumps|bumps on (my )?forehead/],
  ['concerns', 'pimples', /pimples?|acne|zits?|break(ing)? ?outs?|broke out|white ?heads?|pustules?|\bspots\b(?! (left|from))/],
  ['concerns', 'deep', /cyst(s|ic)?|under the skin|deep (sore |painful )?(bumps?|lumps?|pimples?|spots?)|nodul|painful (bumps?|lumps?|pimples?)|blind pimples?/],
  ['concerns', 'itchyBumps', /itchy (little |small |tiny )?bumps?|bumps? (that |which )?(are |is |really |very )*itch|fungal acne|malassezia/],
  ['concerns', 'redness', /redness|rosacea|flush(es|ed|ing)?|always red|red cheeks|red face|blush/],
  ['concerns', 'mouthRash', /(bumps?|rash|dermatitis) (all )?(around|near|by) (my |the )?(mouth|lips|nostrils)|perioral/],
  ['concerns', 'itchyRash', /eczema|dermatitis(?! (around|near))|itchy (dry )?(patch|rash|skin)|dry itchy|cracked/],
  ['concerns', 'greasyFlakes', /greasy flak|seb(orrh?o?eic)? ?derm|flak\w* (around|near|on|by) (my |the )?(nose|eyebrows?|brows?|hairline)|dandruff/],
  ['concerns', 'dry', /flak(y|ing|es)|\bdry(ness)?\b|tight|peeling|rough|dehydrated/],
  ['concerns', 'marks', /dark (spots?|marks?)|acne (marks?|scars?)|hyperpigment|\bpih\b|\bpie\b|discolou?r|marks? (left|from)|spots? (left|from)|uneven (skin )?tone/],
  ['concerns', 'patches', /melasma|brown patch|dark patch|gr[ae]y patch|pregnancy mask/],
  ['concerns', 'texture', /wrinkl|fine lines?|ag(e)?ing\b|texture|crow'?s feet|loose skin/],
  ['concerns', 'dull', /\bdull|tired[- ]looking|no glow|glow/],
  ['concerns', 'oily', /large pores?|big pores?|open pores?|shiny|shine|greasy(?! flak)|excess oil/],
  ['clues', 'stings', /sting|burns?\b|burning|reacts? to everything|everything irritates/],
  ['clues', 'afterNew', /after (using |trying |i (used|tried|started) )?(a |this )?new|since (i )?(started|tried|using|switch)/],
  ['clues', 'triggers', /spicy|alcohol makes|hot (drinks|showers|weather)|heat makes/],
  ['clues', 'cycle', /period|hormon|that time of the month|menstrua/],
  ['clues', 'steroid', /hydrocortisone|steroid|cortisone|betamethasone|clobetasol/],
  ['clues', 'hairProducts', /hair (oil|gel|product|grease|wax)|pomade|coconut oil/],
  ['clues', 'sweat', /sweat|helmet|\bhat\b|\bgym\b/],
  ['flags', 'swelling', /(swollen|swelling) (lips?|tongue|eyes?|throat)|(lips?|tongue|eyes?|throat|face) (is|are) (swollen|swelling)|can'?t breathe|trouble breathing/],
  ['flags', 'infection', /fever|spreading fast|hot to (the )?touch/],
  ['flags', 'mole', /\bmole\b|won'?t heal|not healing|keeps bleeding/],
  ['flags', 'scarring', /pitted|ice ?pick|dents?\b|raised scars?|keloid/],
  ['allergies', 'fragrance', /allerg\w* to (fragrance|perfume|scent)|fragrance allerg/],
  ['allergies', 'salicylate', /allerg\w* to (aspirin|salicyl)|aspirin allerg/],
];

const TYPES = [
  ['combo', /combination|combo|oily t[- ]?zone|t[- ]?zone/],
  ['oily', /\boily\b/],
  ['dry', /\bdry (skin|face|type)|skin (is|gets|feels) (\w+ )?dry|dry (and|but) sensitive/],
  ['normal', /normal skin|skin (is|type is) normal/],
];

// "no", "not", "don't have" shortly before a word means the person does NOT have it.
const NEGATED = /(?:\b(is|are|was)(n'?t| not) (\w+ ){0,2}$)|(\bno\b|\bnot\b|\bnever\b|\bwithout\b|n'?t (have|get|really have|really get|any)|\bused to\b)[^.,;!?]{0,18}$/;

function findIn(text, regex) {
  const re = new RegExp(regex.source, 'g');
  for (const m of text.matchAll(re)) {
    // "won't heal" and "can't breathe" are problems, not negations of one
    if (!NEGATED.test(text.slice(0, m.index))) return true;
  }
  return false;
}

export function parseText(raw) {
  const text = String(raw || '').toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ');
  const out = { concerns: [], clues: [], flags: [], allergies: [], skinType: null, sensitive: false, pregnant: false, rx: 'none' };
  for (const [group, key, regex] of RULES) if (findIn(text, regex) && !out[group].includes(key)) out[group].push(key);
  for (const [key, regex] of TYPES) if (!out.skinType && findIn(text, regex)) out.skinType = key;
  // "dry skin" with nothing else about type: treat it as a dry type too
  if (!out.skinType && out.concerns.includes('dry')) out.skinType = 'dry';
  out.sensitive = findIn(text, /sensitive|reactive|irritates? easily/);
  out.pregnant = findIn(text, /pregnant|breast ?feeding|nursing|trying (to conceive|for a baby)|expecting a baby/);
  if (findIn(text, /accutane|isotretinoin|roaccutane/)) out.rx = 'isotretinoin';
  else if (findIn(text, /tretinoin|retin-a|tazarotene/)) out.rx = 'retinoid';
  // A more exact match replaces a vaguer one
  if (out.concerns.includes('itchyBumps')) out.concerns = out.concerns.filter(c => c !== 'itchyRash');
  if (out.concerns.includes('greasyFlakes')) out.concerns = out.concerns.filter(c => c !== 'dry' && c !== 'oily');
  return out;
}
