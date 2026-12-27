import { Lang } from '../lib/catalog';
import { SHOP_CONFIG } from './storeConfig';

const { tbilisi, regions, freeFrom } = SHOP_CONFIG.delivery;

const contacts = (phone: string, email: string) => [
  ...(SHOP_CONFIG.phone ? [`${phone}: ${SHOP_CONFIG.phone}`] : []),
  ...(SHOP_CONFIG.email ? [`${email}: ${SHOP_CONFIG.email}`] : []),
];

type Page = Record<Lang, { title: string; body: string[] }>;

export const INFO_PAGES: Record<string, Page> = {
  shipping: {
    ka: {
      title: 'მიწოდების პირობები',
      body: [
        'თბილისში მიწოდება ხორციელდება 24 საათში, რეგიონებში — 2–3 სამუშაო დღეში.',
        `მიწოდება თბილისში ღირს ${tbilisi} ₾, რეგიონებში — ${regions} ₾. ${freeFrom} ₾-დან მიწოდება უფასოა.`,
        `შეკვეთის აღება უფასოდ შეგიძლიათ მაღაზიიდანაც: ${SHOP_CONFIG.address.ka}.`,
      ],
    },
    en: {
      title: 'Shipping policy',
      body: [
        'We deliver within 24 hours in Tbilisi and within 2–3 working days in the regions.',
        `Delivery costs ${tbilisi} ₾ in Tbilisi and ${regions} ₾ in the regions. It is free from ${freeFrom} ₾.`,
        `You can also pick up your order for free: ${SHOP_CONFIG.address.en}.`,
      ],
    },
  },
  refund: {
    ka: {
      title: 'დაბრუნების პოლიტიკა',
      body: [
        'პროდუქციის დაბრუნება ან ზომის გადაცვლა შესაძლებელია შეძენიდან 14 კალენდარული დღის განმავლობაში, თუ შენარჩუნებულია სასაქონლო იერსახე, ყუთი და იარლიყი.',
      ],
    },
    en: {
      title: 'Return policy',
      body: [
        'You can return unworn shoes or change the size within 14 calendar days, in the original box and with the labels.',
      ],
    },
  },
  privacy: {
    ka: {
      title: 'კონფიდენციალურობის პოლიტიკა',
      body: [
        'შეკვეთისას ვინახავთ თქვენს სახელს, ტელეფონს, ელფოსტას (თუ მიუთითებთ) და მიწოდების მისამართს. ამ მონაცემებს ვიყენებთ მხოლოდ შეკვეთის დასამუშავებლად და მოსატანად.',
        'თუ შექმნით ანგარიშს, ვინახავთ პროფილის მონაცემებს და თქვენი შეკვეთების ისტორიას. პაროლს ინახავს Google Firebase დაშიფრული სახით და ჩვენ მას ვერ ვხედავთ.',
        'სიახლეებს გიგზავნით მხოლოდ მაშინ, თუ თავად გამოიწერთ.',
        'მონაცემების წაშლა ან შესწორება შეგიძლიათ მოგვთხოვოთ Messenger-ში.',
      ],
    },
    en: {
      title: 'Privacy policy',
      body: [
        'When you order we store your name, phone, e-mail (if you give it) and delivery address. We use them only to process and deliver the order.',
        'If you create an account we store your profile and order history. Your password is stored encrypted by Google Firebase and we cannot see it.',
        'We send news only if you subscribe.',
        'You can ask us to correct or delete your data on Messenger.',
      ],
    },
  },
  terms: {
    ka: {
      title: 'მომსახურების პირობები',
      body: [
        'შეკვეთის გაფორმებისას არჩეული წყვილი თქვენთვის ინახება და ჩვენი მენეჯერი გიკავშირდებათ დასადასტურებლად.',
        'გადახდა ხდება შეკვეთის მიღებისას. ფასები მითითებულია ლარში.',
      ],
    },
    en: {
      title: 'Terms of service',
      body: [
        'When you place an order, the pair is kept for you and our manager contacts you to confirm it.',
        'You pay when you receive the order. Prices are in Georgian lari.',
      ],
    },
  },
  contact: {
    ka: {
      title: 'კონტაქტი',
      body: [`მისამართი: ${SHOP_CONFIG.address.ka}`, `სამუშაო საათები: ${SHOP_CONFIG.hours.ka}`, ...contacts('ტელეფონი', 'ელფოსტა')],
    },
    en: {
      title: 'Contact',
      body: [`Address: ${SHOP_CONFIG.address.en}`, `Opening hours: ${SHOP_CONFIG.hours.en}`, ...contacts('Phone', 'E-mail')],
    },
  },
};
