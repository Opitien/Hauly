import { InterTight_500Medium, InterTight_600SemiBold, useFonts } from '@expo-google-fonts/inter-tight';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { c } from '../lib/theme';

export default function RootLayout() {
  const [ready] = useFonts({ InterTight_500Medium, InterTight_600SemiBold });
  if (!ready) return null;
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.bg }, animation: 'slide_from_right' }} />
    </>
  );
}
