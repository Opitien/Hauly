import { Tabs } from 'expo-router';
import { Clock, House, User } from 'lucide-react-native';

import { c, f } from '../../lib/theme';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false, tabBarActiveTintColor: c.ink, tabBarInactiveTintColor: 'rgba(20,17,15,0.4)',
      tabBarStyle: { backgroundColor: c.card, borderTopColor: c.line, height: 76, paddingTop: 8, paddingBottom: 14 },
      tabBarLabelStyle: { fontFamily: f.medium, fontSize: 12, lineHeight: 18, paddingBottom: 2 },
    }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color }) => <House size={22} color={color} /> }} />
      <Tabs.Screen name="activity" options={{ title: 'Activity', tabBarIcon: ({ color }) => <Clock size={22} color={color} /> }} />
      <Tabs.Screen name="account" options={{ title: 'Account', tabBarIcon: ({ color }) => <User size={22} color={color} /> }} />
    </Tabs>
  );
}
