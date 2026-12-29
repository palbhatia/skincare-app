import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useColors } from '../../lib/theme';

const icon = name => ({ color, size }) => <Ionicons name={name} size={size} color={color} />;

export default function TabsLayout() {
  const c = useColors();
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: c.primary, tabBarInactiveTintColor: c.faint, sceneStyle: { backgroundColor: c.bg }, tabBarStyle: { backgroundColor: c.bg, borderTopColor: c.border } }}>
      <Tabs.Screen name="index" options={{ title: 'Routine', tabBarIcon: icon('water-outline') }} />
      <Tabs.Screen name="check" options={{ title: 'Check a product', tabBarIcon: icon('search-outline') }} />
      <Tabs.Screen name="more" options={{ title: 'More', tabBarIcon: icon('ellipsis-horizontal-circle-outline') }} />
    </Tabs>
  );
}
