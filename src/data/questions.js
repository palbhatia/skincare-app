// Every answer the person can give. The keys are used by the engine, so change labels freely but keep the keys.

export const SKIN_TYPES = [
  { key: 'oily', label: 'Oily', hint: 'Shiny all over by midday' },
  { key: 'combo', label: 'Combination', hint: 'Shiny forehead and nose, normal or dry cheeks' },
  { key: 'normal', label: 'Normal', hint: 'Comfortable, not very shiny or tight' },
  { key: 'dry', label: 'Dry', hint: 'Tight or flaky, especially after washing' },
];

export const CONCERNS = [
  { key: 'blackheads', label: 'Blackheads or tiny clogged bumps' },
  { key: 'pimples', label: 'Red pimples or whiteheads' },
  { key: 'deep', label: 'Deep, sore lumps under the skin' },
  { key: 'itchyBumps', label: 'Itchy little bumps, all the same size' },
  { key: 'redness', label: 'Redness or flushing that keeps coming back' },
  { key: 'mouthRash', label: 'Small bumps around the mouth, nose or eyes' },
  { key: 'itchyRash', label: 'Dry, itchy or cracked patches' },
  { key: 'greasyFlakes', label: 'Greasy flakes near the nose, brows or hairline' },
  { key: 'dry', label: 'Tight, flaky or rough skin' },
  { key: 'marks', label: 'Dark or red marks left by old spots' },
  { key: 'patches', label: 'Larger brown or grey patches' },
  { key: 'texture', label: 'Fine lines or uneven texture' },
  { key: 'dull', label: 'Dull or tired-looking skin' },
  { key: 'oily', label: 'Too much shine or big pores' },
];

export const CLUES = [
  { key: 'stings', label: 'Most products sting or burn' },
  { key: 'afterNew', label: 'It started after a new product' },
  { key: 'triggers', label: 'It flares with heat, spicy food or alcohol' },
  { key: 'cycle', label: 'It gets worse around my period' },
  { key: 'steroid', label: 'I use a steroid or hydrocortisone cream on my face' },
  { key: 'hairProducts', label: 'I use oils or styling products in my hair' },
  { key: 'sweat', label: 'It gets worse with sweat, hats or helmets' },
];

export const FLAGS = [
  { key: 'swelling', label: 'Swollen lips, tongue or eyes, or trouble breathing', emergency: true },
  { key: 'infection', label: 'Hot, spreading or very painful skin, or a fever', urgent: true },
  { key: 'eye', label: 'A rash or sore on or very near the eye', urgent: true },
  { key: 'mole', label: 'A mole or spot that is new, changing, bleeding or not healing', doctor: true },
  { key: 'scarring', label: 'Spots that leave dents or raised scars', doctor: true },
];

export const AGES = [
  { key: 'u13', label: 'Under 13' },
  { key: 'teen', label: '13 to 17' },
  { key: 'adult', label: '18 or older' },
];

export const RX = [
  { key: 'none', label: 'No' },
  { key: 'retinoid', label: 'Yes, a retinoid cream (like tretinoin)' },
  { key: 'isotretinoin', label: 'Yes, isotretinoin pills (like Accutane)' },
  { key: 'other', label: 'Yes, something else for my skin' },
];

export const ALLERGIES = [
  { key: 'fragrance', label: 'Fragrance' },
  { key: 'salicylate', label: 'Aspirin or salicylic acid' },
];

export const labelOf = (list, key) => list.find(x => x.key === key)?.label || key;

export const EMPTY_PROFILE = {
  country: null, age: null, pregnant: false, rx: 'none', allergies: [],
  skinType: null, sensitive: false, concerns: [], clues: [], flags: [], text: '', photo: null,
};
