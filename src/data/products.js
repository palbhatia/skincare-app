// The product list. This is the file to edit when you want to add or remove products.
//
// Each step type has a short list of products, best pick first.
// `sold` says which countries we found a shop listing for (web search, 29 Dec 2026), with the page we found.
// The app only suggests a product in a country that is listed here.
// `scent`: false = brand says fragrance-free, true = contains fragrance, null = check the label.

export const CHECKED = '29 Dec 2026';

export const COUNTRIES = [
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'OTHER', name: 'Somewhere else', flag: '🌍' },
];

const CERAVE_UK = 'https://www.superdrug.com/cerave/b/403790';
const CERAVE_CA = 'https://well.ca/brand/cerave.html';

// `label`: how to pick a match in any shop, anywhere, by reading the packaging.
export const STEPS = {
  waterRinse: { name: 'Plain lukewarm water', kind: 'cleanse', noProduct: true, label: '', products: [] },
  gentleCleanser: {
    name: 'Gentle cleanser', kind: 'cleanse',
    label: 'A cream, lotion or milk cleanser that says "fragrance-free" and "for dry or sensitive skin". Glycerin or ceramides on the list are a good sign. Skip soap bars and anything that foams a lot.',
    products: [
      { id: 'cerave-hydrating', name: 'CeraVe Hydrating Cleanser', scent: false, sold: { CA: CERAVE_CA, US: 'https://www.cerave.com/skincare/cleansers/hydrating-facial-cleanser', GB: CERAVE_UK, AU: 'https://www.chemistwarehouse.com.au/buy/91324/cerave-hydrating-cleanser-236ml' } },
      { id: 'vanicream-cleanser', name: 'Vanicream Gentle Facial Cleanser', scent: false, sold: { CA: 'https://well.ca/products/vanicream-gentle-facial-cleanser_346523.html', US: 'https://www.ulta.com/p/gentle-facial-cleanser-pimprod2042401' } },
      { id: 'cetaphil-gentle', name: 'Cetaphil Gentle Skin Cleanser', scent: null, sold: { CA: 'https://well.ca/products/cetaphil-gentle-skin-cleanser_6357.html', GB: 'https://boots.com/cetaphil-gentle-skin-cleanser-236ml-10314958', AU: 'https://www.chemistwarehouse.com.au/buy/131182/cetaphil-gentle-skin-cleanser-236ml' } },
    ],
  },
  foamingCleanser: {
    name: 'Light foaming cleanser', kind: 'cleanse',
    label: 'A gel or light foaming face wash for "normal to oily skin", fragrance-free, with niacinamide or glycerin. Skip ones with alcohol, menthol or scrub beads.',
    products: [
      { id: 'cerave-foaming', name: 'CeraVe Foaming Cleanser', scent: false, sold: { CA: CERAVE_CA, US: 'https://www.cerave.com/skincare/cleansers/foaming-facial-cleanser', GB: CERAVE_UK, AU: 'https://www.chemistwarehouse.com.au/buy/91321/cerave-foaming-cleanser-236ml' } },
      { id: 'cetaphil-foaming', name: 'Cetaphil Gentle Foaming Cleanser', scent: null, sold: { CA: 'https://well.ca/products/163609.html', AU: 'https://www.chemistwarehouse.com.au/buy/98966/cetaphil-face-gentle-foaming-cleanser-236ml' } },
      { id: 'vanicream-cleanser', name: 'Vanicream Gentle Facial Cleanser', scent: false, sold: { US: 'https://www.ulta.com/p/gentle-facial-cleanser-pimprod2042401' } },
      { id: 'cetaphil-gentle', name: 'Cetaphil Gentle Skin Cleanser', scent: null, sold: { GB: 'https://boots.com/cetaphil-gentle-skin-cleanser-236ml-10314958' } },
    ],
  },
  benzoyl: {
    name: 'Benzoyl peroxide', kind: 'treat', active: 'benzoyl',
    label: '"Benzoyl peroxide" 2.5% to 5%. A wash you rinse off is the gentlest way to start. Stronger is not needed to begin with: it mostly adds irritation.',
    products: [
      { id: 'panoxyl-4', name: 'PanOxyl Acne Wash, 4% benzoyl peroxide', wash: true, scent: null, sold: { CA: 'https://well.ca/products/panoxyl-acne-wash-4-benzoyl_219363.html', US: 'https://www.ulta.com/p/acne-creamy-wash-with-4-benzoyl-peroxide-pimprod2041756' } },
      { id: 'persagel', name: 'Clean & Clear Persa-Gel 5, 5% benzoyl peroxide', scent: null, sold: { CA: 'https://www.shoppersdrugmart.ca/clean-and-clear-persa-gel-5/p/BB_062600521187' } },
      { id: 'acnecide-wash', name: 'Acnecide Face Wash, 5% benzoyl peroxide', wash: true, scent: null, sold: { GB: 'https://boots.com/acnecide-face-wash-5-percent-w-w-gel-50g-10289479' } },
      { id: 'acnecide-gel', name: 'Acnecide Gel, 5% benzoyl peroxide', scent: null, sold: { GB: 'https://boots.com/acnecide-gel-30g-10187571' } },
      { id: 'benzac-wash', name: 'Benzac AC Wash, 5% benzoyl peroxide', wash: true, scent: null, sold: { AU: 'https://www.chemistwarehouse.com.au/buy/1105/benzac-ac-wash-5-200ml' } },
      { id: 'benzac-gel', name: 'Benzac AC Gel, 2.5% benzoyl peroxide', scent: null, sold: { AU: 'https://www.chemistwarehouse.com.au/buy/102651/benzac-ac-gel-2-5-60g' } },
    ],
  },
  adapalene: {
    name: 'Adapalene 0.1% gel', kind: 'treat', active: 'retinoid',
    label: '"Adapalene 0.1%". In many countries this needs a prescription, so ask a pharmacist first.',
    products: [
      { id: 'differin-us', name: 'Differin Gel, adapalene 0.1%', scent: false, sold: { US: 'https://www.target.com/p/differin-acne-retinoid-treatment-gel-adapalene-0-1-45g-1-6oz/-/A-76545052' } },
      { id: 'adapalene-au', name: 'Adapalene 0.1% (ask the pharmacist)', scent: null, note: 'No prescription needed, but it is kept behind the pharmacy counter, so you have to ask for it.', sold: { AU: 'https://www.health.vic.gov.au/sites/default/files/2026-08/protocol-for-management-of-mild-acne.pdf' } },
    ],
  },
  salicylic: {
    name: 'Salicylic acid 2%', kind: 'treat', active: 'bha',
    label: '"Salicylic acid" (also called BHA) 0.5% to 2%, as a leave-on liquid, gel or serum. Avoid versions with a lot of alcohol.',
    products: [
      { id: 'pc-bha', name: "Paula's Choice Skin Perfecting 2% BHA Liquid Exfoliant", scent: false, sold: { CA: 'https://sephora.com/ca/en/product/paula-s-choice-skin-perfecting-2-bha-liquid-exfoliant-P469502', US: 'https://www.sephora.com/product/paula-s-choice-skin-perfecting-2-bha-liquid-exfoliant-P469502', GB: 'https://www.sephora.co.uk/p/paula-s-choice-skin-perfecting-2-bha-liquid-exfoliant', AU: 'https://www.paulaschoice.com.au/products/skin-perfecting-2-bha-liquid-exfoliant' } },
      { id: 'to-salicylic', name: 'The Ordinary Salicylic Acid 2% Solution', scent: false, sold: { CA: 'https://well.ca/products/the-ordinary-salicylic-acid-2_215638.html', US: 'https://www.ulta.com/p/salicylic-acid-2-acne-serum-pimprod2034186', GB: 'https://www.boots.com/the-ordinary-salicylic-acid-2solution-30ml-10317695', AU: 'https://www.adorebeauty.com.au/p/the-ordinary/the-ordinary-salicylic-acid-2-solution-30ml.html' } },
    ],
  },
  azelaic: {
    name: 'Azelaic acid 10%', kind: 'treat', active: 'azelaic',
    label: '"Azelaic acid" 10%. Stronger versions (15% to 20%) are medicines in many countries, so a pharmacist or doctor can help with those.',
    products: [
      { id: 'to-azelaic', name: 'The Ordinary Azelaic Acid Suspension 10%', scent: false, sold: { CA: 'https://well.ca/products/the-ordinary-azelaic-acid-suspension_129155.html', US: 'https://theordinary.com/en-us/azelaic-acid-suspension-10-100407.html', GB: 'https://boots.com/the-ordinary-azelaic-acid-suspension-10-100ml-10306605', AU: 'https://www.myer.com.au/p/the-ordinary-brand-azelaic-acid-suspension' } },
      { id: 'pc-azelaic', name: "Paula's Choice 10% Azelaic Acid Booster", scent: false, sold: { US: 'https://sephora.com/product/paula-s-choice-10-azelaic-acid-booster-P469507', GB: 'https://www.sephora.co.uk/p/paula-s-choice-azelaic-acid-booster', AU: 'https://www.paulaschoice.com.au/products/10-azelaic-acid-booster' } },
      { id: 'inkey-azelaic', name: 'The Inkey List 10% Azelaic Acid Serum', scent: null, note: 'Also called Redness Relief Solution.', sold: { CA: 'https://ca.theinkeylist.com/products/redness-relief-solution', US: 'https://www.sephora.com/product/the-inkey-list-supersolutions-10-azelaic-serum-P502741', GB: 'https://www.sephora.co.uk/p/the-inkey-list-supersolutions-10-azelaic-acid-serum' } },
    ],
  },
  niacinamide: {
    name: 'Niacinamide serum', kind: 'treat', active: 'niacinamide',
    label: '"Niacinamide" 4% to 10%. It is also called vitamin B3. Many moisturizers already contain it, and that counts.',
    products: [
      { id: 'to-niacinamide', name: 'The Ordinary Niacinamide 10% + Zinc 1%', scent: false, sold: { CA: 'https://well.ca/products/the-ordinary-niacinamide-10-zinc_123675.html', US: 'https://ulta.com/p/niacinamide-10-zinc-1-oil-control-serum-pimprod2007111', GB: 'https://www.sephora.co.uk/p/the-ordinary-niacinamide-10-zinc-1', AU: 'https://www.adorebeauty.com.au/p/the-ordinary/the-ordinary-niacinamide-10-zinc-1-30ml.html' } },
    ],
  },
  vitaminC: {
    name: 'Vitamin C serum', kind: 'treat', active: 'vitaminC',
    label: '"Ascorbic acid" 10% to 15% in a dark or airtight bottle. If it has turned brown, it has gone off.',
    products: [
      { id: 'cerave-c', name: 'CeraVe Skin Renewing Vitamin C Serum 10%', scent: false, sold: { CA: CERAVE_CA, GB: CERAVE_UK } },
      { id: 'lrp-c10', name: 'La Roche-Posay Pure Vitamin C10 Serum', scent: true, sold: { CA: 'https://well.ca/products/la-roche-posay-pure-vitamin-c10_179736.html', US: 'https://dermstore.com/la-roche-posay-pure-vitamin-c10-serum-30ml/12049143.html', GB: 'https://www.boots.com/la-roche-posay-pure-vitamin-c-10-serum-30ml-10263625', AU: 'https://cincottachemist.com.au/shop/152626-la-roche-posay-pure-vitamin-c10-anti-ageing-serum-30ml-3337875660570.html' } },
    ],
  },
  retinol: {
    name: 'Low-strength retinol', kind: 'treat', active: 'retinoid',
    label: '"Retinol" 0.1% to 0.3% for beginners. Higher numbers mostly mean more peeling at the start.',
    products: [
      { id: 'cerave-retinol', name: 'CeraVe Resurfacing Retinol Serum', scent: false, sold: { CA: CERAVE_CA, US: 'https://www.ulta.com/p/resurfacing-retinol-serum-pimprod2012179', GB: CERAVE_UK, AU: 'https://www.chemistwarehouse.com.au/buy/130601/cerave-blemish-control-resurfacing-retinol-serum-30ml' } },
      { id: 'to-retinol', name: 'The Ordinary Retinol 0.2% in Squalane', scent: false, sold: { CA: 'https://well.ca/products/the-ordinary-retinol-02-in_172770.html', GB: 'https://www.lookfantastic.com/p/the-ordinary-retinol-serum-0.2-in-squalane-30ml/11638501', AU: 'https://www.adorebeauty.com.au/the-ordinary/the-ordinary-retinol-0-2-in-squalane.html' } },
    ],
  },
  lactic: {
    name: 'Lactic acid 5%', kind: 'treat', active: 'aha',
    label: '"Lactic acid" 5%, the mildest common exfoliating acid. Avoid 10% or higher, and avoid peels, to begin with.',
    products: [
      { id: 'to-lactic', name: 'The Ordinary Lactic Acid 5% + HA', scent: false, sold: { CA: 'https://well.ca/products/the-ordinary-lactic-acid-5_123671.html', GB: 'https://www.sephora.co.uk/p/the-ordinary-lactic-acid-5-ha', AU: 'https://www.adorebeauty.com.au/p/the-ordinary/the-ordinary-lactic-acid-5-ha-2.html' } },
    ],
  },
  ketoconazole: {
    name: 'Ketoconazole shampoo, used as a short face wash', kind: 'treat', active: 'antifungal',
    label: 'An anti-dandruff shampoo with "ketoconazole" 1% or 2%, or "selenium sulfide" 1%. It is sold for scalps, so ask a pharmacist before using it on your face.',
    products: [
      { id: 'nizoral', name: 'Nizoral Anti-Dandruff Shampoo (ketoconazole)', wash: true, scent: true, sold: { CA: 'https://well.ca/products/nizoral-anti-dandruff-shampoo_2011.html', US: 'https://stopandshop.com/groceries/health-beauty/hair-care/shampoo/nizoral-anti-dandruff-clean-fresh-scent-shampoo-7-oz-btl.html', GB: 'https://boots.com/nizoral-dandruff-shampoo-100-ml-10032960', AU: 'https://www.chemistwarehouse.com.au/buy/166980/nizoral-2-anti-dandruff-treatment-200ml' } },
      { id: 'boots-keto', name: 'Boots Anti-Dandruff Ketoconazole 2% Shampoo', wash: true, scent: null, sold: { GB: 'https://boots.com/boots-anti-dandruff-ketoconazole-2-percent-w-w-shampoo-10311191' } },
    ],
  },
  lightMoisturizer: {
    name: 'Light moisturizer', kind: 'moisturize',
    label: 'A lotion or gel-cream that says "oil-free" or "non-comedogenic" and "fragrance-free". Look for glycerin, hyaluronic acid, ceramides or niacinamide.',
    products: [
      { id: 'cerave-pm', name: 'CeraVe PM Facial Moisturizing Lotion', scent: false, note: 'Sold as "Facial Moisturizing Night Lotion" in some shops. It is fine in the morning too, under sunscreen.', sold: { CA: CERAVE_CA, US: 'https://target.com/p/cerave-pm-moisturizing-lotion-night-cream-for-all-skin-types-2-fl-oz/-/A-76545854', GB: CERAVE_UK, AU: 'https://www.chemistwarehouse.com.au/buy/91319/cerave-facial-moisturising-lotion-pm-52ml' } },
      { id: 'vanicream-daily', name: 'Vanicream Daily Facial Moisturizer', scent: false, sold: { CA: 'https://well.ca/products/vanicream-daily-facial-moisturizer_346524.html' } },
      { id: 'lrp-matte', name: 'La Roche-Posay Toleriane Double Repair Matte', scent: false, sold: { US: 'https://www.target.com/p/la-roche-posay-toleriane-double-repair-matte-face-moisturizer-daily-gel-face-moisturizer-with-ceramide-and-niacinamide-for-oily-skin-2-5-fl-oz/-/A-83614227' } },
      { id: 'cerave-oil-control', name: 'CeraVe Oil Control Moisturising Gel-Cream', scent: false, sold: { GB: CERAVE_UK } },
      { id: 'cerave-daily-lotion', name: 'CeraVe Daily Moisturising Lotion', scent: false, sold: { AU: 'https://www.chemistwarehouse.com.au/buy/91316/cerave-daily-moisturising-lotion-236ml' } },
    ],
  },
  richMoisturizer: {
    name: 'Rich moisturizer', kind: 'moisturize',
    label: 'A thick cream (tub, not pump lotion) that says "fragrance-free". Look for ceramides, glycerin, petrolatum, dimethicone or shea butter.',
    products: [
      { id: 'cerave-cream', name: 'CeraVe Moisturizing Cream', scent: false, sold: { CA: CERAVE_CA, US: 'https://www.cerave.com/skincare/moisturizers/moisturizing-cream', GB: CERAVE_UK, AU: 'https://www.chemistwarehouse.com.au/buy/91328/cerave-moisturising-cream-340g' } },
      { id: 'vanicream-cream', name: 'Vanicream Moisturizing Cream', scent: false, sold: { CA: 'https://well.ca/products/vanicream-moisturizing-cream_346525.html' } },
      { id: 'cicaplast', name: 'La Roche-Posay Cicaplast Baume B5', scent: false, sold: { CA: 'https://well.ca/products/la-roche-posay-cicaplast-baume-b5_281446.html', US: 'https://www.target.com/p/la-roche-posay-cicaplast-baume-b5-multi-purpose-cream-1-35oz/-/A-50009971', GB: 'https://boots.com/la-roche-posay-cicaplast-balm-40ml-10189518', AU: 'https://www.chemistwarehouse.com.au/buy/122041/la-roche-posay-cicaplast-baume-b5-40ml' } },
      { id: 'cetaphil-cream', name: 'Cetaphil Moisturising Cream', scent: null, sold: { AU: 'https://www.chemistwarehouse.com.au/buy/39924/cetaphil-moisturising-cream-550g' } },
    ],
  },
  sunscreen: {
    name: 'Light sunscreen, SPF 30 or higher', kind: 'protect',
    label: '"Broad spectrum" (or a UVA logo), SPF 30 or higher, "non-comedogenic". A fluid or gel texture feels lightest.',
    products: [
      { id: 'lrp-fluid-ca', name: 'La Roche-Posay Anthelios Ultra-Fluid Lotion SPF 50', scent: null, sold: { CA: 'https://well.ca/products/la-roche-posay-sun-protection-anthelios-ultra-fluid-lotion-spf-50_183284.html' } },
      { id: 'lrp-oil-control', name: 'La Roche-Posay Anthelios UVMune 400 Oil Control Fluid SPF50+', scent: null, sold: { GB: 'https://boots.com/la-roche-posay-anthelios-uvmune-400-oil-control-fluid-50ml-10324047' } },
      { id: 'cerave-drytouch', name: 'CeraVe Invisible Dry Touch Fluid Sunscreen SPF50', scent: false, sold: { GB: CERAVE_UK } },
      { id: 'lrp-invisible-au', name: 'La Roche-Posay Anthelios Invisible Fluid SPF 50+', scent: null, sold: { AU: 'https://www.chemistwarehouse.com.au/buy/101139/la-roche-posay-anthelios-invisible-fluid-spf-50-50ml' } },
      { id: 'cerave-mineral-us', name: 'CeraVe Invisible Mineral Sunscreen SPF 50 Face', scent: false, sold: { US: 'https://www.cerave.com/sunscreen/invisible-mineral-sunscreen' } },
      { id: 'lrp-dr-uv', name: 'La Roche-Posay Toleriane Double Repair Moisturizer SPF 30', scent: false, sold: { US: 'https://www.cvs.com/shop/la-roche-posay-toleriane-double-repair-face-moisturizer-uv-broad-spectrum-spf-30-prodid-609116' } },
      { id: 'lrp-mineral-ca', name: 'La Roche-Posay Anthelios Mineral Ultra-Fluid SPF 50', scent: null, sold: { CA: 'https://well.ca/products/la-roche-posay-anthelios-mineral_155609.html' } },
      { id: 'zinc-neutrogena', name: 'Neutrogena Sheer Zinc Face Fluid SPF50+', scent: null, sold: { AU: 'https://www.chemistwarehouse.com.au/buy/157671/neutrogena-sheer-zinc-face-fluid-spf50-50ml' } },
    ],
  },
  mineralSunscreen: {
    name: 'Mineral sunscreen, SPF 30 or higher', kind: 'protect',
    label: '"Zinc oxide" or "titanium dioxide" as the only active ingredients, SPF 30 or higher, "fragrance-free".',
    products: [
      { id: 'lrp-mineral-ca', name: 'La Roche-Posay Anthelios Mineral Ultra-Fluid SPF 50', scent: null, sold: { CA: 'https://well.ca/products/la-roche-posay-anthelios-mineral_155609.html' } },
      { id: 'lrp-mineral-one', name: 'La Roche-Posay Anthelios Mineral One SPF 50 (tinted)', scent: null, sold: { CA: 'https://www.laroche-posay.ca/en_CA/anthelios-mineral-one/3337875759236.html' } },
      { id: 'cerave-mineral-us', name: 'CeraVe Invisible Mineral Sunscreen SPF 50 Face', scent: false, sold: { US: 'https://www.cerave.com/sunscreen/invisible-mineral-sunscreen' } },
      { id: 'lrp-tinted-us', name: 'La Roche-Posay Anthelios Tinted Mineral Fluid SPF 50', scent: false, sold: { US: 'https://www.ulta.com/p/anthelios-mineral-tinted-ultra-light-face-sunscreen-fluid-spf-50-xlsImpprod4350455' } },
      { id: 'avene-mineral', name: 'Avène Mineral Fluid SPF50+', scent: null, sold: { GB: 'https://boots.com/avene-mineral-fluid-spf-40ml-10242624' } },
      { id: 'avene-mineral-tint', name: 'Avène Tinted Mineral Fluid SPF50+', scent: null, sold: { GB: 'https://boots.com/avene-tinted-mineral-fluid-SPF50-40m-10242625' } },
      { id: 'zinc-neutrogena', name: 'Neutrogena Sheer Zinc Face Fluid SPF50+', scent: null, sold: { AU: 'https://www.chemistwarehouse.com.au/buy/157671/neutrogena-sheer-zinc-face-fluid-spf50-50ml' } },
      { id: 'invisible-zinc', name: 'Invisible Zinc Sheer Defence Facial Moisturiser SPF 50+', scent: null, sold: { AU: 'https://www.chemistwarehouse.com.au/buy/89010/invisible-zinc-spf-50-sheer-defence-facial-moisturiser-50g' } },
    ],
  },
  tintedSunscreen: {
    name: 'Tinted sunscreen, SPF 30 or higher', kind: 'protect',
    label: 'A tinted sunscreen, SPF 30 or higher, with "iron oxides" in the inactive ingredients. The tint is what blocks visible light. Pick a shade close to your skin.',
    products: [
      { id: 'lrp-mineral-one', name: 'La Roche-Posay Anthelios Mineral One SPF 50 (tinted)', scent: null, sold: { CA: 'https://www.laroche-posay.ca/en_CA/anthelios-mineral-one/3337875759236.html' } },
      { id: 'lrp-tinted-us', name: 'La Roche-Posay Anthelios Tinted Mineral Fluid SPF 50', scent: false, sold: { US: 'https://www.ulta.com/p/anthelios-mineral-tinted-ultra-light-face-sunscreen-fluid-spf-50-xlsImpprod4350455' } },
      { id: 'elta-tinted', name: 'EltaMD UV Clear Tinted SPF 46', scent: false, sold: { US: 'https://bluemercury.com/collections/spf/products/eltamd-uv-clear-tinted-broad-spectrum-spf-46' } },
      { id: 'lrp-tinted-uk', name: 'La Roche-Posay Anthelios UVMune 400 Invisible Fluid Tinted SPF50+', scent: null, sold: { GB: 'https://boots.com/la-roche-posay-anthelios-uvmune-400-invisible-fluid-tinted-spf50-50ml-10306563' } },
      { id: 'avene-mineral-tint', name: 'Avène Tinted Mineral Fluid SPF50+', scent: null, sold: { GB: 'https://boots.com/avene-tinted-mineral-fluid-SPF50-40m-10242625' } },
      { id: 'lrp-tinted-au', name: 'La Roche-Posay Anthelios Tinted Fluid SPF 50+', scent: null, sold: { AU: 'https://www.chemistwarehouse.com.au/buy/101140/la-roche-posay-anthelios-tinted-fluid-spf-50-50ml' } },
      { id: 'invisible-zinc-tint', name: 'Invisible Zinc Sheer Defence Tinted Moisturiser SPF 50+', scent: null, sold: { AU: 'https://www.chemistwarehouse.com.au/buy/89011/invisible-zinc-spf-50-sheer-defence-tinted-moisturiser-light-50g' } },
    ],
  },
};

// Everything sold in one country for one step, best pick first. Fragranced ones drop out for sensitive skin.
export function productsFor(stepKey, country, { noScent = false } = {}) {
  const list = STEPS[stepKey].products.filter(p => p.sold[country]);
  if (!noScent) return list;
  const order = p => (p.scent === false ? 0 : 1);
  return list.filter(p => p.scent !== true).sort((a, b) => order(a) - order(b));
}
