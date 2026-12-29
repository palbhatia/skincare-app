import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts, Gabarito_600SemiBold, Gabarito_700Bold } from '@expo-google-fonts/gabarito';
import { StoreProvider } from '../lib/store';
import { font, useColors } from '../lib/theme';

export default function Layout() {
  const c = useColors();
  const [loaded, error] = useFonts({ Gabarito_600SemiBold, Gabarito_700Bold });
  if (!loaded && !error) return null;
  return (
    <StoreProvider>
      <StatusBar style={c.scheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerTintColor: c.primary, headerTitleStyle: { color: c.text, fontFamily: font.headMid }, headerStyle: { backgroundColor: c.bg }, headerShadowVisible: false, headerBackButtonDisplayMode: 'minimal', contentStyle: { backgroundColor: c.bg } }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="quiz" options={{ title: 'Your skin' }} />
        <Stack.Screen name="step/[key]" options={{ title: '' }} />
        <Stack.Screen name="worse" options={{ title: 'What may be making it worse' }} />
        <Stack.Screen name="sources" options={{ title: 'Sources and limits' }} />
      </Stack>
    </StoreProvider>
  );
}
