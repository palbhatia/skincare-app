// One step in detail: why, how it works, how to use it, and other products if you cannot get this one.
import { Linking, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import Screen from '../../components/Screen';
import Bottle from '../../components/Bottle';
import { Button, Choice, H1, H2, Notice, P, Source } from '../../components/ui';
import { useStore } from '../../lib/store';
import { CHECKED, COUNTRIES } from '../../data/products.js';
import { radius, space, useColors } from '../../lib/theme';

export default function Step() {
  const c = useColors();
  const { key, when } = useLocalSearchParams();
  const { routine, profile, swap } = useStore();
  const all = routine ? [...(when === 'pm' ? routine.pm : routine.am), ...routine.am, ...routine.pm] : [];
  const st = all.find(x => x.key === key);
  if (!st) return <Screen><P>This step is not in your routine any more.</P></Screen>;
  const country = COUNTRIES.find(x => x.code === profile.country);
  const place = { US: 'the United States', GB: 'the United Kingdom' }[country.code] || country.name;
  const p = st.product;

  return (
    <Screen>
      <Stack.Screen options={{ title: `Step ${st.n}` }} />
      <View style={[s.pic, { backgroundColor: when === 'pm' ? c.pm : c.am }]}><Bottle step={st.key} h={150} /></View>
      <H1>{p ? p.name : st.name}</H1>
      {p ? <P muted>{st.name}</P> : null}

      <H2>Why this step</H2>
      <P>{st.info.why} {st.info.how}</P>
      <Source id={st.info.source} />

      <H2>How to use it</H2>
      <P>{st.info.use}</P>
      {st.freq ? <P style={{ marginTop: space.sm }}>How often: {st.freq.charAt(0).toLowerCase() + st.freq.slice(1)}{/[.]$/.test(st.freq) ? '' : '.'}</P> : null}
      {st.info.weeks ? <P style={{ marginTop: space.sm }}>Give it {st.info.weeks} before you judge it.</P> : null}
      {st.startWeek ? <P style={{ marginTop: space.sm }}>Start it in week {st.startWeek}, once your skin is used to the basics.</P> : null}
      {st.kind === 'treat' ? <View style={{ marginTop: space.lg }}><Notice tone="careful" title="Stop if">It burns for more than a few minutes, your skin swells, or you get hives. Swelling of the lips or face, or trouble breathing, is an emergency.</Notice></View> : null}

      {st.noProduct ? null : <>
        <H2>{st.options.length > 1 ? "Can't get it? Pick another" : 'Where to find it'}</H2>
        {st.options.length ? <P muted small style={{ marginBottom: space.md }}>{st.options.length > 1 ? `These do the same job. We found shop listings for them in ${place} (searched ${CHECKED}), but stock changes. Your routine and directions update when you switch.` : `We found a shop listing for it in ${place} (searched ${CHECKED}), but stock changes. If you can't get it, use the label guide below.`}</P>
          : <Notice tone="plain">{profile.country === 'OTHER' ? 'The app does not have a checked product list for your country yet. Use the label guide below in any pharmacy.' : `The app has no checked product for this step in ${place} yet. Use the label guide below.`}</Notice>}
        {st.options.map(o => <Choice key={o.id} label={o.name} selected={o.id === p?.id} onPress={() => swap(st.key, o.id)}
          hint={[o.note, o.scent === false ? 'Fragrance-free' : o.scent ? 'Contains fragrance' : 'Check the label for fragrance'].filter(Boolean).join(' ')} />)}
        {p ? <Button kind="secondary" icon="open-outline" title={p.id === 'adapalene-au' ? 'Read the pharmacist guide' : 'See a shop listing'} onPress={() => Linking.openURL(p.sold[profile.country])} style={{ marginTop: space.sm }} /> : null}
        <H2>Match it by the label</H2>
        <P>{st.label}</P>
        <P muted small style={{ marginTop: space.sm }}>Any product that fits this works, in any country. The brand matters less than the ingredient.</P>
      </>}
    </Screen>
  );
}
const s = StyleSheet.create({ pic: { borderRadius: radius.lg, paddingTop: 24, paddingBottom: 24, alignItems: 'center', marginBottom: space.xl } });
