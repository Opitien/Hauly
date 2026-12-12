import { useEffect } from 'react';
import { View, useWindowDimensions } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';

import { c } from '../lib/theme';
import { VehicleArt } from './map';

const towers = [70, 120, 54, 150, 90, 180, 64, 110, 140, 76, 100, 160];

/** A looping drawing of a loaded truck driving through the city at night. No video file, no network. */
export function TruckScene({ height }: { height: number }) {
  const { width } = useWindowDimensions();
  const still = useReducedMotion();
  const far = useSharedValue(0); const near = useSharedValue(0); const bob = useSharedValue(0);
  useEffect(() => {
    if (still) return;
    far.value = withRepeat(withTiming(1, { duration: 26000, easing: Easing.linear }), -1, false);
    near.value = withRepeat(withTiming(1, { duration: 1100, easing: Easing.linear }), -1, false);
    bob.value = withRepeat(withSequence(withTiming(1, { duration: 320 }), withTiming(0, { duration: 320 })), -1, false);
  }, [still, far, near, bob]);
  const strip = width * 1.2;
  const farStyle = useAnimatedStyle(() => ({ transform: [{ translateX: -far.value * strip }] }));
  const nearStyle = useAnimatedStyle(() => ({ transform: [{ translateX: -near.value * 120 }] }));
  const bobStyle = useAnimatedStyle(() => ({ transform: [{ translateY: -bob.value * 2.5 }] }));
  const road = 74; const truck = Math.min(250, width * 0.62, height * 0.62);
  return (
    <View style={{ height, backgroundColor: c.ink, overflow: 'hidden' }}>
      <View style={{ position: 'absolute', right: 44, top: height * 0.16, width: 46, height: 46, borderRadius: 23, backgroundColor: 'rgba(255,255,255,0.09)' }} />
      <Animated.View style={[{ position: 'absolute', bottom: road, left: 0, flexDirection: 'row', alignItems: 'flex-end', width: strip * 2 }, farStyle]}>
        {[...towers, ...towers].map((h, i) => (
          <View key={i} style={{ width: strip / towers.length - 8, height: h * (height / 420), marginRight: 8, backgroundColor: 'rgba(255,255,255,0.07)', borderTopLeftRadius: 6, borderTopRightRadius: 6, padding: 7, gap: 7, flexDirection: 'row', flexWrap: 'wrap' }}>
            {Array.from({ length: (i * 7) % 5 }, (_, k) => <View key={k} style={{ width: 6, height: 6, borderRadius: 1.5, backgroundColor: k % 2 ? c.accent : 'rgba(255,255,255,0.35)' }} />)}
          </View>
        ))}
      </Animated.View>
      <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: road, backgroundColor: '#1F1B18', borderTopWidth: 2, borderTopColor: 'rgba(255,255,255,0.10)' }}>
        <Animated.View style={[{ position: 'absolute', top: road / 2 - 2, left: 0, flexDirection: 'row', width: width + 240 }, nearStyle]}>
          {Array.from({ length: Math.ceil(width / 120) + 3 }, (_, i) => <View key={i} style={{ width: 56, height: 4, borderRadius: 2, marginRight: 64, backgroundColor: 'rgba(255,255,255,0.28)' }} />)}
        </Animated.View>
      </View>
      <Animated.View style={[{ position: 'absolute', bottom: road - 26, left: width * 0.12 }, bobStyle]}>
        <VehicleArt id="truck" color="#FFFFFF" size={truck} />
      </Animated.View>
    </View>
  );
}
