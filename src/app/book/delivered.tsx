import { router } from 'expo-router';
import { Check, Star } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { drivers, vehicles } from '../../data/mock';
import { formatMoney } from '../../lib/format';
import { c, f } from '../../lib/theme';
import { useBooking } from '../../store/booking';
import { Button, Card, Chip, H, Label, Muted, Price, Screen, T, s } from '../../ui/kit';

export function Line({ k, v }: { k: string; v: string }) {
  return <View style={[s.row, { justifyContent: 'space-between', paddingVertical: 7 }]}><Muted>{k}</Muted><T style={{ fontFamily: f.semi }}>{v}</T></View>;
}

export default function Delivered() {
  const b = useBooking();
  const driver = b.driver ?? drivers[0];
  const v = vehicles.find((x) => x.id === b.vehicle) ?? vehicles[1];
  const [stars, setStars] = useState(0);
  const [tip, setTip] = useState(0);
  const finish = () => { b.reset(); router.dismissTo('/'); };
  return (
    <Screen back={false} footer={<Button kind="green" title="Done" onPress={finish} />}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
        <View style={{ alignItems: 'flex-start', gap: 14, marginTop: 8 }}>
          <Animated.View entering={ZoomIn.duration(360)} style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: c.green, alignItems: 'center', justifyContent: 'center' }}><Check size={28} color="#fff" strokeWidth={3} /></Animated.View>
          <H style={{ color: c.green }}>Delivered.</H>
          <Muted style={{ marginTop: -8 }}>Your {b.category?.toLowerCase()} arrived at {b.dropoff?.name}, {b.dropoff?.area}.</Muted>
        </View>
        <Card index={1}>
          <Label style={{ marginBottom: 6 }}>Receipt</Label>
          <Line k="Route" v={b.pickup?.area + ' to ' + b.dropoff?.area} />
          <Line k="Vehicle" v={v.name} />
          <Line k="Helpers" v={String(b.helpers)} />
          <Line k="Driver" v={driver.name} />
          {tip > 0 && <Line k="Tip" v={formatMoney(tip)} />}
          <View style={[s.row, { justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: c.line, marginTop: 8, paddingTop: 14 }]}>
            <T style={{ fontFamily: f.semi, fontSize: 16 }}>Total</T><Price value={b.price + tip} style={{ fontSize: 22 }} />
          </View>
        </Card>
        <Card index={2} style={{ gap: 14 }}>
          <T style={{ fontFamily: f.semi, fontSize: 16 }}>How was {driver.name.split(' ')[0]}?</T>
          <View style={[s.row, { gap: 8 }]}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Pressable key={n} accessibilityRole="button" accessibilityLabel={n + ' stars'} onPress={() => setStars(n)} style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>
                <Star size={34} color={n <= stars ? c.accent : c.line} fill={n <= stars ? c.accent : 'transparent'} />
              </Pressable>
            ))}
          </View>
          <Label>Add a tip</Label>
          <View style={[s.row, { gap: 8 }]}>
            {[0, 500, 1000, 2000].map((n) => <Chip key={n} title={n === 0 ? 'No tip' : formatMoney(n)} on={tip === n} onPress={() => setTip(n)} />)}
          </View>
        </Card>
      </ScrollView>
    </Screen>
  );
}
