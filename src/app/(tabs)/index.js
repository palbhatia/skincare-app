// The home screen: a welcome if there is no routine yet, otherwise the routine.
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import Screen from '../../components/Screen';
import Shelf from '../../components/Shelf';
import { Button, Card, H1, H2, Notice, P, Row, Source } from '../../components/ui';
import { useStore } from '../../lib/store';
import { font, radius, space, useColors } from '../../lib/theme';

const WELCOME = ['gentleCleanser', 'vitaminC', 'lightMoisturizer', 'sunscreen'].map((key, i) => ({ key, n: i + 1, name: key }));

export default function Home() {
  const { ready, routine } = useStore();
  if (!ready) return null;
  return routine ? <Routine /> : <Welcome />;
}

function Welcome() {
  return (
    <Screen top>
      <Shelf steps={WELCOME} />
      <H1>Find the right products, in the right order</H1>
      <P muted>Tell the app about your skin. You get a morning and night routine, the reason for each step, and what to avoid.</P>
      <View style={{ gap: space.md, marginTop: space.xl }}>
        <Button title="Answer a few questions" onPress={() => router.push('/quiz?mode=guided')} />
        <Button title="Just describe my skin" kind="secondary" onPress={() => router.push('/quiz?mode=describe')} />
      </View>
      <P muted small style={{ marginTop: space.xl }}>This app gives general skincare information. It cannot diagnose anything and does not replace a doctor.</P>
    </Screen>
  );
}

