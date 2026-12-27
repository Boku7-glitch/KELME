import { CategoryKey, OrderStatus } from '../types/store';

export const SHOP_CONFIG = {
  messenger: 'https://m.me/kelmegeorgia',
  instagram: 'https://instagram.com/kelmegeorgia',
  facebook: 'https://facebook.com/kelmegeorgia',
  tiktok: 'https://tiktok.com/@kelmegeorgia',
  academyUrl: 'https://tfilisi-football-academy.vercel.app/',
  // Leave empty until there is a real number / address: empty ones are not shown on the site.
  phone: '',
  email: '',
  address: {
    ka: 'თბილისი, კახეთის გზატკეცილი 2, ს/ც ისთ ფოინთი (Sport Avenue)',
    en: 'East Point mall (Sport Avenue), 2 Kakheti Highway, Tbilisi',
  },
  hours: { ka: 'ყოველდღე 10:00 – 22:00', en: 'Every day 10:00 – 22:00' },
  // The only place delivery prices live: the cart, the checkout, the info pages and the server use it.
  delivery: { tbilisi: 7, regions: 12, freeFrom: 200 },
};

/**
 * Promo codes. The popup shows itself only between these dates, and the server accepts the codes
 * only between them. To run a new promotion, change the dates.
 */
export const PROMO = {
  startsAt: '2026-10-30T00:00:00+04:00',
  endsAt: '2026-11-06T23:59:59+04:00',
  label: { ka: '30 ოქტომბერი – 6 ნოემბერი', en: 'October 30 – November 6' },
  codes: [
    { code: '150GEL', minSubtotal: 500, amount: 150 },
    { code: '300GEL', minSubtotal: 1000, amount: 300 },
    { code: '500GEL', minSubtotal: 1500, amount: 500 },
  ],
};

export const CATEGORIES: Record<
  CategoryKey,
  { ka: string; en: string; descKa: string; descEn: string; color: string; heroProductId: string }
> = {
  football: {
    ka: 'ფეხბურთი',
    en: 'Football',
    descKa: 'ხელოვნური საფარის (Turf) ფეხსაცმელი',
    descEn: 'Turf shoes for artificial pitches',
    color: '#2B59C3',
    heroProductId: '55147-3',
  },
  sport: {
    ka: 'სპორტი',
    en: 'Sport',
    descKa: 'სავარჯიშო და სარბენი ფეხსაცმელი',
    descEn: 'Training and running shoes',
    color: '#E2582B',
    heroProductId: '46976-1604',
  },
  casual: {
    ka: 'ყოველდღიური',
    en: 'Casual',
    descKa: 'ქალაქის სნიკერსები',
    descEn: 'Everyday sneakers',
    color: '#1F7A4D',
    heroProductId: '17500-73',
  },
  kids: {
    ka: 'ბავშვები',
    en: 'Kids',
    descKa: 'ადვილად ჩასაცმელი მოდელები, ზომები 27–35',
    descEn: 'Easy to put on, sizes 27–35',
    color: '#F2B33D',
    heroProductId: '55168-706',
  },
};

export const ORDER_STATUS_KA: Record<OrderStatus, string> = {
  new: 'ახალი',
  awaiting_payment: 'ელოდება ბანკის დადასტურებას',
  paid: 'გადახდილია ✓',
  failed: 'გადახდა ვერ შესრულდა',
  expired: 'გადახდის ვადა გავიდა',
  ready: 'მზადაა აღებისთვის',
  done: 'დასრულებულია',
  cancelled: 'გაუქმებულია',
  refunded: 'თანხა დაბრუნდა',
  check_amount: '⚠️ თანხა გადასამოწმებელია',
};

export const ORDER_STATUS_EN: Record<OrderStatus, string> = {
  new: 'Received',
  awaiting_payment: 'Waiting for the bank',
  paid: 'Paid ✓',
  failed: 'Payment failed',
  expired: 'Payment expired',
  ready: 'Ready for pickup',
  done: 'Completed',
  cancelled: 'Cancelled',
  refunded: 'Refunded',
  check_amount: 'Being checked',
};

export const SIZE_GUIDE = [
  ['27', '17.0'], ['28', '17.5'], ['29', '18.5'], ['30', '19.0'], ['31', '19.5'],
  ['32', '20.5'], ['33', '21.0'], ['35', '22.5'], ['36', '23.0'], ['37', '23.5'],
  ['38', '24.5'], ['39', '25.0'], ['40', '25.5'], ['40.5', '26.0'], ['41', '26.5'],
  ['42', '27.0'], ['42.5', '27.5'], ['43', '28.0'], ['44', '28.5'], ['45', '29.5'],
] as const;
