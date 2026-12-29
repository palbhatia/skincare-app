// Paste an ingredient list and see what may not suit your skin.
import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import Screen from '../../components/Screen';
import { Button, H1, H2, Notice, P, Source } from '../../components/ui';
import { Tag } from '../worse';
import { checkIngredients } from '../../engine/checkIngredients.js';
import { useStore } from '../../lib/store';
import { font, radius, space, useColors } from '../../lib/theme';

export default function Check() {
  const c = useColors(); const { routine } = useStore();
  const [text, setText] = useState(''); const [result, setResult] = useState(null);
  const run = () => setResult(checkIngredients(text, new Set(routine?.tags || ['all'])));
  return (
    <Screen top>
      <H1>Check a product you own</H1>
      <P muted>Copy the ingredient list from the brand's website and paste it here.{routine ? ' The answer is matched to your skin.' : ' Make a routine first to match the answer to your skin.'}</P>
      <TextInput accessibilityLabel="Ingredient list" multiline value={text} onChangeText={t => { setText(t); setResult(null); }} placeholder="Water, glycerin, niacinamide, parfum..." placeholderTextColor={c.faint} keyboardAppearance={c.scheme}
        style={{ minHeight: 140, marginVertical: space.lg, borderWidth: 1.5, borderColor: c.border, borderRadius: radius.md, padding: space.lg, fontSize: 16, lineHeight: 22, color: c.text, textAlignVertical: 'top' }} />
      <Button title="Check ingredients" onPress={run} disabled={text.trim().length < 3} />
      {result ? <View style={{ marginTop: space.lg }}>
        {result.found.length === 0
          ? <Notice tone="good" title="Nothing on the watch list">{`None of the ${result.count} ingredient${result.count === 1 ? '' : 's'} is on the app's list for your skin. That is a good sign, but anyone can react to anything, so test a small patch first.`}</Notice>
          : <>
            <H2>{result.found.length} to look at, out of {result.count}</H2>
            {result.found.map(f => (
              <View key={f.id} style={{ paddingVertical: space.md, borderBottomWidth: 1, borderBottomColor: c.border }}>
                <Text style={{ fontFamily: font.headMid, fontSize: 18, lineHeight: 23, color: c.text, marginBottom: 6 }}>{f.name}</Text>
                <Tag risk={f.risk} />
                <P small style={{ marginTop: 6 }}>{f.why}</P>
                <P small muted>Number {f.position} on the list. Ingredients near the top make up more of the product.</P>
                <Source id={f.source} />
              </View>
            ))}
          </>}
      </View> : null}
    </Screen>
  );
}
