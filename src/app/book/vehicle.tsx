import { router } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { vehicles } from '../../data/mock';
import { formatMoney } from '../../lib/format';
import { distanceKm, fits, suggestedRange } from '../../lib/pricing';
import { c, f } from '../../lib/theme';
import { useBooking } from '../../store/booking';
import { Button, Muted, Screen, T, s } from '../../ui/kit';
import { VehicleArt } from '../../ui/map';

export default function VehicleScreen() {
  const b = useBooking();
  const km = b.pickup && b.dropoff ? distanceKm(b.pickup, b.dropoff) : 0;
  const pick = (id: (typeof vehicles)[number]['id'], fair: number) => b.set({ vehicle: id, offer: fair });
  return (
    <Screen title="Choose a vehicle" sub={km + ' km · ' + b.size.toLowerCase() + ' load' + (b.helpers ? ' · ' + b.helpers + (b.helpers === 1 ? ' helper' : ' helpers') : '')}
      footer={<Button title="Set your price" disabled={!b.vehicle} onPress={() => router.push('/book/offer')} />}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>
        {vehicles.map((v, i) => {
          const ok = fits(v, b.size); const r = suggestedRange(v, km, b.helpers); const on = b.vehicle === v.id;
          return (
            <Animated.View key={v.id} entering={FadeInDown.delay(i * 60).duration(320)}>
              <Pressable accessibilityRole="button" accessibilityLabel={v.name} accessibilityState={{ selected: on, disabled: !ok }} disabled={!ok} onPress={() => pick(v.id, r.fair)}
                style={({ pressed }) => [s.card, s.row, { gap: 14, opacity: !ok ? 0.45 : pressed ? 0.85 : 1 }, on && { borderColor: c.ink, borderWidth: 2, padding: 17 }]}>
                <View style={{ width: 76, height: 56, borderRadius: 14, backgroundColor: c.bg, alignItems: 'center', justifyContent: 'center' }}><VehicleArt id={v.id} /></View>
                <View style={{ flex: 1 }}>
                  <T style={{ fontFamily: f.semi, fontSize: 18 }}>{v.name}</T>
                  <Muted>{ok ? v.capacity : 'Too small for a ' + b.size.toLowerCase() + ' load'}</Muted>
                </View>
                {ok && <View style={{ alignItems: 'flex-end' }}>
                  <T style={{ fontFamily: f.semi, fontSize: 16, fontVariant: ['tabular-nums'] }}>{formatMoney(r.low)}</T>
                  <Muted style={{ fontVariant: ['tabular-nums'], fontSize: 13 }}>to {formatMoney(r.high)}</Muted>
                </View>}
              </Pressable>
            </Animated.View>
          );
        })}
        <Muted style={{ textAlign: 'center', marginTop: 4 }}>Prices are what drivers usually accept on this route.</Muted>
      </ScrollView>
    </Screen>
  );
}
