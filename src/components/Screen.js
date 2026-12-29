// A scrolling page with the right gaps on phones, and a sensible width in a browser.
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { space, useColors } from '../lib/theme';

export default function Screen({ children, top, footer, scrollRef }) {
  const c = useColors(); const inset = useSafeAreaInsets();
  const width = { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 20 };
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <ScrollView ref={scrollRef} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets contentContainerStyle={{ paddingTop: (top ? inset.top : 0) + space.lg, paddingBottom: 40 }}>
        <View style={width}>{children}</View>
      </ScrollView>
      {footer ? <View style={{ borderTopWidth: 1, borderTopColor: c.border, backgroundColor: c.bg, paddingTop: space.md, paddingBottom: Math.max(inset.bottom, space.md) }}><View style={width}>{footer}</View></View> : null}
    </View>
  );
}
