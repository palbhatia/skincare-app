// The shelf at the top of the routine: every product, left to right, in the order you use it.
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Bottle from './Bottle';
import { font, radius, space, useColors } from '../lib/theme';

export default function Shelf({ steps, night, done = [], onPress }) {
  const c = useColors();
  const bg = night ? c.pm : c.am, fg = night ? c.pmText : c.amText;
  return (
    <View style={[s.wrap, { backgroundColor: bg }]}>
      <View style={s.bottles}>
        {steps.map(st => (
          <Pressable key={st.key} accessibilityRole={onPress ? 'button' : undefined} accessibilityLabel={`Step ${st.n}: ${st.name}`} disabled={!onPress} onPress={() => onPress?.(st)} style={s.slot}>
            <Bottle step={st.key} h={112} faded={done.includes(st.key)} />
          </Pressable>
        ))}
      </View>
      <View style={[s.board, { backgroundColor: fg, opacity: 0.9 }]} />
      <View style={s.nums}>
        {steps.map(st => <Text key={st.key} style={[s.num, { color: fg }]}>{st.n}</Text>)}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { borderRadius: radius.lg, paddingTop: space.xl, paddingBottom: space.md, paddingHorizontal: space.lg, marginBottom: space.lg },
  bottles: { flexDirection: 'row' }, slot: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', minWidth: 0 },
  board: { height: 5, borderRadius: 3 }, nums: { flexDirection: 'row', paddingTop: space.sm },
  num: { flex: 1, textAlign: 'center', fontFamily: font.head, fontSize: 20 },
});
