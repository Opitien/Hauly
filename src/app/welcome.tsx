import { router } from 'expo-router';
import { View, useWindowDimensions } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { c, f } from '../lib/theme';
import { Button, H, Muted, T } from '../ui/kit';
import { TruckScene } from '../ui/scene';

export default function Welcome() {
  const inset = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  return (
    <View style={{ flex: 1, backgroundColor: c.ink }}>
      <TruckScene height={height * 0.56} />
      <View style={{ position: 'absolute', top: inset.top + 18, left: 20, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <View style={{ width: 12, height: 12, borderRadius: 3, backgroundColor: c.accent }} />
        <T style={{ color: '#fff', fontFamily: f.semi, fontSize: 20, letterSpacing: -0.4 }}>Hauly</T>
      </View>
      <Animated.View entering={FadeInDown.duration(380)} style={{ flex: 1, backgroundColor: c.bg, borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -28, padding: 24, paddingBottom: inset.bottom + 20, gap: 12 }}>
        <H style={{ fontSize: 36, lineHeight: 38 }}>Move anything{'\n'}across town.</H>
        <Muted style={{ fontSize: 16, lineHeight: 23 }}>Post a load, name your price, and pick from drivers nearby. Bikes, vans, pickups and trucks.</Muted>
        <View style={{ flex: 1 }} />
        <Button title="Create an account" onPress={() => router.push('/sign-up')} />
        <Button kind="ghost" title="I already have an account" onPress={() => router.push('/sign-in')} />
      </Animated.View>
    </View>
  );
}
