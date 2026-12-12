import { router } from 'expo-router';
import { ArrowRight, X } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { type PastDelivery, past, vehicles } from '../../data/mock';
import { c, f } from '../../lib/theme';
import { steps, useBooking } from '../../store/booking';
import { Card, H, Label, Muted, Price, RoundBtn, T, s } from '../../ui/kit';
import { VehicleArt } from '../../ui/map';
import { Line } from '../book/delivered';

export default function Activity() {
  const inset = useSafeAreaInsets();
  const b = useBooking();
  const [open, setOpen] = useState<PastDelivery | null>(null);
  const name = (id: string) => vehicles.find((v) => v.id === id)?.name ?? '';
  return (
    <View style={{ flex: 1, backgroundColor: c.bg, paddingTop: inset.top + 16 }}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>
        <H>Activity</H>
        {b.active && b.driver ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Open active delivery" onPress={() => router.push('/book/tracking')} style={[s.card, s.row, { gap: 12, backgroundColor: c.ink, borderColor: c.ink }]}>
            <View style={{ flex: 1 }}><Label style={{ color: 'rgba(255,255,255,0.6)' }}>Active now</Label><T style={{ color: '#fff', fontFamily: f.semi, fontSize: 17 }}>{steps[b.step]}</T></View>
            <ArrowRight size={20} color="#fff" />
          </Pressable>
        ) : null}
        <Label style={{ marginTop: 8 }}>Past deliveries</Label>
        {past.map((p, i) => (
          <Card key={p.id} index={i} style={{ padding: 0 }}>
            <Pressable accessibilityRole="button" accessibilityLabel={'Receipt for ' + p.from + ' to ' + p.to} onPress={() => setOpen(p)} style={({ pressed }) => [s.row, { gap: 14, padding: 16, opacity: pressed ? 0.7 : 1 }]}>
              <View style={{ width: 60, height: 46, borderRadius: 12, backgroundColor: c.bg, alignItems: 'center', justifyContent: 'center' }}><VehicleArt id={p.vehicle} size={42} /></View>
              <View style={{ flex: 1 }}><T style={{ fontFamily: f.semi, fontSize: 16 }}>{p.from} to {p.to}</T><Muted>{p.date} · {name(p.vehicle)}</Muted></View>
              <Price value={p.price} />
            </Pressable>
          </Card>
        ))}
      </ScrollView>
      {open && (
        <Animated.View entering={FadeIn.duration(180)} style={{ position: 'absolute', inset: 0, backgroundColor: c.bg, paddingTop: inset.top + 8, paddingHorizontal: 20, gap: 14 }}>
          <RoundBtn label="Close receipt" onPress={() => setOpen(null)}><X size={20} color={c.ink} /></RoundBtn>
          <H>Receipt</H>
          <Card>
            <Line k="Date" v={open.date} /><Line k="Route" v={open.from + ' to ' + open.to} /><Line k="Vehicle" v={name(open.vehicle)} /><Line k="Driver" v={open.driver} />
            <View style={[s.row, { justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: c.line, marginTop: 8, paddingTop: 14 }]}><T style={{ fontFamily: f.semi, fontSize: 16 }}>Total</T><Price value={open.price} style={{ fontSize: 22 }} /></View>
          </Card>
        </Animated.View>
      )}
    </View>
  );
}
