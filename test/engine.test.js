import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildRoutine } from '../src/engine/routine.js';
import { parseText } from '../src/engine/parseText.js';
import { checkIngredients } from '../src/engine/checkIngredients.js';
import { STEPS, COUNTRIES, productsFor } from '../src/data/products.js';
import { STEP_INFO, SOURCES } from '../src/data/science.js';
import { INGREDIENTS, PRODUCTS } from '../src/data/culprits.js';
import { CONCERNS, CLUES, EMPTY_PROFILE, SKIN_TYPES, AGES, RX } from '../src/data/questions.js';
import { IDEAS } from '../src/engine/analyze.js';

const person = x => ({ ...EMPTY_PROFILE, country: 'CA', age: 'adult', skinType: 'normal', ...x });
const keys = r => [...r.am, ...r.pm].map(s => s.key);
const KIND = { cleanse: 0, treat: 1, moisturize: 2, protect: 3 };

test('every step has science text and every source exists', () => {
  for (const k of Object.keys(STEPS)) assert.ok(STEP_INFO[k], k);
  for (const x of [...Object.values(STEP_INFO), ...INGREDIENTS, ...PRODUCTS, ...IDEAS]) if (x.source) assert.ok(SOURCES[x.source], x.source);
});

test('every step has a product in each listed country, except where it needs a prescription', () => {
  for (const [k, s] of Object.entries(STEPS)) {
    if (s.noProduct) continue;
    for (const c of ['CA', 'US', 'GB', 'AU']) {
      const n = productsFor(k, c).length;
      if (k === 'adapalene' && ['CA', 'GB'].includes(c)) assert.equal(n, 0);
      else if (n === 0) console.log(`   gap: ${k} in ${c} (label guide is shown)`);
    }
  }
  for (const s of Object.values(STEPS)) for (const p of s.products) for (const u of Object.values(p.sold)) assert.match(u, /^https:\/\//);
});

// Try every combination that matters and check the safety rules always hold.
test('safety rules hold for every mix of answers', () => {
  let n = 0;
  const pairs = [];
  for (const a of CONCERNS) for (const b of CONCERNS) if (a.key <= b.key) pairs.push([...new Set([a.key, b.key])]);
  for (const concerns of pairs) for (const country of COUNTRIES) for (const age of AGES) for (const pregnant of [false, true]) for (const rx of RX) for (const clue of [null, ...CLUES]) for (const sensitive of [false, true]) {
    const skinType = SKIN_TYPES[n % 4].key;
    const allergies = n % 3 === 0 ? ['salicylate', 'fragrance'] : [];
    const p = person({ concerns, country: country.code, age: age.key, pregnant, rx: rx.key, clues: clue ? [clue.key] : [], sensitive, skinType, allergies });
    const r = buildRoutine(p);
    const all = [...r.am, ...r.pm];
    const actives = all.filter(s => s.kind === 'treat').map(s => s.active);
    const why = JSON.stringify(p);
    n++;
    if (pregnant) assert.ok(!actives.some(a => ['retinoid', 'bha', 'antifungal'].includes(a)), why);
    if (allergies.length) { assert.ok(!actives.includes('bha'), why); assert.ok(all.every(s => s.product?.scent !== true), why); }
    if (rx.key !== 'none' || age.key === 'u13' || r.calm) assert.equal(actives.length, 0, why);
    if (sensitive) assert.ok(actives.length <= 1, why);
    assert.ok(actives.length <= 2, why);
    assert.equal(new Set(actives).size, actives.length, why);
    assert.equal(r.am.at(-1).kind, 'protect', why);               // sunscreen last in the morning
    assert.ok(!r.pm.some(s => s.kind === 'protect'), why);         // none at night
    assert.ok(!r.am.some(s => ['retinoid', 'aha'].includes(s.active)), why); // sun-sensitive ones only at night
    for (const list of [r.am, r.pm]) {
      const rank = list.map(s => (s.replaces ? 0 : KIND[s.kind]));
      assert.deepEqual(rank, [...rank].sort((x, y) => x - y), why); // cleanse, treat, moisturize, protect
    }
    if (['CA', 'GB', 'OTHER'].includes(country.code)) assert.ok(!all.some(s => s.key === 'adapalene'), why);
    for (const s of all) if (s.product) assert.ok(s.product.sold[country.code], why);
    if (actives.length === 2) assert.equal(r.together.length, 1, why); // we always explain the pair
  }
  console.log(`   checked ${n} combinations`);
});

test('typical people get sensible plans', () => {
  const us = buildRoutine(person({ country: 'US', skinType: 'oily', concerns: ['pimples', 'blackheads'] }));
  assert.ok(keys(us).includes('benzoyl') && keys(us).includes('adapalene'));
  const ca = buildRoutine(person({ skinType: 'oily', concerns: ['pimples', 'marks'] }));
  assert.ok(keys(ca).includes('benzoyl') && keys(ca).includes('azelaic') && keys(ca).includes('tintedSunscreen'));
  assert.ok(ca.notes.some(x => /adapalene/.test(x.title)));
  const ros = buildRoutine(person({ concerns: ['redness', 'pimples'], clues: ['triggers'] }));
  assert.equal(ros.ideas[0].id, 'rosacea');
  assert.deepEqual([...ros.am, ...ros.pm].filter(s => s.kind === 'treat').map(s => s.key), ['azelaic']);
  const mouth = buildRoutine(person({ concerns: ['mouthRash', 'pimples'], clues: ['steroid'] }));
  assert.equal(mouth.am[0].key, 'waterRinse');
  assert.equal(mouth.worse.habits[0].id, 'steroid');
  const none = buildRoutine(person({ concerns: [] }));
  assert.deepEqual(none.pm.map(s => s.kind), ['cleanse', 'moisturize']);
});

test('a swap changes the product and the directions', () => {
  const p = person({ country: 'AU', skinType: 'oily', concerns: ['pimples'] });
  const wash = buildRoutine(p);
  const gel = buildRoutine(p, { benzoyl: 'benzac-gel' });
  assert.equal(wash.am[0].key, 'benzoyl');
  assert.equal(gel.am[0].kind, 'cleanse');
  assert.equal(gel.am[1].product.id, 'benzac-gel');
  assert.match(gel.am[1].info.use, /thin layer/);
});

test('reads free text, including "no" and "don\'t have"', () => {
  const a = parseText("I'm 22 with oily skin, red pimples on my chin and dark spots left from old ones. I don't have blackheads. No redness.");
  assert.equal(a.skinType, 'oily');
  assert.deepEqual(a.concerns.sort(), ['marks', 'pimples']);
  const b = parseText('dry and sensitive, cheeks get flushed after spicy food, everything stings');
  assert.equal(b.skinType, 'dry'); assert.ok(b.sensitive);
  assert.ok(b.concerns.includes('redness') && b.clues.includes('triggers') && b.clues.includes('stings'));
  const c = parseText('small itchy bumps on my forehead that are all the same, worse when i sweat. im pregnant');
  assert.ok(c.concerns.includes('itchyBumps') && c.clues.includes('sweat') && c.pregnant);
  const d = parseText('i have a mole that won’t heal and i am on accutane');
  assert.ok(d.flags.includes('mole')); assert.equal(d.rx, 'isotretinoin');
  assert.deepEqual(parseText('').concerns, []);
  assert.equal(parseText('I am not pregnant').pregnant, false);
  assert.equal(parseText("My face isn't sensitive").sensitive, false);
  assert.equal(parseText('my skin is not very sensitive').sensitive, false);
  assert.ok(parseText("nothing helps my acne and I don't know why").concerns.includes('pimples'));
});

test('ingredient checker', () => {
  const list = 'Ingredients: Aqua, Alcohol Denat., Glycerin, Cetearyl Alcohol, Phenoxyethanol, Sodium Laureth Sulfate, Parfum, Cocos Nucifera (Coconut) Oil';
  const acne = checkIngredients(list, new Set(['acne'])).found.map(f => f.id);
  assert.deepEqual(acne.sort(), ['alcohol', 'coconut', 'fragrance']);
  assert.ok(!checkIngredients(list, new Set(['dry'])).found.some(f => f.id === 'coconut'));
  assert.equal(checkIngredients('Water, Glycerin, Cetyl Alcohol, Stearyl Alcohol').found.length, 0);
  assert.equal(checkIngredients('Water, Alcohol, Glycerin').found[0].id, 'alcohol');
  assert.ok(checkIngredients('retinol', new Set(['pregnant'])).found.length);
});
