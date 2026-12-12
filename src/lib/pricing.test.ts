import { describe, expect, it } from 'vitest';

import { places, vehicles } from '../data/mock';
import { formatMoney } from './format';
import { distanceKm, driverResponse, fits, offerHint, suggestedRange } from './pricing';

describe('formatMoney', () => {
  it('always shows the naira sign and thousands separators', () => {
    expect(formatMoney(18500)).toBe('₦18,500');
    expect(formatMoney(500)).toBe('₦500');
  });
});

describe('pricing', () => {
  const van = vehicles[1];
  it('gives a distance of at least 2 km and is symmetric', () => {
    expect(distanceKm(places[0], places[2])).toBe(distanceKm(places[2], places[0]));
    expect(distanceKm(places[0], places[0])).toBe(2);
  });
  it('rounds the range to 500 and keeps low < fair < high', () => {
    const r = suggestedRange(van, 19, 2);
    expect(r.low % 500).toBe(0); expect(r.high % 500).toBe(0);
    expect(r.low).toBeLessThan(r.fair); expect(r.fair).toBeLessThan(r.high);
  });
  it('adds a cost for helpers', () => {
    expect(suggestedRange(van, 10, 2).fair).toBeGreaterThan(suggestedRange(van, 10, 0).fair);
  });
  it('blocks vehicles that are too small', () => {
    expect(fits(vehicles[0], 'Large')).toBe(false);
    expect(fits(vehicles[2], 'Large')).toBe(true);
    expect(fits(vehicles[0], 'Small')).toBe(true);
  });
  it('labels an offer low, fair or high', () => {
    const r = { low: 10000, high: 15000 };
    expect(offerHint(9000, r)).toBe('low'); expect(offerHint(12000, r)).toBe('fair'); expect(offerHint(16000, r)).toBe('high');
  });
  it('drivers accept a fair price and never counter below the offer', () => {
    expect(driverResponse(20000, 18000, 3)).toBe(20000);
    for (let i = 0; i < 6; i++) expect(driverResponse(15000, 18000, i)).toBeGreaterThanOrEqual(15000);
  });
});
