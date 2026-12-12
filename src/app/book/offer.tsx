import { router } from 'expo-router';
import { Minus, Plus } from 'lucide-react-native';
import { View } from 'react-native';

import { vehicles } from '../../data/mock';
import { formatMoney } from '../../lib/format';
import { distanceKm, offerHint, suggestedRange } from '../../lib/pricing';
import { c, f } from '../../lib/theme';
import { useBooking } from '../../store/booking';
import { Button, Card, Label, Muted, RoundBtn, Screen, T, s } from '../../ui/kit';
import { VehicleArt } from '../../ui/map';

const hints = {
  low: { text: 'Low: fewer drivers will accept', color: c.accent, bg: c.accentSoft },
  fair: { text: 'Fair: most drivers accept this', color: c.green, bg: c.greenSoft },
  high: { text: "High: you'll get offers fast", color: c.ink, bg: c.soft },
};

export default function Offer() {
  const b = useBooking();
  const v = vehicles.find((x) => x.id === b.vehicle) ?? vehicles[1];
  const km = b.pickup && b.dropoff ? distanceKm(b.pickup, b.dropoff) : 0;
  const r = suggestedRange(v, km, b.helpers);
  const h = hints[offerHint(b.offer, r)];
  const floor = Math.max(500, Math.round((r.low * 0.6) / 500) * 500);
  return (
    <Screen title="Name your price" sub="Drivers can accept it or send a counter-offer."
      footer={<Button title="Find drivers" onPress={() => router.push('/book/offers')} />}>
      <View style={{ padding: 20, gap: 16 }}>
        <Card index={0} style={{ alignItems: 'center', gap: 18, paddingVertical: 28 }}>
          <Label>Your offer</Label>
          <View style={[s.row, { gap: 18 }]}>
            <RoundBtn label="Lower price" disabled={b.offer <= floor} onPress={() => b.set({ offer: b.offer - 500 })}><Minus size={20} color={c.ink} /></RoundBtn>
            <T style={{ fontFamily: f.semi, fontSize: 46, lineHeight: 52, letterSpacing: -1.6, fontVariant: ['tabular-nums'], minWidth: 190, textAlign: 'center' }}>{formatMoney(b.offer)}</T>
            <RoundBtn label="Raise price" onPress={() => b.set({ offer: b.offer + 500 })}><Plus size={20} color={c.ink} /></RoundBtn>
          </View>
          <View style={{ backgroundColor: h.bg, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 18 }}>
            <T style={{ color: h.color, fontFamily: f.semi, fontSize: 14 }}>{h.text}</T>
          </View>
          <Muted style={{ fontVariant: ['tabular-nums'] }}>Usual range {formatMoney(r.low)} to {formatMoney(r.high)}</Muted>
        </Card>
        <Card index={1} style={[s.row, { gap: 14 }]}>
          <View style={{ width: 64, height: 48, borderRadius: 12, backgroundColor: c.bg, alignItems: 'center', justifyContent: 'center' }}><VehicleArt id={v.id} size={46} /></View>
          <View style={{ flex: 1 }}>
            <T style={{ fontFamily: f.semi, fontSize: 16 }}>{v.name} · {b.category}</T>
            <Muted>{b.pickup?.area} to {b.dropoff?.area} · {km} km</Muted>
          </View>
        </Card>
      </View>
    </Screen>
  );
}
