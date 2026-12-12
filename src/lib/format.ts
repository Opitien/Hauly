// Built by concatenation so the currency sign can never be dropped by tooling.
export function formatMoney(n: number): string {
  return '₦' + Math.round(n).toLocaleString('en-US');
}
export function roundTo(n: number, step: number): number {
  return Math.round(n / step) * step;
}
