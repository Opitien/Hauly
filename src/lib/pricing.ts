import { type Place, type Size, type Vehicle, sizes } from '../data/mock';
import { roundTo } from './format';

/** Sample road distance in km between two places (straight line plus 30% for roads). */
export function distanceKm(a: Place, b: Place): number {
  return Math.max(2, Math.round(Math.hypot(a.x - b.x, a.y - b.y) * 1.3));
}

export function suggestedRange(v: Vehicle, km: number, helpers: number): { low: number; high: number; fair: number } {
  const fair = v.base + v.perKm * km + helpers * 2500;
  return { low: roundTo(fair * 0.85, 500), fair: roundTo(fair, 500), high: roundTo(fair * 1.2, 500) };
}

export function fits(v: Vehicle, size: Size): boolean {
  return v.maxSize >= sizes.indexOf(size);
}

export type OfferHint = 'low' | 'fair' | 'high';
export function offerHint(price: number, range: { low: number; high: number }): OfferHint {
  if (price < range.low) return 'low';
  if (price > range.high) return 'high';
  return 'fair';
}

/** What a driver answers to the customer's price: accept it, or counter a little higher. */
export function driverResponse(price: number, fair: number, seed: number): number {
  if (price >= fair) return price;
  const gap = fair - price;
  const share = [0, 0.5, 1, 0.75, 0.25, 1.1][seed % 6];
  return roundTo(price + gap * share, 500);
}
