import { router } from 'expo-router';
import { Check, ChevronLeft, MessageCircle, Phone } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { drivers, vehicles } from '../../data/mock';
import { c, f } from '../../lib/theme';
import { steps, useBooking } from '../../store/booking';
import { Avatar, Label, Muted, Price, RoundBtn, T, s } from '../../ui/kit';
import { CityMap } from '../../ui/map';

const STEP_MS = 3200; const DRIVE_MS = 8000;

export default function Tracking() {
  const inset = useSafeAreaInsets();
  const b = useBooking();
  const driver = b.driver ?? drivers[0];
  const v = vehicles.find((x) => x.id === b.vehicle) ?? vehicles[1];
  const [t, setT] = useState(b.step >= 4 ? 1 : 0);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (b.step >= 4) { const done = setTimeout(() => router.replace('/book/delivered'), 1400); return () => clearTimeout(done); }
    if (b.step === 3) {
      const began = Date.now();
      const id = setInterval(() => {
        const p = Math.min(1, (Date.now() - began) / DRIVE_MS);
        setT(p);
        if (p >= 1) { clearInterval(id); b.set({ step: 4 }); }
      }, 60);
      return () => clearInterval(id);
    }
    const id = setTimeout(() => b.set({ step: b.step + 1 }), STEP_MS);
    return () => clearTimeout(id);
    // Each status drives the next one.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [b.step]);

  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(''), 1800); return () => clearTimeout(id); }, [toast]);

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <View style={{ flex: 1 }}><CityMap route t={t} /></View>
      <View style={{ position: 'absolute', top: inset.top + 8, left: 20 }}>
        <RoundBtn label="Back to home" onPress={() => router.dismissTo('/')}><ChevronLeft size={20} color={c.ink} /></RoundBtn>
      </View>
      {toast ? <Animated.View entering={FadeInUp.duration(200)} style={{ position: 'absolute', top: inset.top + 12, alignSelf: 'center', backgroundColor: c.ink, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 }}><T style={{ color: '#fff' }}>{toast}</T></Animated.View> : null}

      <Animated.View entering={FadeInDown.duration(360)} style={{ backgroundColor: c.bg, borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -28, padding: 20, paddingBottom: inset.bottom + 20, gap: 16 }}>
        <View>
          <Label style={{ color: b.step >= 4 ? c.green : c.accent }}>{b.step >= 4 ? 'Completed' : 'In progress'}</Label>
          <T style={{ fontFamily: f.semi, fontSize: 26, lineHeight: 32, letterSpacing: -0.7 }}>{steps[b.step]}</T>
        </View>
        <View style={[s.card, s.row, { gap: 12 }]}>
          <Avatar name={driver.name} />
          <View style={{ flex: 1 }}>
            <T style={{ fontFamily: f.semi, fontSize: 16 }}>{driver.name}</T>
            <Muted>{v.name} · {driver.plate}</Muted>
          </View>
          <RoundBtn label="Message driver" onPress={() => setToast('Messaging is not part of this prototype')}><MessageCircle size={18} color={c.ink} /></RoundBtn>
          <RoundBtn label="Call driver" onPress={() => setToast('Calling is not part of this prototype')}><Phone size={18} color={c.ink} /></RoundBtn>
        </View>
        <View style={{ gap: 2 }}>
          {steps.map((name, i) => {
            const done = i < b.step || b.step >= 4; const now = i === b.step && b.step < 4;
            return (
              <View key={name} style={[s.row, { gap: 12 }]}>
                <View style={{ alignItems: 'center', width: 20 }}>
                  <View style={{ width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? c.ink : now ? c.accent : 'transparent', borderWidth: done || now ? 0 : 2, borderColor: c.line }}>
                    {done && <Check size={12} color="#fff" strokeWidth={3} />}
                  </View>
                  {i < steps.length - 1 && <View style={{ width: 2, height: 12, backgroundColor: done ? c.ink : c.line }} />}
                </View>
                <T style={{ fontFamily: now ? f.semi : f.medium, color: done || now ? c.ink : c.muted, marginBottom: i < steps.length - 1 ? 12 : 0 }}>{name}</T>
              </View>
            );
          })}
        </View>
        <View style={[s.row, { justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: c.line, paddingTop: 14 }]}>
          <Muted>{b.pickup?.area} to {b.dropoff?.area}</Muted>
          <Price value={b.price} />
        </View>
      </Animated.View>
    </View>
  );
}
