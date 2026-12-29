// The questions. Two ways in:
//   guided:   country and age, skin type, concerns, photo, clues, safety
//   describe: country and age, your own words (and a photo), check what we understood, safety
import { useEffect, useRef, useState } from 'react';
import { Image, StyleSheet, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { getLocales } from 'expo-localization';
import Screen from '../components/Screen';
import { Button, Choice, H1, H2, Notice, P } from '../components/ui';
import { AGES, ALLERGIES, CLUES, CONCERNS, EMPTY_PROFILE, FLAGS, RX, SKIN_TYPES, labelOf } from '../data/questions.js';
import { COUNTRIES } from '../data/products.js';
import { parseText } from '../engine/parseText.js';
import { checkPhoto, getPhoto } from '../lib/photo';
import { useStore } from '../lib/store';
import { radius, space, useColors } from '../lib/theme';

const FLOW = {
  guided: ['about', 'type', 'concerns', 'photo', 'clues', 'safety'],
  describe: ['about', 'words', 'confirm', 'safety'],
};
const uniq = a => [...new Set(a)];

function guessCountry() {
  const region = getLocales()[0]?.regionCode;
  return COUNTRIES.some(c => c.code === region) ? region : null;
}

export default function Quiz() {
  const { mode = 'guided' } = useLocalSearchParams();
  const flow = FLOW[mode] || FLOW.guided;
  const store = useStore();
  const [i, setI] = useState(0);
  // Redoing the questions keeps the basics, and starts the skin answers fresh
  const [a, setA] = useState(() => ({ ...EMPTY_PROFILE, country: store.profile?.country || guessCountry(), age: store.profile?.age || null }));
  const [safe, setSafe] = useState(false);
  const scroll = useRef(null);
  useEffect(() => { scroll.current?.scrollTo?.({ y: 0, animated: false }); }, [i]);

  const step = flow[i];
  const set = x => setA(s => ({ ...s, ...x }));
  const toggle = (list, key) => setA(s => ({ ...s, [list]: s[list].includes(key) ? s[list].filter(k => k !== key) : [...s[list], key] }));

  const canGo = {
    about: a.country && a.age, type: a.skinType, concerns: true, photo: true, clues: true,
    words: a.text.trim().length > 2 || a.photo, confirm: a.skinType, safety: a.flags.length > 0 || safe,
  }[step];

  const next = () => {
    if (step === 'words') {
      const t = parseText(a.text), ph = a.photo;
      const seen = (ph?.signs || []).filter(x => x.confidence !== 'low').map(x => x.concern);
      set({
        concerns: uniq([...t.concerns, ...seen]), clues: t.clues, flags: t.flags, allergies: t.allergies, rx: t.rx, pregnant: t.pregnant, sensitive: t.sensitive,
        skinType: t.skinType || (ph && ph.skinType !== 'unclear' ? ph.skinType : null),
      });
    }
    if (i < flow.length - 1) return setI(i + 1);
    store.saveProfile({ ...a, photo: a.photo ? { signs: a.photo.signs, seeDoctor: a.photo.seeDoctor } : null });
    router.dismissTo('/');
  };

  const footer = (
    <View style={{ flexDirection: 'row', gap: space.md }}>
      {i > 0 ? <Button title="Back" kind="secondary" onPress={() => setI(i - 1)} /> : null}
      <Button title={i === flow.length - 1 ? 'Build my routine' : step === 'photo' && !a.photo ? 'Skip' : 'Next'} disabled={!canGo} onPress={next} style={{ flex: 1 }} />
    </View>
  );

  return (
    <Screen footer={footer} scrollRef={scroll}>
      <Progress n={i + 1} of={flow.length} />
      {step === 'about' && <>
        <H1>Where do you shop, and how old are you?</H1>
        <P muted style={s.lead}>Products and medicine rules differ by country, and some treatments are not for younger skin.</P>
        {COUNTRIES.map(x => <Choice key={x.code} lead={x.flag} label={x.name} selected={a.country === x.code} onPress={() => set({ country: x.code })} />)}
        <H2>Your age</H2>
        {AGES.map(x => <Choice key={x.key} label={x.label} selected={a.age === x.key} onPress={() => set({ age: x.key })} />)}
      </>}

      {step === 'type' && <>
        <H1>What is your skin like most days?</H1>
        <P muted style={s.lead}>Not sure? Wash your face, put nothing on it, and look again after an hour.</P>
        <TypeAndSensitive a={a} set={set} />
      </>}

      {step === 'concerns' && <>
        <H1>What bothers you?</H1>
        <P muted style={s.lead}>Pick everything that fits. If nothing does, tap Next for a simple routine.</P>
        <Many list={CONCERNS} name="concerns" a={a} toggle={toggle} />
      </>}

      {step === 'photo' && <>
        <H1>Add a photo, if you like</H1>
        <P muted style={s.lead}>It can point out signs you missed. Your routine works fine without it.</P>
        <Photo a={a} set={set} onSigns={ph => set({ photo: ph, concerns: uniq([...a.concerns, ...ph.signs.filter(x => x.confidence !== 'low').map(x => x.concern)]) })} />
        {a.photo?.signs?.some(x => x.confidence !== 'low') ? <><H2>Your concerns now</H2><P muted small style={{ marginBottom: space.md }}>Untick anything the photo got wrong.</P><Many list={CONCERNS.filter(c => a.concerns.includes(c.key) || a.photo.signs.some(x => x.concern === c.key))} name="concerns" a={a} toggle={toggle} /></> : null}
      </>}

      {step === 'words' && <>
        <H1>Describe your skin in your own words</H1>
        <P muted style={s.lead}>Say what it looks like, where it is, how it feels and what you have tried.</P>
        <Words value={a.text} onChange={text => set({ text })} />
        <H2>Photo (optional)</H2>
        <Photo a={a} set={set} onSigns={photo => set({ photo })} />
      </>}

      {step === 'confirm' && <>
        <H1>Did we get this right?</H1>
        <P muted style={s.lead}>We ticked what we understood. Fix anything that is wrong.</P>
        <TypeAndSensitive a={a} set={set} />
        <H2>What bothers you</H2>
        <Many list={CONCERNS} name="concerns" a={a} toggle={toggle} />
        <H2>Anything else that fits</H2>
        <Many list={CLUES} name="clues" a={a} toggle={toggle} />
      </>}

      {step === 'clues' && <>
        <H1>Do any of these fit?</H1>
        <P muted style={s.lead}>These help tell apart things that look the same.</P>
        <Many list={CLUES} name="clues" a={a} toggle={toggle} />
      </>}

      {step === 'safety' && <>
        <H1>A few safety checks</H1>
        <P muted style={s.lead}>These change what is safe for you to use.</P>
        <H2 style={{ marginTop: 0 }}>Do you have any of these right now?</H2>
        {FLAGS.map(x => <Choice key={x.key} multi label={x.label} selected={a.flags.includes(x.key)} onPress={() => { toggle('flags', x.key); setSafe(false); }} />)}
        <Choice multi label="None of these" selected={safe && !a.flags.length} onPress={() => { set({ flags: [] }); setSafe(!safe); }} />
        <H2>Does this apply to you?</H2>
        <Choice multi label="Pregnant, breastfeeding or trying for a baby" selected={a.pregnant} onPress={() => set({ pregnant: !a.pregnant })} />
        {ALLERGIES.map(x => <Choice key={x.key} multi label={`Allergic to ${x.label.charAt(0).toLowerCase() + x.label.slice(1)}`} selected={a.allergies.includes(x.key)} onPress={() => toggle('allergies', x.key)} />)}
        <H2>Do you use a prescription for your skin?</H2>
        {RX.map(x => <Choice key={x.key} label={x.label} selected={a.rx === x.key} onPress={() => set({ rx: x.key })} />)}
      </>}
    </Screen>
  );
}

function Progress({ n, of }) {
  const c = useColors();
  return (
    <View accessibilityLabel={`Question ${n} of ${of}`} style={{ flexDirection: 'row', gap: 6, marginBottom: space.xl }}>
      {Array.from({ length: of }, (_, k) => <View key={k} style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: k < n ? c.primary : c.border }} />)}
    </View>
  );
}

