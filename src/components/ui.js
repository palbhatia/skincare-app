// Reusable pieces used on every screen.
import { ActivityIndicator, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { font, radius, space, useColors, useStyles } from '../lib/theme';
import { SOURCES } from '../data/science.js';

export const H1 = ({ children, style }) => <Text accessibilityRole="header" style={[useStyles(mk).h1, style]}>{children}</Text>;
export const H2 = ({ children, style }) => <Text accessibilityRole="header" style={[useStyles(mk).h2, style]}>{children}</Text>;
export const P = ({ children, muted, small, style }) => {
  const s = useStyles(mk);
  return <Text style={[s.p, muted && s.muted, small && s.small, style]}>{children}</Text>;
};
export const Card = ({ children, style }) => <View style={[useStyles(mk).card, style]}>{children}</View>;

export function Button({ title, onPress, kind = 'primary', icon, disabled, loading, style }) {
  const c = useColors(); const s = useStyles(mk);
  const look = { primary: [c.primary, c.onPrimary], secondary: [c.soft, c.primary], ghost: ['transparent', c.primary] }[kind];
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled: !!(disabled || loading) }} onPress={onPress} disabled={disabled || loading}
      style={({ pressed }) => [s.button, { backgroundColor: look[0] }, (disabled || loading) && { opacity: 0.45 }, pressed && { opacity: 0.75 }, style]}>
      {loading ? <ActivityIndicator color={look[1]} /> : <>
        {icon ? <Ionicons name={icon} size={19} color={look[1]} style={{ marginRight: 8 }} /> : null}
        <Text style={[s.buttonText, { color: look[1] }]}>{title}</Text>
      </>}
    </Pressable>
  );
}

// A tappable answer. `multi` shows a square tick box, otherwise a round one.
export function Choice({ label, hint, selected, onPress, multi, lead }) {
  const c = useColors(); const s = useStyles(mk);
  const icon = multi ? (selected ? 'checkbox' : 'square-outline') : (selected ? 'radio-button-on' : 'radio-button-off');
  return (
    <Pressable accessibilityRole={multi ? 'checkbox' : 'radio'} accessibilityState={{ checked: !!selected }} aria-checked={!!selected} onPress={onPress}
      style={({ pressed }) => [s.choice, selected && { borderColor: c.primary, backgroundColor: c.soft }, pressed && { opacity: 0.75 }]}>
      {lead ? <Text style={{ fontSize: 22, marginRight: space.md }}>{lead}</Text> : null}
      <View style={{ flex: 1 }}>
        <Text style={s.choiceText}>{label}</Text>
        {hint ? <Text style={s.choiceHint}>{hint}</Text> : null}
      </View>
      <Ionicons name={icon} size={22} color={selected ? c.primary : c.faint} />
    </Pressable>
  );
}

export function Notice({ tone = 'careful', title, children, icon }) {
  const c = useColors(); const s = useStyles(mk);
  const [fg, bg] = { good: [c.good, c.goodSoft], careful: [c.careful, c.carefulSoft], bad: [c.bad, c.badSoft], plain: [c.primary, c.soft] }[tone];
  return (
    <View style={[s.notice, { backgroundColor: bg }]}>
      <Ionicons name={icon || { good: 'checkmark-circle', careful: 'alert-circle', bad: 'warning', plain: 'information-circle' }[tone]} size={22} color={fg} style={{ marginRight: space.md }} />
      <View style={{ flex: 1 }}>
        {title ? <Text style={[s.noticeTitle, { color: fg }]}>{title}</Text> : null}
        {typeof children === 'string' ? <Text style={[s.p, { fontSize: 15, lineHeight: 21 }]}>{children}</Text> : children}
      </View>
    </View>
  );
}

export function Source({ id }) {
  const c = useColors();
  if (!id) return null;
  return <Text accessibilityRole="link" onPress={() => Linking.openURL(SOURCES[id].url)} style={{ color: c.primary, fontSize: 13, lineHeight: 18, marginTop: 6, textDecorationLine: 'underline' }}>{SOURCES[id].name}</Text>;
}

export function Row({ title, sub, onPress, icon }) {
  const c = useColors(); const s = useStyles(mk);
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [s.row, pressed && { opacity: 0.7 }]}>
      {icon ? <Ionicons name={icon} size={22} color={c.primary} style={{ marginRight: space.md }} /> : null}
      <View style={{ flex: 1 }}><Text style={s.choiceText}>{title}</Text>{sub ? <Text style={s.choiceHint}>{sub}</Text> : null}</View>
      <Ionicons name="chevron-forward" size={20} color={c.faint} />
    </Pressable>
  );
}

const mk = c => StyleSheet.create({
  h1: { fontFamily: font.head, fontSize: 32, lineHeight: 36, color: c.text, marginBottom: space.sm },
  h2: { fontFamily: font.head, fontSize: 22, lineHeight: 27, color: c.text, marginTop: space.xl, marginBottom: space.md },
  p: { fontSize: 16, lineHeight: 23, color: c.text },
  muted: { color: c.muted }, small: { fontSize: 14, lineHeight: 20 },
  card: { backgroundColor: c.card, borderRadius: radius.lg, padding: space.lg, marginBottom: space.md },
  button: { minHeight: 52, borderRadius: radius.pill, paddingHorizontal: space.xl, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontFamily: font.headMid, fontSize: 17 },
  choice: { flexDirection: 'row', alignItems: 'center', minHeight: 54, borderRadius: radius.md, borderWidth: 1.5, borderColor: c.border, paddingHorizontal: space.lg, paddingVertical: 12, marginBottom: space.sm, backgroundColor: c.bg },
  choiceText: { fontSize: 16, lineHeight: 21, color: c.text, fontWeight: '500' },
  choiceHint: { fontSize: 14, lineHeight: 19, color: c.muted, marginTop: 2 },
  notice: { flexDirection: 'row', borderRadius: radius.md, padding: space.lg, marginBottom: space.md },
  noticeTitle: { fontFamily: font.headMid, fontSize: 17, lineHeight: 22, marginBottom: 2 },
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 56, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: c.border },
});
