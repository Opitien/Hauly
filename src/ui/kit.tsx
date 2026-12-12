import { ChevronLeft, Minus, Plus } from 'lucide-react-native';
import { type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, type TextProps, View, type ViewProps } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { formatMoney } from '../lib/format';
import { c, f } from '../lib/theme';

export function T({ style, ...p }: TextProps) {
  return <Text {...p} style={[s.text, style]} />;
}
export function H({ style, ...p }: TextProps) {
  return <Text {...p} style={[s.h, style]} />;
}
export function Label({ style, ...p }: TextProps) {
  return <Text {...p} style={[s.label, style]} />;
}
export function Muted({ style, ...p }: TextProps) {
  return <Text {...p} style={[s.text, { color: c.muted }, style]} />;
}
export function Price({ value, style }: { value: number; style?: TextProps['style'] }) {
  return <Text style={[s.price, style]}>{formatMoney(value)}</Text>;
}

export function Card({ style, index = 0, ...p }: ViewProps & { index?: number }) {
  return <Animated.View entering={FadeInDown.delay(index * 60).duration(320)} {...p} style={[s.card, style]} />;
}

type BtnProps = { title: string; onPress: () => void; disabled?: boolean; kind?: 'primary' | 'dark' | 'ghost' | 'green'; small?: boolean; icon?: ReactNode };
export function Button({ title, onPress, disabled, kind = 'primary', small, icon }: BtnProps) {
  const bg = kind === 'primary' ? c.accent : kind === 'dark' ? c.ink : kind === 'green' ? c.green : 'transparent';
  const fg = kind === 'ghost' ? c.ink : '#fff';
  return (
    <Pressable
      accessibilityRole="button" accessibilityLabel={title} accessibilityState={{ disabled: !!disabled }} disabled={disabled} onPress={onPress}
      style={({ pressed }) => [s.btn, small && s.btnSmall, { backgroundColor: bg, opacity: disabled ? 0.35 : pressed ? 0.85 : 1, transform: [{ scale: pressed ? 0.985 : 1 }] }, kind === 'ghost' && s.btnGhost]}>
      {icon}
      <Text style={[s.btnText, small && { fontSize: 15 }, { color: fg }]}>{title}</Text>
    </Pressable>
  );
}

export function Chip({ title, on, onPress }: { title: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={title} accessibilityState={{ selected: on }} onPress={onPress}
      style={({ pressed }) => [s.chip, on && s.chipOn, pressed && { opacity: 0.8 }]}>
      <Text style={[s.chipText, on && { color: '#fff' }]}>{title}</Text>
    </Pressable>
  );
}

export function RoundBtn({ label, onPress, children, disabled }: { label: string; onPress: () => void; children: ReactNode; disabled?: boolean }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled} onPress={onPress}
      style={({ pressed }) => [s.round, { opacity: disabled ? 0.3 : pressed ? 0.7 : 1 }]}>
      {children}
    </Pressable>
  );
}

export function Stepper({ value, min, max, onChange, label }: { value: number; min: number; max: number; onChange: (n: number) => void; label: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
      <RoundBtn label={'Fewer ' + label} disabled={value <= min} onPress={() => onChange(value - 1)}><Minus size={18} color={c.ink} /></RoundBtn>
      <Text style={[s.h, { fontSize: 22, minWidth: 22, textAlign: 'center' }]}>{value}</Text>
      <RoundBtn label={'More ' + label} disabled={value >= max} onPress={() => onChange(value + 1)}><Plus size={18} color={c.ink} /></RoundBtn>
    </View>
  );
}

export function Avatar({ name, size = 44 }: { name: string; size?: number }) {
  const initials = name.split(' ').map((w) => w[0]).join('').slice(0, 2);
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: c.ink, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#fff', fontFamily: f.semi, fontSize: size * 0.36 }}>{initials}</Text>
    </View>
  );
}

/** A step screen: back button, title, scrolling body, and a footer pinned above the safe area. */
export function Screen({ title, sub, children, footer, back = true }: { title?: string; sub?: string; children: ReactNode; footer?: ReactNode; back?: boolean }) {
  const inset = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: c.bg, paddingTop: inset.top + 8 }}>
      <View style={{ paddingHorizontal: 20, gap: 14, paddingBottom: 6 }}>
        {back && <RoundBtn label="Back" onPress={() => router.back()}><ChevronLeft size={20} color={c.ink} /></RoundBtn>}
        {title && <H>{title}</H>}
        {sub && <Muted style={{ marginTop: -8 }}>{sub}</Muted>}
      </View>
      <View style={{ flex: 1 }}>{children}</View>
      {footer && <View style={[s.footer, { paddingBottom: inset.bottom + 16 }]}>{footer}</View>}
    </View>
  );
}

export const s = StyleSheet.create({
  text: { fontFamily: f.medium, fontSize: 15, color: c.ink, lineHeight: 21 },
  h: { fontFamily: f.semi, fontSize: 30, color: c.ink, letterSpacing: -0.9, lineHeight: 34 },
  label: { fontFamily: f.medium, fontSize: 12, color: c.muted, letterSpacing: 1.5, textTransform: 'uppercase' },
  price: { fontFamily: f.semi, fontSize: 17, color: c.ink, fontVariant: ['tabular-nums'] },
  card: { backgroundColor: c.card, borderRadius: 20, borderWidth: 1, borderColor: c.line, padding: 18 },
  btn: { height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8, paddingHorizontal: 24 },
  btnSmall: { height: 44, borderRadius: 22, paddingHorizontal: 18 },
  btnGhost: { borderWidth: 1, borderColor: c.line, backgroundColor: c.card },
  btnText: { fontFamily: f.semi, fontSize: 17, letterSpacing: -0.2 },
  chip: { height: 42, paddingHorizontal: 16, borderRadius: 21, borderWidth: 1, borderColor: c.line, backgroundColor: c.card, alignItems: 'center', justifyContent: 'center' },
  chipOn: { backgroundColor: c.ink, borderColor: c.ink },
  chipText: { fontFamily: f.medium, fontSize: 14, color: c.ink },
  round: { width: 44, height: 44, borderRadius: 22, backgroundColor: c.card, borderWidth: 1, borderColor: c.line, alignItems: 'center', justifyContent: 'center' },
  footer: { paddingHorizontal: 20, paddingTop: 12, backgroundColor: c.bg, borderTopWidth: 1, borderTopColor: c.line, gap: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
});