const Many = ({ list, name, a, toggle }) => list.map(x => <Choice key={x.key} multi label={x.label} selected={a[name].includes(x.key)} onPress={() => toggle(name, x.key)} />);

const TypeAndSensitive = ({ a, set }) => <>
  {SKIN_TYPES.map(x => <Choice key={x.key} label={x.label} hint={x.hint} selected={a.skinType === x.key} onPress={() => set({ skinType: x.key })} />)}
  <View style={{ height: space.md }} />
  <Choice multi label="My skin is sensitive" hint="It reacts easily to new products" selected={a.sensitive} onPress={() => set({ sensitive: !a.sensitive })} />
</>;

function Words({ value, onChange }) {
  const c = useColors();
  return <TextInput accessibilityLabel="Describe your skin" multiline value={value} onChangeText={onChange} maxLength={1500} placeholderTextColor={c.faint} keyboardAppearance={c.scheme}
    placeholder="My skin is oily and I get red pimples on my chin. They leave dark marks. Face wash makes it tight."
    style={{ minHeight: 150, borderWidth: 1.5, borderColor: c.border, borderRadius: radius.md, padding: space.lg, fontSize: 16, lineHeight: 23, color: c.text, textAlignVertical: 'top' }} />;
}

// Nothing is sent until the person taps "Agree and check".
function Photo({ a, set, onSigns }) {
  const [pic, setPic] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  if (a.age !== 'adult') return <Notice tone="plain" title="Photos are for adults only">The photo check sends your picture to an AI service, so it is only for people 18 and older. Your answers are enough to build a routine.</Notice>;

  const pick = async camera => {
    setError(null);
    try { const got = await getPhoto(camera); if (got) { setPic(got); set({ photo: null }); } } catch (e) { setError(e.message); }
  };
  const check = async () => {
    setBusy(true); setError(null);
    try {
      const r = await checkPhoto({ base64: pic.base64, text: a.text });
      if (r.usable) onSigns({ skinType: r.skinType, signs: r.signs, seeDoctor: r.seeDoctor });
      else setError(r.retakeTip || 'The photo was not clear enough. Try again in daylight.');
    } catch (e) { setError(e.message); }
    setBusy(false);
  };

  return (
    <View>
      {pic ? <Image source={{ uri: pic.uri }} accessibilityLabel="Your photo" style={s.photo} resizeMode="cover" /> : <P small muted style={{ marginBottom: space.md }}>For a clear photo: face a window, no makeup or filter, about an arm's length away.</P>}
      {error ? <Notice tone="careful">{error}</Notice> : null}
      {a.photo ? (
        a.photo.signs.length
          ? <Notice tone="good" title="What the photo seems to show"><View>{a.photo.signs.map((x, i) => <P small key={i} style={{ marginBottom: 4 }}>{labelOf(CONCERNS, x.concern)} ({x.where}){x.confidence === 'low' ? ', not sure' : ''}. {x.seen}</P>)}</View></Notice>
          : <Notice tone="good" title="Nothing stood out">The photo did not show clear signs. Your own answers count more.</Notice>
      ) : null}
      {pic && !a.photo ? <>
        <Notice tone="plain" title="Before you send it" icon="lock-closed">Your photo and any note you typed go to Claude, an AI made by Anthropic, to look for skin signs. Anthropic may keep them for up to 30 days. This app does not save the photo. A photo cannot diagnose anything.</Notice>
        <Button title="Agree and check my photo" onPress={check} loading={busy} />
        <Button title="Remove photo" kind="ghost" disabled={busy} onPress={() => { setPic(null); setError(null); }} />
      </> : (
        <View style={{ flexDirection: 'row', gap: space.md }}>
          <Button title={pic ? 'Retake' : 'Take photo'} icon="camera-outline" kind="secondary" onPress={() => pick(true)} style={{ flex: 1, paddingHorizontal: 12 }} />
          <Button title="Choose" icon="image-outline" kind="secondary" onPress={() => pick(false)} style={{ flex: 1, paddingHorizontal: 12 }} />
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({ lead: { marginBottom: space.xl }, photo: { width: '100%', height: 280, borderRadius: radius.lg, marginBottom: space.md } });
