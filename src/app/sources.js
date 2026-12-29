import { View } from 'react-native';
import Screen from '../components/Screen';
import { H2, P, Source } from '../components/ui';
import { SOURCES } from '../data/science.js';
import { CHECKED } from '../data/products.js';

export default function Sources() {
  return (
    <Screen>
      <H2 style={{ marginTop: 0 }}>What this app can and cannot do</H2>
      <P>It compares your answers with common patterns and gives general skincare information. It cannot diagnose a skin condition, and several look alike. No dermatologist has reviewed this app. If you are worried, in pain, or not better after 12 weeks, see a doctor.</P>
      <H2>How products are chosen</H2>
      <P>Fixed rules pick the ingredient first, then a product with that ingredient. Nobody pays to be listed. Shop listings come from a web search on {CHECKED}, and not every page was opened. Brands change formulas and stock, so read the label before you buy.</P>
      <H2>Your data</H2>
      <P>Your answers stay on this phone. If you choose the photo check, that photo and any note you typed are sent to Claude, an AI made by Anthropic, which may keep them for up to 30 days. The app does not save the photo.</P>
      <H2>Where the science comes from</H2>
      {Object.keys(SOURCES).map(k => <View key={k} style={{ marginBottom: 10 }}><Source id={k} /></View>)}
    </Screen>
  );
}
