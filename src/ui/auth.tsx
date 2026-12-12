import { router } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { type ReactNode } from 'react';
import { ScrollView, TextInput, type TextInputProps, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { c, f } from '../lib/theme';
import { H, Label, Muted, RoundBtn, s } from './kit';
import { TruckScene } from './scene';

export function Field({ label, ...p }: TextInputProps & { label: string }) {
  return (
    <View style={[s.card, { paddingVertical: 12, gap: 2 }]}>
      <Label>{label}</Label>
      <TextInput accessibilityLabel={label} placeholderTextColor={c.muted} {...p} style={{ height: 34, fontFamily: f.semi, fontSize: 18, color: c.ink, outlineStyle: 'none' } as object} />
    </View>
  );
}

/** Shared frame for sign in and sign up: the truck scene on top, a form sheet below. Nothing is sent anywhere. */
export function AuthFrame({ title, sub, children, footer }: { title: string; sub: string; children: ReactNode; footer: ReactNode }) {
  const inset = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: c.ink }}>
      <TruckScene height={230} />
      <View style={{ position: 'absolute', top: inset.top + 8, left: 20 }}>
        <RoundBtn label="Back" onPress={() => router.back()}><ChevronLeft size={20} color={c.ink} /></RoundBtn>
      </View>
      <Animated.View entering={FadeInDown.duration(360)} style={{ flex: 1, backgroundColor: c.bg, borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -28, paddingBottom: inset.bottom + 20 }}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 24, gap: 12 }}>
          <H>{title}</H>
          <Muted style={{ marginTop: -4, marginBottom: 6 }}>{sub}</Muted>
          {children}
        </ScrollView>
        <View style={{ paddingHorizontal: 24, gap: 10 }}>
          {footer}
          <Muted style={{ textAlign: 'center', fontSize: 13 }}>Prototype: no account is created and nothing is sent.</Muted>
        </View>
      </Animated.View>
    </View>
  );
}
