import { PROMO, SHOP_CONFIG } from '../data/storeConfig';
import { ShippingMethod } from '../types/store';

// Shared by the checkout form and the server, so both always show and charge the same amount.

export const round2 = (n: number) => Math.round(n * 100) / 100;

export function shippingCost(ship: ShippingMethod, subtotal: number): number {
  const d = SHOP_CONFIG.delivery;
  if (ship === 'pickup' || subtotal >= d.freeFrom) return 0;
  return ship === 'tbilisi' ? d.tbilisi : d.regions;
}

export function isPromoActive(now = Date.now()): boolean {
  return now >= Date.parse(PROMO.startsAt) && now <= Date.parse(PROMO.endsAt);
}

export type PromoResult =
  | { ok: true; code: string; amount: number }
  | { ok: false; reason: 'unknown' | 'inactive' }
  | { ok: false; reason: 'minimum'; minSubtotal: number };

export function checkPromo(rawCode: string, subtotal: number, now = Date.now()): PromoResult {
  const code = rawCode.trim().toUpperCase();
  const tier = PROMO.codes.find((c) => c.code === code);
  if (!tier) return { ok: false, reason: 'unknown' };
  if (!isPromoActive(now)) return { ok: false, reason: 'inactive' };
  if (subtotal < tier.minSubtotal) {
    return { ok: false, reason: 'minimum', minSubtotal: tier.minSubtotal };
  }
  return { ok: true, code, amount: tier.amount };
}
