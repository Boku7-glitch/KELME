export type CategoryKey = 'football' | 'sport' | 'casual' | 'kids';

/** A document in Firestore `kelme_products/{id}`. Prices are in GEL. */
export interface Product {
  id: string;
  model: string;
  color: string;
  cat: CategoryKey;
  price: number;
  sale: number;
  disc: number;
  /** EU size -> pairs left. 0 means sold out. */
  sizes: Record<string, number>;
  img: string;
}

export interface OrderLine {
  id: string;
  size: string;
  q: number;
  model: string;
  color: string;
  price: number;
  sale: number;
  total: number;
  img?: string;
}

export const ORDER_STATUSES = [
  'new',
  'awaiting_payment',
  'paid',
  'failed',
  'expired',
  'ready',
  'done',
  'cancelled',
  'refunded',
  'check_amount',
] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export type ShippingMethod = 'pickup' | 'tbilisi' | 'regions';
export type PaymentMethod = 'store' | 'card';

/** A document in Firestore `kelme_orders/{id}`. */
export interface Order {
  id: string;
  createdAt: string;
  updatedAt?: string;
  status: OrderStatus;
  /** Set when the customer was signed in. */
  uid?: string;
  customer: { name: string; phone: string; email?: string };
  ship: ShippingMethod;
  city?: string;
  address?: string;
  pay: PaymentMethod;
  note?: string;
  lines: OrderLine[];
  subtotal: number;
  /** How much the customer saved against full prices. */
  discount: number;
  promo?: { code: string; amount: number };
  shipping: number;
  total: number;
  /** True while this order's pairs are subtracted from the stock. */
  stockHeld: boolean;
  payment?: { provider: 'bog' | 'tbc'; id: string; raw?: string };
}

export interface TeamLead {
  id: string;
  createdAt: string;
  org: string;
  name: string;
  phone: string;
  qty: string;
  note: string;
  status: 'new' | 'contacted' | 'closed';
}

/** A document in Firestore `kelme_users/{uid}`. */
export interface UserProfile {
  name: string;
  phone: string;
  addresses: string[];
  marketing: boolean;
}
