// The plain-language science the app shows, and where each piece comes from.

export const SOURCES = {
  acne: { name: 'American Academy of Dermatology acne guidelines, 2024 (AAFP summary)', url: 'https://www.aafp.org/pubs/afp/issues/2025/1100/practice-guidelines-acne-management.html' },
  habits: { name: 'AAD: skin care habits that can worsen acne', url: 'https://www.aad.org/public/diseases/acne/skin-care/habits-stop' },
  order: { name: 'AAD: what order to apply products', url: 'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order' },
  spots: { name: 'AAD: how to fade dark spots', url: 'https://aad.org/public/everyday-care/skin-care-secrets/routine/fade-dark-spots' },
  rosacea: { name: 'AAD: rosacea skin care tips', url: 'https://aad.org/public/diseases/rosacea/triggers/tips' },
  dry: { name: 'AAD: tips to relieve dry skin', url: 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin' },
  fungal: { name: 'DermNet: Malassezia folliculitis', url: 'https://dermnetnz.org/topics/malassezia-folliculitis' },
  perioral: { name: 'DermNet: perioral dermatitis', url: 'https://dermnetnz.org/acne/perioral-dermatitis.html' },
  pregnancy: { name: 'MotherToBaby: topical acne treatments', url: 'https://mothertobaby.org/fact-sheets/topical-acne-treatments/' },
  pregnancyAad: { name: 'AAD: skin care while pregnant', url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/pregnancy-skin-care' },
  stability: { name: 'Study: benzoyl peroxide with tretinoin and adapalene', url: 'https://pubmed.ncbi.nlm.nih.gov/9990414/' },
  comedogenic: { name: 'Study: a re-evaluation of the comedogenicity concept', url: 'https://pubmed.ncbi.nlm.nih.gov/16488305/' },
  seb: { name: 'MSD Manual: seborrheic dermatitis', url: 'https://www.merckmanuals.com/professional/dermatologic-disorders/dermatitis/seborrheic-dermatitis' },
};

// What each step does. `why` is the short reason, `how` is how it works on skin, `use` is how to apply it.
export const STEP_INFO = {
  waterRinse: { why: 'This kind of rash usually settles when you stop putting products on it.', how: 'Creams, cleansers and steroid products can all keep it going. A few weeks of almost nothing gives your skin barrier time to recover.', use: 'Rinse with lukewarm water and pat dry. No cleanser until it clears.', source: 'perioral' },
  gentleCleanser: { why: 'Cleans without stripping the oils that hold your skin together.', how: 'Harsh foaming agents pull out natural oils and ceramides, which leaves skin tight and lets irritants in. A mild cleanser lifts off sunscreen and dirt and leaves most of that barrier alone.', use: 'Lukewarm water, fingertips only, about 30 seconds. Pat dry.' },
  foamingCleanser: { why: 'Takes off extra oil without drying you out.', how: 'Light foaming agents dissolve oil that can mix with dead skin and clog pores. Washing harder or more than twice a day backfires by irritating skin.', use: 'Lukewarm water, fingertips only, up to twice a day and after sweating.' },
  benzoyl: { why: 'Kills the bacteria involved in pimples and helps clear pores.', how: 'It releases oxygen inside the pore, which acne bacteria cannot survive. Unlike antibiotics, it is not known to make bacteria resistant. It also mildly loosens clogs.', use: 'Use it as your wash: massage on, leave for 1 to 2 minutes, rinse well. It bleaches towels and pillowcases, so use white ones.', weeks: '6 to 8 weeks', source: 'acne' },
  adapalene: { why: 'Stops clogged pores from forming, which is where most acne starts.', how: 'It is a retinoid. It helps skin cells inside the pore shed normally so they do not stick together and plug it. It also calms inflammation.', use: 'A pea-sized amount for your whole face, not just on spots. Dry skin first. Some dryness in the first weeks is normal.', weeks: '8 to 12 weeks', source: 'acne' },
  salicylic: { why: 'Gets into oily pores and loosens the plug.', how: 'It dissolves in oil, so it can work inside the pore, where it loosens dead skin. The evidence is thinner than for benzoyl peroxide or adapalene, but it is easy to find.', use: 'A thin layer on dry skin. Start 2 to 3 nights a week.', weeks: '6 to 8 weeks', source: 'acne' },
  azelaic: { why: 'Calms redness and bumps, and fades marks.', how: 'It lowers inflammation, slows the enzyme that makes extra pigment, and helps keep pores clear. The acne guideline notes it may suit sensitive or darker skin because it also reduces marks.', use: 'A thin layer. A bit of tingling early on is common. Stop if it burns.', weeks: '8 to 12 weeks', source: 'acne' },
  niacinamide: { why: 'Helps with oil and supports the skin barrier.', how: 'It is vitamin B3. It helps skin make more of its own ceramides, and some studies show less surface oil and less visible redness. It gets along with almost everything.', use: 'A few drops after cleansing, before moisturizer.', weeks: '4 to 8 weeks' },
  vitaminC: { why: 'Brightens and helps fade dark spots.', how: 'It slows the enzyme that makes pigment, and it mops up some of the damage UV light causes. That makes it a good partner for sunscreen, not a replacement.', use: 'A few drops in the morning on dry skin, before moisturizer.', weeks: '8 to 12 weeks', source: 'spots' },
  retinol: { why: 'Speeds up skin renewal, which softens lines and rough texture.', how: 'Skin turns retinol into retinoic acid, which tells cells to renew faster and make more collagen. It works slowly and can dry you out at first.', use: 'A pea-sized amount for your whole face, at night, on dry skin.', weeks: '3 to 6 months' },
  lactic: { why: 'Lifts off dull, dead skin cells.', how: 'It loosens the glue between dead cells on the surface and also holds water. It makes skin burn more easily in the sun, so sunscreen is a must.', use: 'A thin layer at night, 1 to 2 nights a week. Never on irritated skin.', weeks: '4 to 6 weeks' },
  ketoconazole: { why: 'Targets the yeast that may be behind this.', how: 'A yeast called Malassezia lives on everyone and feeds on skin oil. When it overgrows, it can cause itchy bumps or greasy flaking. Normal acne products do not treat yeast.', use: 'Lather on the area, leave for 3 to 5 minutes, rinse well, keep out of your eyes. 2 to 3 times a week for up to 4 weeks. This is a scalp product, so check with a pharmacist first.', weeks: '2 to 4 weeks', source: 'fungal' },
  lightMoisturizer: { why: 'Keeps your skin barrier calm so treatments sting less.', how: 'Glycerin and hyaluronic acid pull water in, and ceramides help keep it there. Oily skin needs this too, because acne treatments are drying.', use: 'A thin layer over your whole face.' },
  richMoisturizer: { why: 'Seals in water and repairs a dry, leaky barrier.', how: 'Ceramides fill the gaps between skin cells, and richer ingredients like petrolatum or dimethicone sit on top and slow water loss.', use: 'Apply while your skin is still slightly damp.' },
  sunscreen: { why: 'Protects your progress. Many treatments make skin burn more easily.', how: 'UV light causes most early lines, makes dark marks last longer, and irritates treated skin.', use: 'About two finger-lengths for face and neck, last step every morning. Reapply every 2 hours outside.', source: 'spots' },
  mineralSunscreen: { why: 'Sun protection that is less likely to sting.', how: 'Zinc oxide and titanium dioxide stay on the surface and tend to bother reactive skin less. Sun is also a very common trigger for redness.', use: 'About two finger-lengths for face and neck, last step every morning. Reapply every 2 hours outside.', source: 'rosacea' },
  tintedSunscreen: { why: 'Blocks visible light as well as UV, so dark marks can fade.', how: 'Ordinary sunscreen does not stop visible light, which can also trigger pigment. The iron oxides that give the tint do. Without this step, fading ingredients are fighting uphill.', use: 'About two finger-lengths for face and neck, last step every morning. Reapply every 2 hours outside.', source: 'spots' },
};

// How treatments get along. `pair` matches the `active` values in products.js.
export const PAIRS = [
  { pair: ['antifungal', 'benzoyl'], ok: 'careful', text: 'They treat different things, but both are drying washes. Benzoyl peroxide in the morning, ketoconazole on some nights. If you feel tight, skip the benzoyl peroxide the next morning.' },
  { pair: ['bha', 'vitaminC'], ok: 'careful', text: 'Both are acidic and can sting together. Vitamin C in the morning, salicylic acid at night.' },
  { pair: ['antifungal', 'vitaminC'], ok: 'good', text: 'They do separate jobs. Vitamin C in the morning, the ketoconazole wash on some nights. Skip vitamin C while the skin is flaky or sore.' },
  { pair: ['antifungal', 'niacinamide'], ok: 'good', text: 'They get along fine. Niacinamide in the morning supports the barrier while the wash treats the yeast.' },
  { pair: ['niacinamide', 'azelaic'], ok: 'good', text: 'They get along fine and both help with redness and marks. Niacinamide in the morning, azelaic acid at night.' },
  { pair: ['niacinamide', 'aha'], ok: 'good', text: 'They get along fine at different times. Niacinamide in the morning, lactic acid at night.' },
  { pair: ['retinoid', 'benzoyl'], ok: 'good', text: 'Strong team. Adapalene stops new clogs and benzoyl peroxide kills bacteria. Adapalene stays stable next to benzoyl peroxide, but both can dry you out, so one goes in the morning and one at night.', source: 'stability' },
  { pair: ['retinoid', 'bha'], ok: 'careful', text: 'Both can peel and sting. Use them on different nights, never layered.' },
  { pair: ['retinoid', 'aha'], ok: 'careful', text: 'Both speed up peeling. Use them on different nights, never layered.' },
  { pair: ['retinoid', 'vitaminC'], ok: 'good', text: 'Good split: vitamin C in the morning under sunscreen, retinoid at night. Keeping them apart mainly avoids stinging.' },
  { pair: ['retinoid', 'azelaic'], ok: 'good', text: 'They work in different ways and both help marks. Azelaic acid goes in the morning and the retinoid at night, so your skin gets one strong product at a time.' },
  { pair: ['benzoyl', 'vitaminC'], ok: 'careful', text: 'Benzoyl peroxide can break down vitamin C before it works. Use them at opposite ends of the day.' },
  { pair: ['benzoyl', 'bha'], ok: 'careful', text: 'Both dry the skin. One in the morning and one at night, and drop to every other day if you feel tight.' },
  { pair: ['benzoyl', 'azelaic'], ok: 'good', text: 'They attack acne in different ways, and azelaic acid also helps the marks left behind. One in the morning, one at night.', source: 'acne' },
  { pair: ['azelaic', 'vitaminC'], ok: 'good', text: 'Both slow extra pigment in different ways. Vitamin C goes in the morning, azelaic acid at night.', source: 'spots' },
  { pair: ['aha', 'vitaminC'], ok: 'careful', text: 'Both are acidic and can sting together. Vitamin C in the morning, lactic acid at night.' },
  { pair: ['niacinamide', 'retinoid'], ok: 'good', text: 'Niacinamide supports the barrier, which can make a retinoid easier to tolerate.' },
  { pair: ['niacinamide', 'bha'], ok: 'good', text: 'Gets along fine. Niacinamide in the morning, salicylic acid at night.' },
  { pair: ['niacinamide', 'benzoyl'], ok: 'good', text: 'Gets along fine. Niacinamide helps offset the dryness.' },
];

export const pairInfo = (a, b) => PAIRS.find(p => p.pair.includes(a) && p.pair.includes(b) && a !== b) || null;
