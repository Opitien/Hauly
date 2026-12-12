import { router } from 'expo-router';
import { Star } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import Animated, { FadeInDown, FadeOut, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { type Driver, drivers, vehicles } from '../../data/mock';
import { formatMoney } from '../../lib/format';
import { distanceKm, driverResponse, suggestedRange } from '../../lib/pricing';
import { c, f } from '../../lib/theme';
import { useBooking } from '../../store/booking';
import { Avatar, Button, Card, H, Label, Muted, Screen, T, s } from '../../ui/kit';

type Offer = { driver: Driver; price: number; eta: number; left: number };
const LIFE = 20;

function Ring({ left }: { left: number }) {
  const r = 15; const len = 2 * Math.PI * r;
  return (
    <View style={{ width: 38, height: 38, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={38} height={38} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={19} cy={19} r={r} stroke={c.line} strokeWidth={3} fill="none" />
        <Circle cx={19} cy={19} r={r} stroke={left <= 5 ? c.accent : c.ink} strokeWidth={3} fill="none" strokeDasharray={len} strokeDashoffset={len * (1 - left / LIFE)} strokeLinecap="round" />
      </Svg>
      <T style={{ fontFamily: f.semi, fontSize: 12, fontVariant: ['tabular-nums'] }}>{left}</T>
    </View>
  );
}

function Pulse() {
  const v = useSharedValue(0);
  useEffect(() => { v.value = withRepeat(withTiming(1, { duration: 1600 }), -1, false); }, [v]);
  const ring = useAnimatedStyle(() => ({ opacity: 0.5 * (1 - v.value), transform: [{ scale: 0.6 + v.value * 1.6 }] }));
  return (
    <View style={{ width: 28, height: 28, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={[{ position: 'absolute', width: 28, height: 28, borderRadius: 14, backgroundColor: c.accent }, ring]} />
      <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: c.accent }} />
    </View>
  );
}

export default function Offers() {
  const b = useBooking();
  const v = vehicles.find((x) => x.id === b.vehicle) ?? vehicles[1];
  const km = b.pickup && b.dropoff ? distanceKm(b.pickup, b.dropoff) : 0;
  const fair = suggestedRange(v, km, b.helpers).fair;
  const [offers, setOffers] = useState<Offer[]>([]);
  const [sent, setSent] = useState(0);
  const total = 4;

  useEffect(() => {
    const start = vehicles.indexOf(v);
    const timers = Array.from({ length: total }, (_, i) => setTimeout(() => {
      const driver = drivers[(start + i) % drivers.length];
      setOffers((o) => [{ driver, price: driverResponse(b.offer, fair, i), eta: 4 + ((i * 3) % 7), left: LIFE }, ...o]);
      setSent(i + 1);
    }, 1600 + i * 2000));
    const tick = setInterval(() => setOffers((o) => o.map((x) => ({ ...x, left: x.left - 1 })).filter((x) => x.left > 0)), 1000);
    return () => { timers.forEach(clearTimeout); clearInterval(tick); };
    // The offer and vehicle are fixed for the life of this screen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const accept = (o: Offer) => { b.set({ driver: o.driver, price: o.price, step: 0, active: true }); router.replace('/book/tracking'); };
  const decline = (o: Offer) => setOffers((list) => list.filter((x) => x.driver.id !== o.driver.id));
  const done = sent === total && offers.length === 0;

  return (
    <Screen title={done ? 'No offers left' : 'Offers from drivers'} sub={'Your price ' + formatMoney(b.offer) + ' · ' + v.name}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>
        {!done && sent < total && (
          <View style={[s.card, s.row, { gap: 12, backgroundColor: 'transparent', borderStyle: 'dashed' }]}>
            <Pulse />
            <View><T style={{ fontFamily: f.semi }}>Looking for drivers</T><Muted>{sent === 0 ? 'Sending your request nearby' : sent + ' of ' + total + ' drivers have answered'}</Muted></View>
          </View>
        )}
        {offers.map((o) => (
          <Animated.View key={o.driver.id} entering={FadeInDown.duration(320)} exiting={FadeOut.duration(180)} style={[s.card, { gap: 14 }]}>
            <View style={[s.row, { gap: 12 }]}>
              <Avatar name={o.driver.name} />
              <View style={{ flex: 1 }}>
                <T style={{ fontFamily: f.semi, fontSize: 16 }}>{o.driver.name}</T>
                <View style={[s.row, { gap: 4 }]}><Star size={13} color={c.ink} fill={c.ink} /><Muted>{o.driver.rating.toFixed(1)} · {o.driver.trips.toLocaleString('en-US')} trips · {o.eta} min away</Muted></View>
              </View>
              <Ring left={o.left} />
            </View>
            <Label style={{ color: o.price === b.offer ? c.green : c.accent, marginBottom: -8 }}>{o.price === b.offer ? 'Accepts your price' : 'Counter-offer'}</Label>
            <View style={[s.row, { justifyContent: 'space-between' }]}>
              <T style={{ fontFamily: f.semi, fontSize: 28, lineHeight: 34, letterSpacing: -0.8, fontVariant: ['tabular-nums'] }}>{formatMoney(o.price)}</T>
              <View style={[s.row, { gap: 8 }]}>
                <Button small kind="ghost" title="Decline" onPress={() => decline(o)} />
                <Button small kind="dark" title="Accept" onPress={() => accept(o)} />
              </View>
            </View>
          </Animated.View>
        ))}
        {done && (
          <Card style={{ gap: 12, alignItems: 'flex-start' }}>
            <H style={{ fontSize: 22, lineHeight: 26 }}>Every offer was declined or ran out.</H>
            <Muted>Raising your price usually brings drivers back within a minute.</Muted>
            <Button title="Raise your offer" onPress={() => { b.set({ offer: b.offer + 1000 }); router.back(); }} />
          </Card>
        )}
      </ScrollView>
    </Screen>
  );
}
