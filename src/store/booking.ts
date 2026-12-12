import { create } from 'zustand';
import { type Driver, type Place, type Size, type VehicleId, places } from '../data/mock';

export const steps = ['Driver on the way', 'Arrived at pickup', 'Loaded', 'On the way to drop-off', 'Delivered'];

type Booking = {
  pickup: Place | null; dropoff: Place | null;
  category: string | null; size: Size; note: string; helpers: number;
  vehicle: VehicleId | null; offer: number;
  driver: Driver | null; price: number; step: number; active: boolean; signedIn: boolean;
  set: (p: Partial<Booking>) => void; reset: () => void;
};

const blank = {
  pickup: places[1], dropoff: null, category: null, size: 'Medium' as Size, note: '', helpers: 0,
  vehicle: null, offer: 0, driver: null, price: 0, step: 0, active: false,
};

export const useBooking = create<Booking>((set) => ({
  ...blank,
  signedIn: false,
  set: (p) => set(p),
  reset: () => set(blank),
}));
