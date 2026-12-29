// Turns the answers into a rough idea of what is going on.
// This compares patterns. It is not a diagnosis, and the wording always says so.

const has = (p, list, key) => (p[list] || []).includes(key);

// Each idea collects points from the answers. `because` is what the person sees.
export const IDEAS = [
  {
    id: 'inflamed', name: 'Acne with inflamed pimples', source: 'acne',
    summary: 'Oil and dead skin plug a pore, bacteria grow in it, and the area gets red and sore.',
    clues: p => [[3, has(p, 'concerns', 'pimples'), 'you get red pimples or whiteheads'], [1, has(p, 'concerns', 'blackheads'), 'you also have clogged pores'], [1, ['oily', 'combo'].includes(p.skinType), 'your skin makes a lot of oil'], [1, has(p, 'clues', 'cycle'), 'it changes with your cycle'], [1, has(p, 'clues', 'hairProducts'), 'hair oils can clog pores']],
    needs: p => has(p, 'concerns', 'pimples'),
  },
  {
    id: 'clogged', name: 'Clogged pores', source: 'acne',
    summary: 'Blackheads and tiny bumps form when dead skin and oil get stuck in the pore. It is the early, calm form of acne.',
    clues: p => [[3, has(p, 'concerns', 'blackheads'), 'you see blackheads or tiny clogged bumps'], [1, ['oily', 'combo'].includes(p.skinType), 'your skin makes a lot of oil'], [1, has(p, 'clues', 'hairProducts'), 'hair oils can clog pores']],
    needs: p => has(p, 'concerns', 'blackheads'),
  },
  {
    id: 'deep', name: 'Deeper acne', source: 'acne', doctor: 'Deep, sore lumps can scar, and creams from a shop often cannot reach them. A doctor has treatments that do.',
    summary: 'Sore lumps deep under the skin, often on the jaw and chin. Hormones often play a part.',
    clues: p => [[4, has(p, 'concerns', 'deep'), 'you get deep, sore lumps'], [1, has(p, 'clues', 'cycle'), 'it gets worse around your period'], [1, has(p, 'flags', 'scarring'), 'it is leaving scars']],
    needs: p => has(p, 'concerns', 'deep'),
  },
  {
    id: 'fungal', name: 'Yeast bumps, often called fungal acne', source: 'fungal', doctor: 'It looks a lot like acne, so if it has not improved after 4 weeks, ask a doctor to check it.',
    summary: 'A yeast that lives on everyone overgrows in the hair follicles. The bumps are small, itchy and all look alike. Normal acne products do not help much.',
    clues: p => [[4, has(p, 'concerns', 'itchyBumps'), 'the bumps are itchy and all the same size'], [1, has(p, 'clues', 'sweat'), 'sweat makes it worse'], [1, !has(p, 'concerns', 'blackheads'), 'you did not mention blackheads, which point to normal acne']],
    needs: p => has(p, 'concerns', 'itchyBumps'),
  },
  {
    id: 'rosacea', name: 'Redness that looks like rosacea', source: 'rosacea', doctor: 'Rosacea is common and very treatable, but it needs a doctor to confirm it. On darker skin it can be easy to miss.',
    summary: 'Blood vessels in the face overreact, so skin flushes easily and stays red. Strong products usually make it worse.',
    clues: p => [[3, has(p, 'concerns', 'redness'), 'redness or flushing keeps coming back'], [2, has(p, 'clues', 'triggers'), 'heat, spicy food or alcohol sets it off'], [1, has(p, 'clues', 'stings'), 'products sting'], [1, p.sensitive, 'your skin is sensitive']],
    needs: p => has(p, 'concerns', 'redness') && !(has(p, 'clues', 'afterNew') && !has(p, 'clues', 'triggers')),
  },
  {
    id: 'perioral', name: 'Rash around the mouth, nose or eyes (perioral dermatitis)', source: 'perioral', doctor: 'A doctor can confirm this and give a treatment that clears it faster. If you use a steroid cream, ask how to stop safely.',
    summary: 'Clusters of tiny bumps on red skin, usually with a clear strip right next to the lips. Steroid creams and heavy face products are common causes.',
    clues: p => [[4, has(p, 'concerns', 'mouthRash'), 'the bumps are around your mouth, nose or eyes'], [2, has(p, 'clues', 'steroid'), 'you use a steroid cream, the most common link'], [1, has(p, 'clues', 'stings'), 'it stings or burns']],
    needs: p => has(p, 'concerns', 'mouthRash'),
  },
  {
    id: 'reaction', name: 'Irritated or allergic skin', source: 'dry', doctor: 'If it is not calmer after 2 weeks without the product, a doctor can do an allergy patch test.',
    summary: 'Something you put on your skin may be irritating it, or you may be allergic to an ingredient.',
    clues: p => [[3, has(p, 'clues', 'afterNew'), 'it started after a new product'], [2, has(p, 'clues', 'stings'), 'most products sting'], [1, has(p, 'concerns', 'itchyRash'), 'it is itchy or cracked'], [1, has(p, 'concerns', 'redness'), 'your skin is red'], [1, has(p, 'concerns', 'dry'), 'your skin is tight or flaky']],
    needs: p => has(p, 'clues', 'afterNew') || (has(p, 'clues', 'stings') && ['itchyRash', 'dry', 'redness'].some(c => has(p, 'concerns', c))),
  },
  {
    id: 'eczema', name: 'Eczema-type dry patches', source: 'dry', doctor: 'Eczema on the face often needs a prescription to settle, so it is worth getting checked.',
    summary: 'The skin barrier leaks water and lets irritants in, which causes dry, itchy patches that come and go.',
    clues: p => [[4, has(p, 'concerns', 'itchyRash'), 'you have dry, itchy or cracked patches'], [1, has(p, 'concerns', 'dry'), 'your skin is tight or flaky'], [1, p.skinType === 'dry', 'your skin is dry']],
    needs: p => has(p, 'concerns', 'itchyRash'),
  },
  {
    id: 'seb', name: 'Face dandruff (seborrheic dermatitis)', source: 'seb', doctor: 'If it keeps coming back or has not improved after 4 weeks, a doctor can prescribe a cream made for the face.',
    summary: 'Greasy, yellowish flakes on red skin, usually beside the nose, in the brows or along the hairline. The same skin yeast behind dandruff is involved.',
    clues: p => [[4, has(p, 'concerns', 'greasyFlakes'), 'you get greasy flakes near your nose, brows or hairline'], [1, has(p, 'concerns', 'redness'), 'the skin is red'], [1, p.skinType === 'oily', 'your skin is oily']],
    needs: p => has(p, 'concerns', 'greasyFlakes'),
  },
  {
    id: 'melasma', name: 'Pigment patches that look like melasma', source: 'spots', doctor: 'Patches like this are worth a check, both to confirm what they are and because prescription options work better.',
    summary: 'Larger brown or grey patches, usually on the cheeks, forehead or upper lip. Sun, visible light and hormones drive it.',
    clues: p => [[4, has(p, 'concerns', 'patches'), 'you have larger brown or grey patches'], [1, p.pregnant, 'pregnancy hormones can trigger it']],
    needs: p => has(p, 'concerns', 'patches'),
  },
  {
    id: 'marks', name: 'Marks left behind by old spots', source: 'spots',
    summary: 'After skin is inflamed it can leave extra pigment or redness. These are flat marks, not scars, and they do fade, usually over 6 to 12 months without help.',
    clues: p => [[3, has(p, 'concerns', 'marks'), 'you have marks where spots used to be'], [1, has(p, 'concerns', 'pimples') || has(p, 'concerns', 'deep'), 'you still get new spots, which keep making marks']],
    needs: p => has(p, 'concerns', 'marks'),
  },
  {
    id: 'dryBarrier', name: 'A dry, weakened skin barrier', source: 'dry',
    summary: 'The outer layer is losing water faster than it can hold it, so skin feels tight, rough or flaky.',
    clues: p => [[3, has(p, 'concerns', 'dry'), 'your skin feels tight, flaky or rough'], [1, p.skinType === 'dry', 'your skin type is dry'], [1, has(p, 'clues', 'stings'), 'products sting']],
    needs: p => has(p, 'concerns', 'dry'),
  },
  {
    id: 'aging', name: 'Sun and time showing in skin texture',
    summary: 'Collagen slowly drops and sun speeds that up, which shows as fine lines and uneven texture. This is normal.',
    clues: p => [[3, has(p, 'concerns', 'texture'), 'you see fine lines or uneven texture'], [1, p.age === 'adult', 'this starts in adulthood']],
    needs: p => has(p, 'concerns', 'texture'),
  },
  {
    id: 'dull', name: 'Dead skin build-up',
    summary: 'When old cells sit on the surface, light does not reflect evenly and skin looks tired.',
    clues: p => [[3, has(p, 'concerns', 'dull'), 'your skin looks dull or tired']],
    needs: p => has(p, 'concerns', 'dull'),
  },
  {
    id: 'oil', name: 'Naturally oily skin',
    summary: 'Your oil glands are busy. It is mostly genes and hormones, not dirt. Pore size cannot really change, but pores look smaller when they are clear.',
    clues: p => [[3, has(p, 'concerns', 'oily'), 'you notice shine or large pores'], [1, p.skinType === 'oily', 'your skin type is oily']],
    needs: p => has(p, 'concerns', 'oily'),
  },
];

// These need the skin to calm down first, so they decide the plan when they fit.
const CALM_FIRST = ['perioral', 'reaction', 'eczema'];

export function analyze(profile) {
  const p = { concerns: [], clues: [], flags: [], ...profile };
  const ideas = IDEAS.filter(i => i.needs(p)).map(i => {
    const hits = i.clues(p).filter(([, yes]) => yes);
    const score = hits.reduce((n, [pts]) => n + pts, 0);
    const { clues, needs, ...rest } = i;
    return { ...rest, score, because: hits.map(h => h[2]), fit: score >= 5 ? 'Fits well' : score >= 4 ? 'Fits' : 'Possible' };
  });
  ideas.sort((a, b) => (CALM_FIRST.includes(b.id) - CALM_FIRST.includes(a.id)) || b.score - a.score);
  return ideas;
}

export const isCalmFirst = ideas => ideas.some(i => CALM_FIRST.includes(i.id));
