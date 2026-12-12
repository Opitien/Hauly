import { router } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { profile } from '../../data/mock';
import { c, f } from '../../lib/theme';
import { useBooking } from '../../store/booking';
import { Avatar, Button, Card, H, Muted, T, s } from '../../ui/kit';

const rows = ['Payment methods', 'Saved places', 'Notifications', 'Help and support', 'About Hauly'];

export default function Account() {
  const inset = useSafeAreaInsets();
  const set = useBooking((b) => b.set);
  return (
    <View style={{ flex: 1, backgroundColor: c.bg, paddingTop: inset.top + 16 }}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>
        <H>Account</H>
        <Card style={[s.row, { gap: 14 }]}>
          <Avatar name={profile.name} size={56} />
          <View><T style={{ fontFamily: f.semi, fontSize: 18 }}>{profile.name}</T><Muted>{profile.phone}</Muted></View>
        </Card>
        <Card index={1} style={{ paddingVertical: 4 }}>
          {rows.map((r, i) => (
            <View key={r} style={[s.row, { justifyContent: 'space-between', paddingVertical: 15, borderTopWidth: i ? 1 : 0, borderTopColor: c.line }]}>
              <T style={{ fontSize: 16 }}>{r}</T><ChevronRight size={18} color={c.muted} />
            </View>
          ))}
        </Card>
        <Button kind="ghost" title="Sign out" onPress={() => { set({ signedIn: false }); router.replace('/welcome'); }} />
        <Muted style={{ textAlign: 'center', marginTop: 8 }}>Prototype with sample data. Nothing here is a real booking.</Muted>
      </ScrollView>
    </View>
  );
}
