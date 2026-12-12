import { Redirect, router } from 'expo-router';
import { ArrowRight, MapPin, Search, X } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, TextInput, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { type Place, places, profile } from '../../data/mock';
import { c, f } from '../../lib/theme';
import { steps, useBooking } from '../../store/booking';
import { Button, Chip, H, Label, Muted, RoundBtn, T, s } from '../../ui/kit';
import { CityMap } from '../../ui/map';

export default function Home() {
  const inset = useSafeAreaInsets();
  const b = useBooking();
  const [picking, setPicking] = useState<'pickup' | 'dropoff' | null>(null);
  const [q, setQ] = useState('');
  const choose = (p: Place) => { b.set(picking === 'pickup' ? { pickup: p } : { dropoff: p }); setPicking(null); setQ(''); };
  const found = places.filter((p) => (p.name + ' ' + p.area).toLowerCase().includes(q.trim().toLowerCase()) && p.id !== (picking === 'pickup' ? b.dropoff?.id : b.pickup?.id));

  if (!b.signedIn) return <Redirect href="/welcome" />;

  const Field = ({ kind, place }: { kind: 'pickup' | 'dropoff'; place: Place | null }) => (
    <Pressable accessibilityRole="button" accessibilityLabel={kind === 'pickup' ? 'Choose pickup' : 'Choose drop-off'} onPress={() => setPicking(kind)}
      style={({ pressed }) => [s.row, { gap: 12, paddingVertical: 14, opacity: pressed ? 0.6 : 1 }]}>
      <View style={{ width: 12, height: 12, borderRadius: kind === 'pickup' ? 6 : 3, backgroundColor: kind === 'pickup' ? c.ink : c.accent }} />
      <View style={{ flex: 1 }}>
        <Label>{kind === 'pickup' ? 'Pickup' : 'Drop-off'}</Label>
        <T style={{ fontSize: 17, fontFamily: f.semi, color: place ? c.ink : c.muted, marginTop: 2 }}>{place ? place.name + ', ' + place.area : 'Where is it going?'}</T>
      </View>
    </Pressable>
  );

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <View style={{ flex: 1 }}><CityMap dots /></View>
      <Animated.View entering={FadeIn.duration(300)} style={{ position: 'absolute', top: inset.top + 12, left: 20, right: 20 }}>
        <View style={[s.card, s.row, { paddingVertical: 12, gap: 10, alignSelf: 'flex-start', borderRadius: 26 }]}>
          <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: c.green }} />
          <T style={{ fontFamily: f.semi }}>Hello, {profile.name.split(' ')[0]}</T>
          <Muted>5 drivers nearby</Muted>
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(360)} style={{ backgroundColor: c.bg, borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -28, padding: 20, gap: 14 }}>
        {b.active && b.driver ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Open active delivery" onPress={() => router.push('/book/tracking')} style={[s.card, s.row, { gap: 12, backgroundColor: c.ink, borderColor: c.ink }]}>
            <View style={{ flex: 1 }}>
              <Label style={{ color: 'rgba(255,255,255,0.6)' }}>Active delivery</Label>
              <T style={{ color: '#fff', fontFamily: f.semi, fontSize: 17, marginTop: 2 }}>{steps[b.step]}</T>
            </View>
            <ArrowRight size={20} color="#fff" />
          </Pressable>
        ) : null}
        <H style={{ fontSize: 26, lineHeight: 30 }}>What are you moving today?</H>
        <View style={[s.card, { paddingVertical: 4 }]}>
          <Field kind="pickup" place={b.pickup} />
          <View style={{ height: 1, backgroundColor: c.line, marginLeft: 24 }} />
          <Field kind="dropoff" place={b.dropoff} />
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }} style={{ marginHorizontal: -20, paddingHorizontal: 20 }}>
          {places.filter((p) => p.id !== b.pickup?.id).slice(0, 4).map((p) => <Chip key={p.id} title={p.area} on={b.dropoff?.id === p.id} onPress={() => b.set({ dropoff: p })} />)}
        </ScrollView>
        <Button title="Continue" disabled={!b.pickup || !b.dropoff} onPress={() => router.push('/book/load')} />
      </Animated.View>

      {picking && (
        <Animated.View entering={FadeIn.duration(180)} style={{ position: 'absolute', inset: 0, backgroundColor: c.bg, paddingTop: inset.top + 8, paddingHorizontal: 20, gap: 14 }}>
          <RoundBtn label="Close" onPress={() => { setPicking(null); setQ(''); }}><X size={20} color={c.ink} /></RoundBtn>
          <H>{picking === 'pickup' ? 'Pickup point' : 'Drop-off point'}</H>
          <View style={[s.card, s.row, { gap: 10, paddingVertical: 4 }]}>
            <Search size={18} color={c.muted} />
            <TextInput accessibilityLabel="Search places" autoFocus value={q} onChangeText={setQ} placeholder="Search a street or area" placeholderTextColor={c.muted}
              style={{ flex: 1, height: 48, fontFamily: f.medium, fontSize: 16, color: c.ink, outlineStyle: 'none' } as object} />
          </View>
          <ScrollView keyboardShouldPersistTaps="handled">
            {found.map((p) => (
              <Pressable key={p.id} accessibilityRole="button" accessibilityLabel={p.name + ', ' + p.area} onPress={() => choose(p)} style={({ pressed }) => [s.row, { gap: 14, paddingVertical: 14, opacity: pressed ? 0.6 : 1 }]}>
                <View style={[s.round, { backgroundColor: c.soft, borderWidth: 0 }]}><MapPin size={18} color={c.ink} /></View>
                <View><T style={{ fontFamily: f.semi, fontSize: 16 }}>{p.name}</T><Muted>{p.area}, Lagos</Muted></View>
              </Pressable>
            ))}
            {found.length === 0 && <Muted style={{ paddingVertical: 20 }}>No places match that search.</Muted>}
          </ScrollView>
        </Animated.View>
      )}
    </View>
  );
}
