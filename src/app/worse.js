// Ingredients, products and habits that may be making this person's skin worse.
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import Screen from '../components/Screen';
import { Button, Card, H2, P, Source } from '../components/ui';
import { useStore } from '../lib/store';
import { font, space, useColors } from '../lib/theme';

export const RISK = { high: ['Avoid', 'bad'], medium: ['Be careful', 'careful'], low: ['Usually fine', 'good'] };

export function Tag({ risk }) {
  const c = useColors(); const [label, tone] = RISK[risk];
  return <Text style={{ alignSelf: 'flex-start', overflow: 'hidden', borderRadius: 8, paddingHorizontal: 9, paddingVertical: 3, fontSize: 13, fontWeight: '600', color: c[tone], backgroundColor: c[`${tone}Soft`] }}>{label}</Text>;
}

export default function Worse() {
  const c = useColors(); const { routine } = useStore();
  if (!routine) return <Screen><P>Make a routine first, and this list will match your skin.</P></Screen>;
  const { habits, ingredients } = routine.worse;
  const title = { fontFamily: font.headMid, fontSize: 18, lineHeight: 23, color: c.text };
  return (
    <Screen>
      <P>Check if you use any of these. Stopping the wrong product often helps more than adding a new one.</P>
      <H2>Products and habits</H2>
      {habits.slice(0, 8).map(h => (
        <Card key={h.id}>
          <Text style={title}>{h.name}</Text>
          <P small muted>{h.eg}</P>
          <P small style={{ marginTop: 6 }}>{h.why}</P>
          <P small style={{ marginTop: 6, color: c.good }}>Instead: {h.instead.charAt(0).toLowerCase() + h.instead.slice(1)}</P>
          <Source id={h.source} />
        </Card>
      ))}
      <H2>Ingredients to look for on labels</H2>
      {ingredients.map(i => (
        <View key={i.id} style={{ paddingVertical: space.md, borderBottomWidth: 1, borderBottomColor: c.border }}>
          <Text style={[title, { marginBottom: 6 }]}>{i.name}</Text>
          <Tag risk={i.risk} />
          <P small style={{ marginTop: 6 }}>{i.why}</P>
        </View>
      ))}
      <Button title="Check a product I own" onPress={() => router.navigate('/check')} style={{ marginTop: space.xl }} />
    </Screen>
  );
}
