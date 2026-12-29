// Builds the routine: which steps, in what order, morning and night, and why.
import { STEPS, productsFor } from '../data/products.js';
import { STEP_INFO, pairInfo } from '../data/science.js';
import { INGREDIENTS, PRODUCTS } from '../data/culprits.js';
import { FLAGS } from '../data/questions.js';
import { analyze, isCalmFirst } from './analyze.js';

// Words the "what may be making it worse" lists use to describe this person.
export function tagsFor(p, ideas) {
  const id = new Set(ideas.map(i => i.id));
  const t = new Set(['all']);
  if (['inflamed', 'clogged', 'deep'].some(x => id.has(x))) t.add('acne');
  if (id.has('fungal') || id.has('seb')) t.add('fungal');
  if (id.has('perioral')) { t.add('mouthRash'); t.add('rash'); }
  if (id.has('eczema') || id.has('reaction')) t.add('rash');
  if (id.has('rosacea') || p.concerns.includes('redness')) t.add('redness');
  if (id.has('dryBarrier') || p.skinType === 'dry') t.add('dry');
  if (p.skinType === 'oily' || p.skinType === 'combo' || id.has('oil')) t.add('oily');
  if (id.has('marks') || id.has('melasma')) t.add('marks');
  if (id.has('aging') || id.has('dull')) t.add('texture');
  if (p.sensitive || p.clues.includes('stings') || p.allergies.includes('fragrance')) t.add('sensitive');
  if (p.pregnant) t.add('pregnant');
  if (p.allergies.includes('salicylate')) t.add('salicylateAllergy');
  if (p.rx === 'retinoid') t.add('retinoidUser');
  return t;
}

// Choose the treatment steps. At most two, one in the morning and one at night.
function chooseTreatments(p, ideas, notes) {
  const id = new Set(ideas.map(i => i.id));
  const sensitive = p.sensitive || p.clues.includes('stings');

  if (isCalmFirst(ideas)) {
    notes.push({ title: 'Calm first', text: 'Your skin looks irritated, so this plan has no strong ingredients yet. Adding them now would likely make it worse. Come back and redo the questions once it has been calm for 2 weeks.' });
    return [];
  }
  if (p.age === 'u13') {
    notes.push({ title: 'Just the basics under 13', text: 'Young skin does well with cleanser, moisturizer and sunscreen. For acne this early, a doctor should choose any treatment. Please go through this with a parent or guardian.' });
    return [];
  }
  if (p.rx !== 'none') {
    const what = { retinoid: 'You already use a prescription retinoid', isotretinoin: 'Isotretinoin makes skin very dry and fragile', other: 'You already have a prescription for your skin' }[p.rx];
    notes.push({ title: 'Your prescription is the treatment', text: `${what}, so this plan only adds gentle support around it. Ask whoever prescribed it before you add acids, retinol or benzoyl peroxide.` });
    return [];
  }

  const adapaleneHere = productsFor('adapalene', p.country).length > 0;
  const allowed = key => {
    const active = STEPS[key].active;
    if (p.pregnant && ['retinoid', 'bha', 'antifungal'].includes(active)) return false;
    if (p.allergies.includes('salicylate') && active === 'bha') return false;
    if (key === 'adapalene' && !adapaleneHere) return false;
    if (key === 'retinol' && p.age !== 'adult') return false;
    if ((id.has('rosacea')) && ['bha', 'aha', 'retinoid', 'benzoyl', 'vitaminC'].includes(active)) return false;
    if (sensitive && active === 'aha') return false;
    return true;
  };

  // [step, time of day], most useful first
  const wish = [];
  if (id.has('fungal') || id.has('seb')) wish.push(['ketoconazole', 'pm']);
  if (id.has('rosacea')) wish.push(['azelaic', 'pm']);
  if (id.has('deep') || id.has('inflamed')) {
    wish.push(['benzoyl', 'am'], ['adapalene', 'pm']);
    if (id.has('marks') || p.pregnant) wish.push(['azelaic', 'pm']);
    wish.push(['salicylic', 'pm'], ['azelaic', 'pm']);
  }
  if (id.has('clogged')) wish.push(['adapalene', 'pm'], ['salicylic', 'pm'], ['azelaic', 'pm']);
  if (id.has('marks') || id.has('melasma')) wish.push(['azelaic', 'pm'], ['vitaminC', 'am']);
  if (id.has('aging')) wish.push(['retinol', 'pm'], ['vitaminC', 'am']);
  if (id.has('dull')) wish.push(['vitaminC', 'am'], ['lactic', 'pm']);
  if (id.has('oil')) wish.push(['niacinamide', 'am']);

  const max = sensitive ? 1 : 2;
  const picked = [];
  for (const [key, when] of wish) {
    if (picked.length >= max) break;
    if (!allowed(key) || picked.some(x => x.key === key || x.when === when)) continue;
    // Yeast bumps: treat the yeast alone, otherwise you cannot tell what is working
    if (picked.some(x => x.key === 'ketoconazole') && (id.has('fungal'))) break;
    picked.push({ key, when });
  }

  const acne = id.has('deep') || id.has('inflamed') || id.has('clogged');
  if (acne && !adapaleneHere && !p.pregnant && !id.has('rosacea')) {
    notes.push({
      title: 'Worth asking about: adapalene',
      text: p.country === 'OTHER'
        ? 'Adapalene 0.1% is one of the best-studied acne treatments. Some countries sell it over the counter and others need a prescription, so ask a pharmacist.'
        : `Adapalene is one of the best-studied acne treatments, but in ${p.country === 'CA' ? 'Canada' : 'the UK'} it needs a prescription. A doctor or an online clinic can tell you if it suits you. Until then, this plan uses what you can buy yourself.`,
    });
  }
  if (sensitive && picked.length) notes.push({ title: 'One treatment only', text: 'Your skin reacts easily, so the plan has a single treatment. Test it on a small patch by your jaw for a few days first.' });
  if (p.pregnant) notes.push({ title: 'Pregnancy and breastfeeding', text: 'Retinoids are left out on purpose. Show this list to your doctor or midwife before you start, even the parts that are usually considered fine.', source: 'pregnancy' });
  return picked;
}

