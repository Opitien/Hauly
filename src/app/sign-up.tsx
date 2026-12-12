import { router } from 'expo-router';
import { useState } from 'react';

import { useBooking } from '../store/booking';
import { AuthFrame, Field } from '../ui/auth';
import { Button } from '../ui/kit';

export default function SignUp() {
  const set = useBooking((b) => b.set);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const ok = name.trim().length > 1 && phone.replace(/\D/g, '').length >= 10;
  return (
    <AuthFrame title="Create your account" sub="It takes less than a minute."
      footer={<Button title="Create account" disabled={!ok} onPress={() => { set({ signedIn: true }); router.dismissTo('/'); }} />}>
      <Field label="Full name" value={name} onChangeText={setName} placeholder="Ada Okafor" autoCapitalize="words" />
      <Field label="Phone number" value={phone} onChangeText={setPhone} placeholder="0801 555 0142" keyboardType="phone-pad" />
    </AuthFrame>
  );
}
