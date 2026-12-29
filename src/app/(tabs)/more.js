import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import Screen from '../../components/Screen';
import { Button, Choice, H1, H2, Notice, P, Row } from '../../components/ui';
import { COUNTRIES } from '../../data/products.js';
import { useStore } from '../../lib/store';
import { space } from '../../lib/theme';

export default function More() {
  const { profile, setCountry, reset } = useStore();
  const [sure, setSure] = useState(false);
  return (
    <Screen top>
      <H1>More</H1>
      {profile ? <>
        <H2>Where you shop</H2>
        <P muted small style={{ marginBottom: space.md }}>Products change to ones sold there.</P>
        {COUNTRIES.map(x => <Choice key={x.code} lead={x.flag} label={x.name} selected={profile.country === x.code} onPress={() => setCountry(x.code)} />)}
      </> : null}
      <View style={{ marginTop: space.lg }}>
        <Row icon="create-outline" title={profile ? 'Redo the questions' : 'Answer the questions'} onPress={() => router.push('/quiz?mode=guided')} />
        <Row icon="chatbubble-outline" title="Describe my skin instead" onPress={() => router.push('/quiz?mode=describe')} />
        <Row icon="book-outline" title="Sources and limits" onPress={() => router.push('/sources')} />
      </View>
      {profile ? <View style={{ marginTop: space.xl }}>
        {sure ? <>
          <Notice tone="bad" title="Delete everything?">Your answers, routine and ticks will be removed from this phone. This cannot be undone.</Notice>
          <Button title="Yes, delete" onPress={() => { reset(); setSure(false); }} />
          <Button title="Keep it" kind="ghost" onPress={() => setSure(false)} />
        </> : <Button title="Delete my answers" kind="ghost" onPress={() => setSure(true)} />}
      </View> : null}
    </Screen>
  );
}
