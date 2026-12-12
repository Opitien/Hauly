import { router } from 'expo-router';
import { ScrollView, TextInput, View } from 'react-native';

import { categories, sizes } from '../../data/mock';
import { c, f } from '../../lib/theme';
import { useBooking } from '../../store/booking';
import { Button, Card, Chip, Label, Muted, Screen, Stepper, T, s } from '../../ui/kit';

const sizeHint = { Small: 'Fits on a bike', Medium: 'A few boxes or one appliance', Large: 'Furniture or a full room' };

export default function Load() {
  const b = useBooking();
  return (
    <Screen title="What are you moving?" sub={b.pickup?.area + ' to ' + b.dropoff?.area}
      footer={<Button title="Choose a vehicle" disabled={!b.category} onPress={() => router.push('/book/vehicle')} />}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
        <Card index={0} style={{ gap: 12 }}>
          <Label>Type of load</Label>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {categories.map((k) => <Chip key={k} title={k} on={b.category === k} onPress={() => b.set({ category: k })} />)}
          </View>
        </Card>
        <Card index={1} style={{ gap: 12 }}>
          <Label>Size</Label>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {sizes.map((z) => <Chip key={z} title={z} on={b.size === z} onPress={() => b.set({ size: z, vehicle: null })} />)}
          </View>
          <Muted>{sizeHint[b.size]}</Muted>
        </Card>
        <Card index={2} style={[s.row, { justifyContent: 'space-between' }]}>
          <View><T style={{ fontFamily: f.semi, fontSize: 16 }}>Helpers needed</T><Muted>To load and offload</Muted></View>
          <Stepper label="helpers" value={b.helpers} min={0} max={3} onChange={(n) => b.set({ helpers: n })} />
        </Card>
        <Card index={3} style={{ gap: 8 }}>
          <Label>Note for the driver</Label>
          <TextInput accessibilityLabel="Note for the driver" value={b.note} onChangeText={(t) => b.set({ note: t })} placeholder="Optional. For example: third floor, no lift" placeholderTextColor={c.muted} multiline
            style={{ minHeight: 56, fontFamily: f.medium, fontSize: 15, color: c.ink, outlineStyle: 'none' } as object} />
        </Card>
      </ScrollView>
    </Screen>
  );
}