const FREQ = {
  benzoyl: 'Once a day', adapalene: '2 to 3 nights a week at first, then nightly if comfortable', salicylic: '2 to 3 nights a week at first',
  azelaic: 'Every other night at first, then nightly', niacinamide: 'Every morning', vitaminC: 'Every morning', retinol: '2 nights a week at first',
  lactic: '1 to 2 nights a week', ketoconazole: '2 to 3 nights a week, for up to 4 weeks',
};

export function buildRoutine(profile, swaps = {}) {
  const p = { ...profile, concerns: profile.concerns || [], clues: profile.clues || [], flags: profile.flags || [], allergies: profile.allergies || [], rx: profile.rx || 'none' };
  const ideas = analyze(p);
  const id = new Set(ideas.map(i => i.id));
  const tags = tagsFor(p, ideas);
  const notes = [];
  const noScent = ['sensitive', 'redness', 'rash'].some(t => tags.has(t));
  const treatments = chooseTreatments(p, ideas, notes);
  const treatAt = when => treatments.find(t => t.when === when);
  const perioral = id.has('perioral');
  const driedOut = p.skinType === 'dry' || id.has('dryBarrier') || id.has('eczema') || p.rx === 'isotretinoin' || (id.has('reaction') && p.skinType !== 'oily');

  const makeStep = (key, extra = {}) => {
    const options = productsFor(key, p.country, { noScent });
    const product = options.find(o => o.id === swaps[key]) || options[0] || null;
    return { key, ...STEPS[key], options, product, info: STEP_INFO[key], ...extra };
  };

  const cleanser = perioral ? 'waterRinse' : (driedOut || noScent) ? 'gentleCleanser' : ['oily', 'combo'].includes(p.skinType) ? 'foamingCleanser' : 'gentleCleanser';
  const moisturizer = driedOut && !perioral && !id.has('fungal') ? 'richMoisturizer' : 'lightMoisturizer';
  const sunscreen = perioral ? 'sunscreen' : (id.has('marks') || id.has('melasma')) ? 'tintedSunscreen' : noScent || p.pregnant ? 'mineralSunscreen' : 'sunscreen';

  const treatStep = t => {
    const order = treatments.indexOf(t);
    const step = makeStep(t.key, { freq: FREQ[t.key], startWeek: order === 0 ? 3 : 7 });
    // A leave-on product needs different directions from a wash
    if (t.key === 'benzoyl' && step.product && !step.product.wash) step.info = { ...step.info, use: 'A thin layer over the whole area where you break out, on dry skin. Every other day at first. It bleaches towels and pillowcases, so use white ones.' };
    if (['adapalene', 'retinol'].includes(t.key) && (driedOut || p.sensitive)) step.info = { ...step.info, use: `${step.info.use} If it stings, put moisturizer on first and the treatment on top.` };
    return step;
  };

  // Thin to thick: cleanse, treat, moisturize, protect
  const build = when => {
    const out = [];
    const t = treatAt(when);
    const step = t && treatStep(t);
    // With a benzoyl peroxide option we do not know in "somewhere else", assume a wash, as the label guide suggests
    const isWash = step && (step.product ? step.product.wash : ['benzoyl', 'ketoconazole'].includes(t.key));
    if (isWash && t.key === 'benzoyl') {
      out.push({ ...step, replaces: `This is your cleanser too. In weeks 1 and 2, use the ${when === 'am' ? 'night' : 'morning'} cleanser here instead.` });
    } else if (isWash) {
      out.push({ ...step, replaces: 'On these nights it takes the place of your cleanser.' });
      out.push(makeStep(cleanser, { freq: 'On the other nights' }));
    } else {
      const rinseOnly = when === 'am' && cleanser === 'gentleCleanser';
      out.push(makeStep(cleanser, rinseOnly ? { freq: 'Optional in the morning. A rinse with water is fine.' } : {}));
      if (step) out.push(step);
    }
    if (!(perioral && when === 'am')) out.push(makeStep(moisturizer, perioral ? { freq: 'Only if your skin feels dry' } : {}));
    if (when === 'am') out.push(makeStep(sunscreen));
    return out.map((s, i) => ({ ...s, n: i + 1 }));
  };
  const am = build('am');
  const pm = build('pm');

  // How the two treatments work together
  const together = [];
  if (treatments.length === 2) {
    const info = pairInfo(STEPS[treatments[0].key].active, STEPS[treatments[1].key].active);
    if (info) together.push({ ...info, names: treatments.map(t => STEPS[t.key].name) });
  }
  if (p.rx === 'retinoid') {
    together.push({ ok: 'careful', names: ['Tretinoin', 'Benzoyl peroxide'], text: 'If your prescription is tretinoin, do not layer benzoyl peroxide with it. Benzoyl peroxide breaks tretinoin down within hours.', source: 'stability' });
  }

  const first = treatments[0], second = treatments[1];
  const plan = [{ weeks: treatments.length ? 'Weeks 1 and 2' : 'Every day', text: perioral ? 'Water, sunscreen, and moisturizer only if you need it. Stop all other face products.' : 'Cleanser, moisturizer and sunscreen only. This gives your barrier a solid start.' }];
  if (first) plan.push({ weeks: first.key === 'ketoconazole' ? 'Weeks 3 to 6' : second ? 'Weeks 3 to 6' : 'From week 3', text: `Add ${STEPS[first.key].name.replace(/^[A-Z](?=[a-z])/, c => c.toLowerCase())}. ${FREQ[first.key]}.` });
  if (second) plan.push({ weeks: 'From week 7', text: `If your skin is comfortable, add ${STEPS[second.key].name.replace(/^[A-Z](?=[a-z])/, c => c.toLowerCase())}. ${FREQ[second.key]}.` });
  if (treatments.length) plan.push({ weeks: 'Week 12', text: 'Compare photos. If it is not clearly better, that is the time to see a doctor, not to add more products.' });

  // When to see someone
  const seeDoctor = [];
  for (const f of FLAGS) if (p.flags.includes(f.key)) seeDoctor.push({ level: f.emergency ? 'emergency' : f.urgent ? 'urgent' : 'soon', text: f.label });
  for (const i of ideas) if (i.doctor) seeDoctor.push({ level: 'soon', text: i.doctor });
  if (p.photo?.seeDoctor) seeDoctor.push({ level: 'soon', text: p.photo.seeDoctor });

  // What may be making it worse
  const rank = { high: 0, medium: 1, low: 2 };
  const ingredients = INGREDIENTS.map(x => ({ ...x, risk: riskFor(x, tags) })).filter(x => x.risk && !(x.risk === 'low'))
    .sort((a, b) => rank[a.risk] - rank[b.risk]);
  const habits = PRODUCTS.filter(x => x.for.some(t => tags.has(t)))
    .map(x => ({ ...x, hits: x.for.filter(t => tags.has(t)).length + (x.id === 'steroid' && p.clues.includes('steroid') ? 9 : 0) + (x.id === 'hair' && p.clues.includes('hairProducts') ? 9 : 0) }))
    .sort((a, b) => b.hits - a.hits);

  return { ideas, tags: [...tags], am, pm, plan, together, notes, seeDoctor, worse: { ingredients, habits }, calm: isCalmFirst(ideas) };
}

// Worst risk level this ingredient has for this person, or null if it does not matter for them.
export function riskFor(ing, tags) {
  const order = ['high', 'medium', 'low'];
  const levels = [...tags].map(t => ing.level[t]).filter(Boolean);
  return order.find(l => levels.includes(l)) || null;
}
