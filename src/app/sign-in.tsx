import { router } from 'expo-router';
import { useState } from 'react';

import { useBooking } from '../store/booking';
import { AuthFrame, Field } from '../ui/auth';
import { Button } from '../ui/kit';

export default function SignIn() {
  const set = useBooking((b) => b.set);
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const ok = phone.replace(/\D/g, '').length >= 10 && code.length === 4;
  return (
    <AuthFrame title="Welcome back" sub="Enter your phone number and the 4-digit code."
      footer={<Button title="Sign in" disabled={!ok} onPress={() => { set({ signedIn: true }); router.dismissTo('/'); }} />}>
      <Field label="Phone number" value={phone} onChangeText={setPhone} placeholder="0801 555 0142" keyboardType="phone-pad" />
      <Field label="Code" value={code} onChangeText={(t) => setCode(t.replace(/\D/g, '').slice(0, 4))} placeholder="1234" keyboardType="number-pad" />
    </AuthFrame>
  );
}