function Routine() {
  const c = useColors();
  const { routine: r, doneToday, toggleDone, week, profile, clearFlags } = useStore();
  const [night, setNight] = useState(new Date().getHours() >= 15);
  const steps = night ? r.pm : r.am;
  const id = s => `${night ? 'pm' : 'am'}-${s.key}`;
  const done = steps.filter(s => doneToday.includes(id(s))).map(s => s.key);
  const top = r.ideas[0];
  const urgent = r.seeDoctor.filter(d => d.level !== 'soon');
  const soon = r.seeDoctor.filter(d => d.level === 'soon');

  // Something serious was ticked: show only that, not a shopping list
  const alerts = urgent.map(d => (
        <Notice key={d.text} tone="bad" title={d.level === 'emergency' ? 'Get emergency help now' : 'See a doctor today'}>
          {d.level === 'emergency' ? `${d.text}: this can be a serious allergic reaction. Call your local emergency number.` : `${d.text}: this needs a doctor today, not skincare.`}
        </Notice>
  ));
  if (urgent.length) return (
    <Screen top>
      {alerts}
      <P muted style={{ marginBottom: space.lg }}>Your answers are saved. Your routine will be here when you are ready.</P>
      <Button title="I've been seen, or I ticked it by mistake" kind="secondary" onPress={clearFlags} />
    </Screen>
  );

  return (
    <Screen top>
      <H1>{top ? top.name : 'Your skin sounds healthy'}</H1>
      <P muted>{top ? `This is a rough idea, not a diagnosis. ${top.summary}` : 'You did not mention any problems, so this is a simple routine to keep it that way.'}</P>

      <View accessibilityRole="tablist" style={[s.toggle, { backgroundColor: c.soft }]}>
        {[['Morning', false, 'sunny'], ['Night', true, 'moon']].map(([label, val, icon]) => (
          <Pressable key={label} accessibilityRole="tab" accessibilityState={{ selected: night === val }} aria-selected={night === val} onPress={() => setNight(val)}
            style={[s.tab, night === val && { backgroundColor: val ? c.pm : c.am }]}>
            <Ionicons name={icon} size={18} color={night === val ? (val ? c.pmText : c.amText) : c.muted} />
            <Text style={[s.tabText, { color: night === val ? (val ? c.pmText : c.amText) : c.muted }]}>{label}</Text>
          </Pressable>
        ))}
      </View>
      <Shelf steps={steps} night={night} done={done} onPress={st => router.push(`/step/${st.key}?when=${night ? 'pm' : 'am'}`)} />

      {steps.map(st => {
        const waiting = st.startWeek && week < st.startWeek;
        const ticked = done.includes(st.key);
        return (
          <View key={st.key} style={[s.step, { borderBottomColor: c.border }]}>
            <Text style={[s.n, { color: c.primary }]}>{st.n}</Text>
            <Pressable accessibilityRole="button" onPress={() => router.push(`/step/${st.key}?when=${night ? 'pm' : 'am'}`)} style={{ flex: 1 }}>
              <Text style={[s.kind, { color: c.muted }]}>{st.name}</Text>
              {st.noProduct ? null : <Text style={[s.name, { color: c.text }]}>{st.product ? st.product.name : 'Choose by the label'}</Text>}
              <Text style={[s.why, { color: c.text }]}>{st.info.why}</Text>
              {st.freq ? <Text style={[s.freq, { color: c.muted }]}>{st.freq}</Text> : null}
              {st.replaces ? <Text style={[s.freq, { color: c.muted }]}>{st.replaces}</Text> : null}
              {waiting ? <Text style={[s.badge, { color: c.careful, backgroundColor: c.carefulSoft }]}>Start in week {st.startWeek}</Text> : null}
              <Text style={[s.link, { color: c.primary }]}>{st.noProduct ? 'How to do it' : "Details and swaps"}</Text>
            </Pressable>
            <Pressable accessibilityRole="checkbox" accessibilityLabel={`Done: ${st.name}`} accessibilityState={{ checked: ticked }} aria-checked={ticked} onPress={() => toggleDone(id(st))} hitSlop={10} style={s.tick}>
              <Ionicons name={ticked ? 'checkmark-circle' : 'ellipse-outline'} size={30} color={ticked ? c.good : c.faint} />
            </Pressable>
          </View>
        );
      })}

      <H2>How to start</H2>
      <P muted small style={{ marginBottom: space.md }}>You are in week {week}. Take a photo of your skin today so you can compare later. Adding one thing at a time shows you what helps and what does not.</P>
      {r.plan.map(x => (
        <View key={x.weeks} style={{ flexDirection: 'row', marginBottom: space.md }}>
          <Text style={{ width: 116, fontFamily: font.headMid, fontSize: 16, lineHeight: 23, color: c.primary }}>{x.weeks}</Text>
          <P style={{ flex: 1 }}>{x.text}</P>
        </View>
      ))}

      {r.together.length ? <H2>How they work together</H2> : null}
      {r.together.map(t => (
        <Notice key={t.text} tone={t.ok} title={t.names.join(' + ')}>
          <View><P style={{ fontSize: 15, lineHeight: 21 }}>{t.text}</P><Source id={t.source} /></View>
        </Notice>
      ))}

      {r.notes.length ? <H2>Good to know</H2> : null}
      {r.notes.map(n => <Notice key={n.title} tone="plain" title={n.title}><View><P style={{ fontSize: 15, lineHeight: 21 }}>{n.text}</P><Source id={n.source} /></View></Notice>)}

      {r.ideas.length ? <H2>What might be going on</H2> : null}
      {r.ideas.slice(0, 3).map(i => (
        <Card key={i.id}>
          <Text style={{ fontFamily: font.headMid, fontSize: 18, lineHeight: 23, color: c.text }}>{i.name}</Text>
          <Text style={{ color: c.primary, fontSize: 14, marginBottom: 6, marginTop: 2 }}>{i.fit} with your answers</Text>
          {i !== top ? <P small>{i.summary}</P> : null}
          <P small muted style={{ marginTop: 6 }}>Because {i.because.join(', and ')}.</P>
          <Source id={i.source} />
        </Card>
      ))}
      {profile.photo?.signs?.length ? (
        <Card>
          <Text style={{ fontFamily: font.headMid, fontSize: 18, color: c.text, marginBottom: 6 }}>Seen in your photo</Text>
          {profile.photo.signs.map((x, i) => <P small key={i}>{x.where.charAt(0).toUpperCase() + x.where.slice(1)}: {x.seen}</P>)}
        </Card>
      ) : null}

      {soon.length ? <H2>When to see a doctor</H2> : null}
      {soon.map(d => <Notice key={d.text} tone="careful" icon="medkit">{d.text}</Notice>)}

      <View style={{ marginTop: space.lg }}>
        <Row icon="ban-outline" title="What may be making it worse" sub="Ingredients, products and habits to avoid" onPress={() => router.push('/worse')} />
        <Row icon="refresh-outline" title="Redo the questions" sub="If your skin or country has changed" onPress={() => router.push('/quiz?mode=guided')} />
        <Row icon="book-outline" title="Sources and limits" onPress={() => router.push('/sources')} />
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  toggle: { flexDirection: 'row', borderRadius: radius.pill, padding: 4, marginTop: space.xl, marginBottom: space.md },
  tab: { flex: 1, minHeight: 44, borderRadius: radius.pill, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center' },
  tabText: { fontFamily: font.headMid, fontSize: 17 },
  step: { flexDirection: 'row', paddingVertical: space.lg, borderBottomWidth: 1 },
  n: { fontFamily: font.head, fontSize: 30, lineHeight: 34, width: 36 },
  kind: { fontSize: 14, lineHeight: 19 }, name: { fontFamily: font.headMid, fontSize: 18, lineHeight: 23, marginTop: 1 },
  why: { fontSize: 15, lineHeight: 21, marginTop: 4 }, freq: { fontSize: 14, lineHeight: 19, marginTop: 4 },
  badge: { alignSelf: 'flex-start', fontSize: 13, fontWeight: '600', paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.sm, overflow: 'hidden', marginTop: 8 },
  link: { fontSize: 15, fontWeight: '600', marginTop: 8 }, tick: { paddingLeft: space.md, justifyContent: 'center' },
});
