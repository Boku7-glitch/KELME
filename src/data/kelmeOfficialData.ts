export type KelmeLang = 'en' | 'ka';

export interface KelmeNavLink {
  label: string;
  href: string;
}

export interface KelmeMegaColumn {
  title: string;
  href: string;
  links: KelmeNavLink[];
}

export interface KelmeDropdownGroup {
  title: string;
  href: string;
  links: KelmeNavLink[];
}

export interface KelmeNavItem {
  title: string;
  href: string;
  type: 'link' | 'mega' | 'dropdown';
  columns?: KelmeMegaColumn[];
  groups?: KelmeDropdownGroup[];
}

export interface KelmeHeroSlide {
  id: string;
  desktopImg: string;
  mobileImg: string;
  gradient: string;
  title: string;
  titleKa: string;
  subtitle?: string;
  subtitleKa?: string;
  buttonText: string;
  buttonTextKa: string;
  buttonHref: string;
  buttonBg: string;
  buttonTextColor: string;
  align: 'center' | 'bottom-center' | 'center-end';
}

export interface KelmeProductItem {
  id: string;
  handle: string;
  title: string;
  titleKa: string;
  badge: string;
  salePrice: number;
  regularPrice: number;
  rating: string;
  reviewsCount: number;
  primaryImg: string;
  secondaryImg: string;
  category: string;
  sizes: string[];
  description?: string;
  descriptionKa?: string;
  images?: string[];
  sku?: string;
}

export interface KelmeMediaGridItem {
  id: string;
  href: string;
  img: string;
  buttonText: string;
  buttonTextKa: string;
  buttonBg: string;
  buttonTextColor: string;
}

export interface KelmeCollectionCard {
  id: string;
  title: string;
  titleKa: string;
  href: string;
  img: string;
}

export interface KelmeBlogPost {
  id: string;
  category: string;
  categoryKa: string;
  title: string;
  titleKa: string;
  excerpt: string;
  excerptKa: string;
  href: string;
  img: string;
}

export const ANNOUNCEMENT_MESSAGES_BY_LANG: Record<KelmeLang, string[]> = {
  en: [
    'FREE SHIPPING ON ORDERS OVER €50 / ₾150',
    'OFFICIAL PARTNER: TBILISI FOOTBALL ACADEMY',
    'SECURE PAYMENT & FAST DELIVERY IN GEORGIA',
  ],
  ka: [
    'უფასო მიწოდება 50€ / 150₾-ზე მეტ შეკვეთაზე',
    'ოფიციალური პარტნიორი: ტფილისის საფეხბურთო აკადემია',
    'უსაფრთხო გადახდა და სწრაფი მიწოდება საქართველოში',
  ],
};

export const ANNOUNCEMENT_MESSAGES = ANNOUNCEMENT_MESSAGES_BY_LANG.en;

export const KELME_LOGO_URL =
  'https://kelme.com/cdn/shop/files/main-logo.svg?v=1743250713&width=229';

export const KELME_NAV_ITEMS_EN: KelmeNavItem[] = [
  {
    title: 'Back to Sport',
    href: '/collections/zapatillas-futbol-sala',
    type: 'link',
  },
  {
    title: 'Man',
    href: '/collections/ropa-hombre',
    type: 'mega',
    columns: [
      {
        title: 'Sneakers',
        href: '/collections/zapatillas',
        links: [
          { label: 'Indoor soccer shoes', href: '/collections/zapatillas-futbol-sala' },
          { label: 'Running shoes', href: '/collections/zapatillas-de-running' },
          { label: 'Casual sneakers', href: '/collections/zapatillas-casual' },
          { label: 'Football boots', href: '/collections/botas-futbol' },
          { label: 'Turf shoes', href: '/collections/zapatillas-de-turf' },
          { label: 'Spectral', href: '/collections/spectral' },
          { label: 'All shoes', href: '/collections/zapatillas' },
        ],
      },
      {
        title: 'Futsal Bestsellers',
        href: '/collections/zapatillas-futbol-sala',
        links: [
          { label: 'Elite Range', href: '/collections/zapatillas-futbol-sala-elite' },
          { label: 'Precision Range', href: '/collections/zapatillas-futbol-sala-precision' },
          { label: 'Indoor Cup Range', href: '/collections/zapatilla-futbol-sala-indoor-copa' },
          { label: 'Goleiro Range', href: '/collections/zapatillas-futbol-sala-goleiro' },
        ],
      },
      {
        title: "Men's clothing",
        href: '/collections/ropa-hombre',
        links: [
          { label: "Men's Hoodies and Jackets", href: '/collections/sudaderas-y-chaquetas' },
          { label: "Men's sports t-shirts", href: '/collections/camisetas-deporte' },
          { label: "Men's athletic pants", href: '/collections/pantalones-y-shorts-de-deporte-de-hombre' },
          { label: "Men's polo shirts", href: '/collections/polos-hombre' },
        ],
      },
      {
        title: 'Casual',
        href: '/collections/camisetas-casual-de-hombre',
        links: [],
      },
      {
        title: "Men's accessories",
        href: '/collections/accesorios',
        links: [
          { label: 'Balls', href: '/collections/balones' },
          { label: 'Socks', href: '/collections/calcetines' },
          { label: 'Caps and Hats', href: '/collections/gorras-gorros' },
          { label: 'Gloves', href: '/collections/guantes' },
          { label: 'Backpacks', href: '/collections/mochilas' },
        ],
      },
    ],
  },
  {
    title: 'Women',
    href: '/collections/ropa-mujer',
    type: 'mega',
    columns: [
      {
        title: "Women's sneakers",
        href: '/collections/zapatillas-casual-mujer',
        links: [
          { label: 'Indoor Soccer Shoes', href: '/collections/zapatillas-futbol-sala' },
          { label: 'Running and Fitness Shoes', href: '/collections/zapatillas-de-running' },
          { label: 'Casual sneakers', href: '/collections/zapatillas-casual-mujer' },
          { label: 'Football boots', href: '/collections/botas-futbol' },
          { label: 'Turf shoes', href: '/collections/zapatillas-de-turf' },
          { label: 'Tennis and padel shoes', href: '/collections/spectral' },
          { label: 'All sneakers', href: '/collections/zapatillas' },
        ],
      },
      {
        title: 'Top Selling Futsal',
        href: '/collections/zapatillas-futbol-sala',
        links: [
          { label: 'Elite Range', href: '/collections/zapatillas-futbol-sala-elite' },
          { label: 'Precision Range', href: '/collections/zapatillas-futbol-sala-precision' },
          { label: 'Indoor Cup Range', href: '/collections/zapatilla-futbol-sala-indoor-copa' },
          { label: 'Goleiro Range', href: '/collections/zapatillas-futbol-sala-goleiro' },
        ],
      },
      {
        title: "Women's clothing",
        href: '/collections/ropa-mujer',
        links: [
          { label: "Women's Hoodies and Jackets", href: '/collections/sudaderas-y-chaquetas' },
          { label: "Women's sports shirts", href: '/collections/camisetas-deporte' },
          { label: "Women's sports pants and shorts", href: '/collections/pantalones-y-shorts-de-deporte-de-mujer' },
          { label: "Women's polo shirts", href: '/collections/polos-mujer' },
        ],
      },
      {
        title: 'Casual',
        href: '/collections/camisetas-casual-de-mujer',
        links: [{ label: "Women's casual t-shirts", href: '/collections/camisetas-casual-de-mujer' }],
      },
      {
        title: "Women's accessories",
        href: '/collections/accesorios',
        links: [
          { label: 'Balls', href: '/collections/balones' },
          { label: 'Socks', href: '/collections/calcetines' },
          { label: 'Caps and Beanies', href: '/collections/gorras-gorros' },
          { label: 'Gloves', href: '/collections/guantes' },
          { label: 'Backpacks', href: '/collections/mochilas' },
        ],
      },
    ],
  },
  {
    title: 'Kids',
    href: '/collections/zapatillas-futbol-sala-nino',
    type: 'dropdown',
    groups: [
      {
        title: "Children's sneakers",
        href: '/collections/zapatillas-futbol-sala-nino',
        links: [
          { label: 'Indoor Soccer Shoes', href: '/collections/zapatillas-futbol-sala-nino' },
          { label: 'Football boots', href: '/collections/botas-futbol-nino' },
          { label: 'Casual and School', href: '/collections/zapatillas-casual-nino' },
        ],
      },
      {
        title: "Children's clothing",
        href: '/collections/ropa-nino',
        links: [
          { label: "Children's T-shirts", href: '/collections/camisetas-nino' },
          { label: "Boy's pants", href: '/collections/pantalones-nino' },
          { label: "Children's polo shirts", href: '/collections/polos-nino' },
          { label: "Children's sweatshirts", href: '/collections/sudaderas-nino' },
          { label: "Children's jackets", href: '/collections/chaquetas-nino' },
        ],
      },
    ],
  },
  {
    title: 'Official Products',
    href: '/collections/official-products',
    type: 'dropdown',
    groups: [
      {
        title: 'Soccer',
        href: '/collections/official-products',
        links: [
          { label: 'Tbilisi Football Academy (Official Kits)', href: 'https://tfilisi-football-academy.vercel.app/' },
          { label: 'Bosnia and Herzegovina national football team', href: '/collections/official-products' },
          { label: 'Jordan national football team', href: '/collections/official-products' },
          { label: 'RCD Espanyol', href: '/collections/official-products' },
          { label: 'Watford FC', href: '/collections/official-products' },
          { label: 'Macarthur FC', href: '/collections/official-products' },
          { label: 'Lebanon national football team', href: '/collections/official-products' },
          { label: 'Nepal national football team', href: '/collections/official-products' },
          { label: 'Albion FC', href: '/collections/official-products' },
          { label: 'Sporting Defender', href: '/collections/official-products' },
          { label: 'All shirts', href: '/collections/official-products' },
        ],
      },
      {
        title: 'Indoor Soccer',
        href: '/collections/official-products',
        links: [{ label: 'Catgas Energia', href: '/collections/official-products' }],
      },
    ],
  },
  {
    title: 'Tbilisi Academy',
    href: 'https://tfilisi-football-academy.vercel.app/',
    type: 'link',
  },
  {
    title: 'Outlet',
    href: '/collections/outlet',
    type: 'link',
  },
];

export const KELME_NAV_ITEMS_KA: KelmeNavItem[] = [
  {
    title: 'სპორტში დაბრუნება',
    href: '/collections/zapatillas-futbol-sala',
    type: 'link',
  },
  {
    title: 'კაცი',
    href: '/collections/ropa-hombre',
    type: 'mega',
    columns: [
      {
        title: 'სპორტული ფეხსაცმელი',
        href: '/collections/zapatillas',
        links: [
          { label: 'ფუტსალის ფეხსაცმელი', href: '/collections/zapatillas-futbol-sala' },
          { label: 'სარბენი ფეხსაცმელი', href: '/collections/zapatillas-de-running' },
          { label: 'ყოველდღიური სნიკერები', href: '/collections/zapatillas-casual' },
          { label: 'ფეხბურთის ბუცები', href: '/collections/botas-futbol' },
          { label: 'ხელოვნური საფარის ბუცები (Turf)', href: '/collections/zapatillas-de-turf' },
          { label: 'Spectral სერია', href: '/collections/spectral' },
          { label: 'ყველა ფეხსაცმელი', href: '/collections/zapatillas' },
        ],
      },
      {
        title: 'ფუტსალის ბესტსელერები',
        href: '/collections/zapatillas-futbol-sala',
        links: [
          { label: 'Elite ხაზი', href: '/collections/zapatillas-futbol-sala-elite' },
          { label: 'Precision ხაზი', href: '/collections/zapatillas-futbol-sala-precision' },
          { label: 'Indoor Cup ხაზი', href: '/collections/zapatilla-futbol-sala-indoor-copa' },
          { label: 'Goleiro ხაზი', href: '/collections/zapatillas-futbol-sala-goleiro' },
        ],
      },
      {
        title: 'კაცის ტანსაცმელი',
        href: '/collections/ropa-hombre',
        links: [
          { label: 'კაცის ჰუდები და ქურთუკები', href: '/collections/sudaderas-y-chaquetas' },
          { label: 'კაცის სპორტული მაისურები', href: '/collections/camisetas-deporte' },
          { label: 'კაცის სპორტული შარვლები', href: '/collections/pantalones-y-shorts-de-deporte-de-hombre' },
          { label: 'კაცის პოლო მაისურები', href: '/collections/polos-hombre' },
        ],
      },
      {
        title: 'ყოველდღიური',
        href: '/collections/camisetas-casual-de-hombre',
        links: [],
      },
      {
        title: 'კაცის აქსესუარები',
        href: '/collections/accesorios',
        links: [
          { label: 'ბურთები', href: '/collections/balones' },
          { label: 'წინდები', href: '/collections/calcetines' },
          { label: 'კეპები და ქუდები', href: '/collections/gorras-gorros' },
          { label: 'ხელთათმანები', href: '/collections/guantes' },
          { label: 'ზურგჩანთები', href: '/collections/mochilas' },
        ],
      },
    ],
  },
  {
    title: 'ქალი',
    href: '/collections/ropa-mujer',
    type: 'mega',
    columns: [
      {
        title: 'ქალის სპორტული ფეხსაცმელი',
        href: '/collections/zapatillas-casual-mujer',
        links: [
          { label: 'ფუტსალის ფეხსაცმელი', href: '/collections/zapatillas-futbol-sala' },
          { label: 'სარბენი და ფიტნეს ფეხსაცმელი', href: '/collections/zapatillas-de-running' },
          { label: 'ყოველდღიური სნიკერები', href: '/collections/zapatillas-casual-mujer' },
          { label: 'ფეხბურთის ბუცები', href: '/collections/botas-futbol' },
          { label: 'ხელოვნური საფარის ბუცები (Turf)', href: '/collections/zapatillas-de-turf' },
          { label: 'ჩოგბურთის და პადელის ფეხსაცმელი', href: '/collections/spectral' },
          { label: 'ყველა სნიკერი', href: '/collections/zapatillas' },
        ],
      },
      {
        title: 'ფუტსალის ტოპ გაყიდვები',
        href: '/collections/zapatillas-futbol-sala',
        links: [
          { label: 'Elite ხაზი', href: '/collections/zapatillas-futbol-sala-elite' },
          { label: 'Precision ხაზი', href: '/collections/zapatillas-futbol-sala-precision' },
          { label: 'Indoor Cup ხაზი', href: '/collections/zapatilla-futbol-sala-indoor-copa' },
          { label: 'Goleiro ხაზი', href: '/collections/zapatillas-futbol-sala-goleiro' },
        ],
      },
      {
        title: 'ქალის ტანსაცმელი',
        href: '/collections/ropa-mujer',
        links: [
          { label: 'ქალის ჰუდები და ქურთუკები', href: '/collections/sudaderas-y-chaquetas' },
          { label: 'ქალის სპორტული მაისურები', href: '/collections/camisetas-deporte' },
          { label: 'ქალის სპორტული შარვლები და შორტები', href: '/collections/pantalones-y-shorts-de-deporte-de-mujer' },
          { label: 'ქალის პოლო მაისურები', href: '/collections/polos-mujer' },
        ],
      },
      {
        title: 'ყოველდღიური',
        href: '/collections/camisetas-casual-de-mujer',
        links: [{ label: 'ქალის ყოველდღიური მაისურები', href: '/collections/camisetas-casual-de-mujer' }],
      },
      {
        title: 'ქალის აქსესუარები',
        href: '/collections/accesorios',
        links: [
          { label: 'ბურთები', href: '/collections/balones' },
          { label: 'წინდები', href: '/collections/calcetines' },
          { label: 'კეპები და ქუდები', href: '/collections/gorras-gorros' },
          { label: 'ხელთათმანები', href: '/collections/guantes' },
          { label: 'ზურგჩანთები', href: '/collections/mochilas' },
        ],
      },
    ],
  },
  {
    title: 'ბავშვი',
    href: '/collections/zapatillas-futbol-sala-nino',
    type: 'dropdown',
    groups: [
      {
        title: 'ბავშვის სპორტული ფეხსაცმელი',
        href: '/collections/zapatillas-futbol-sala-nino',
        links: [
          { label: 'ფუტსალის ფეხსაცმელი', href: '/collections/zapatillas-futbol-sala-nino' },
          { label: 'ფეხბურთის ბუცები', href: '/collections/botas-futbol-nino' },
          { label: 'ყოველდღიური და სასკოლო', href: '/collections/zapatillas-casual-nino' },
        ],
      },
      {
        title: 'ბავშვის ტანსაცმელი',
        href: '/collections/ropa-nino',
        links: [
          { label: 'ბავშვის მაისურები', href: '/collections/camisetas-nino' },
          { label: 'ბავშვის შარვლები', href: '/collections/pantalones-nino' },
          { label: 'ბავშვის პოლო მაისურები', href: '/collections/polos-nino' },
          { label: 'ბავშვის სვიტერები', href: '/collections/sudaderas-nino' },
          { label: 'ბავშვის ქურთუკები', href: '/collections/chaquetas-nino' },
        ],
      },
    ],
  },
  {
    title: 'ოფიციალური პროდუქცია',
    href: '/collections/official-products',
    type: 'dropdown',
    groups: [
      {
        title: 'ფეხბურთი',
        href: '/collections/official-products',
        links: [
          { label: 'ტფილისის საფეხბურთო აკადემია (ოფიციალური ეკიპირება)', href: 'https://tfilisi-football-academy.vercel.app/' },
          { label: 'ბოსნია და ჰერცეგოვინის ეროვნული ნაკრები', href: '/collections/official-products' },
          { label: 'იორდანიის ეროვნული ნაკრები', href: '/collections/official-products' },
          { label: 'ესპანიოლი (RCD Espanyol)', href: '/collections/official-products' },
          { label: 'უოტფორდი (Watford FC)', href: '/collections/official-products' },
          { label: 'მაკარტური (Macarthur FC)', href: '/collections/official-products' },
          { label: 'ლიბანის ეროვნული ნაკრები', href: '/collections/official-products' },
          { label: 'ნეპალის ეროვნული ნაკრები', href: '/collections/official-products' },
          { label: 'ალბიონი (Albion FC)', href: '/collections/official-products' },
          { label: 'სპორტინგ დეფენსორი (Sporting Defender)', href: '/collections/official-products' },
          { label: 'ყველა ფორმა', href: '/collections/official-products' },
        ],
      },
      {
        title: 'ფუტსალი',
        href: '/collections/official-products',
        links: [{ label: 'კატგას ენერგია (Catgas Energia)', href: '/collections/official-products' }],
      },
    ],
  },
  {
    title: 'ტფილისის აკადემია',
    href: 'https://tfilisi-football-academy.vercel.app/',
    type: 'link',
  },
  {
    title: 'აუთლეტი',
    href: '/collections/outlet',
    type: 'link',
  },
];

export const KELME_NAV_ITEMS_BY_LANG: Record<KelmeLang, KelmeNavItem[]> = {
  en: KELME_NAV_ITEMS_EN,
  ka: KELME_NAV_ITEMS_KA,
};

export const KELME_NAV_ITEMS = KELME_NAV_ITEMS_EN;

export const HERO_SLIDES: KelmeHeroSlide[] = [
  {
    id: 'slide-1',
    desktopImg:
      'https://kelme.com/cdn/shop/files/Banner_Vuelta_al_Deporte.png?v=1790064671&width=3200',
    mobileImg:
      'https://kelme.com/cdn/shop/files/Banner_Movil_Vuelta_al_deporte.png?v=1790064685&width=1000',
    gradient:
      'linear-gradient(180deg, rgba(129, 10, 10, 0), rgba(4, 4, 4, 0.65) 100%)',
    title: 'RETURN TO SPORT',
    titleKa: 'დაბრუნება სპორტში',
    subtitle: '-10% EXTRA WHEN BUYING 2 OR MORE UNITS',
    subtitleKa: '-10% დამატებითი ფასდაკლება 2 ან მეტი ერთეულის შეძენისას',
    buttonText: 'SEE MORE',
    buttonTextKa: 'ვრცლად',
    buttonHref: '/collections/zapatillas-futbol-sala',
    buttonBg: '#ffffff',
    buttonTextColor: '#000000',
    align: 'center',
  },
  {
    id: 'slide-2',
    desktopImg:
      'https://kelme.com/cdn/shop/files/Banner_Catgas_Energia.png?v=1789559810&width=3200',
    mobileImg:
      'https://kelme.com/cdn/shop/files/Banner_Movil_Catgas_Energia.png?v=1789559814&width=1000',
    gradient:
      'linear-gradient(180deg, rgba(54, 54, 54, 0.2), rgba(4, 4, 4, 0.65) 100%)',
    title: 'KITS NOW AVAILABLE',
    titleKa: 'ფორმები უკვე ხელმისაწვდომია',
    subtitle: 'CATGAS ENERGIA',
    subtitleKa: 'CATGAS ENERGIA',
    buttonText: 'TO BUY',
    buttonTextKa: 'შეძენა',
    buttonHref: '/collections/official-products',
    buttonBg: '#ffffff',
    buttonTextColor: '#000000',
    align: 'bottom-center',
  },
  {
    id: 'slide-3',
    desktopImg:
      'https://kelme.com/cdn/shop/files/Banner_Espanyol.png?v=1787915785&width=3200',
    mobileImg:
      'https://kelme.com/cdn/shop/files/HOME_KIT_1.jpg?v=1787913904&width=1000',
    gradient: 'linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.35) 100%)',
    title: 'SELECCIÓN NACIONAL DE JORDANIA',
    titleKa: 'იორდანიის ეროვნული ნაკრები',
    buttonText: 'RESERVE AHORA',
    buttonTextKa: 'დაჯავშნეთ ახლავე',
    buttonHref: '/collections/official-products',
    buttonBg: '#ffffff',
    buttonTextColor: '#000000',
    align: 'center',
  },
  {
    id: 'slide-4',
    desktopImg:
      'https://kelme.com/cdn/shop/files/Banner_Camisetas_Internacional_d9c72a0e-1caa-434d-bfce-cf76d4e90fe2.png?v=1778084154&width=3200',
    mobileImg:
      'https://kelme.com/cdn/shop/files/Banner_Movil_4f54876d-fb0a-48b0-95aa-45fbd7365185.png?v=1778084150&width=1000',
    gradient: 'linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.35) 100%)',
    title: 'WORLD KITS',
    titleKa: 'მსოფლიო ნაკრებების ფორმები',
    buttonText: 'SEE COLLECTION',
    buttonTextKa: 'კოლექციის ნახვა',
    buttonHref: '/collections/official-products',
    buttonBg: '#ffffff',
    buttonTextColor: '#000000',
    align: 'center',
  },
  {
    id: 'slide-5',
    desktopImg:
      'https://kelme.com/cdn/shop/files/Ignite_Banner_Blanca.png?v=1777550682&width=3200',
    mobileImg:
      'https://kelme.com/cdn/shop/files/Ignite_Post_Blanca.png?v=1777550783&width=1000',
    gradient:
      'linear-gradient(180deg, rgba(255, 255, 255, 0), rgba(54, 54, 54, 0.2) 100%)',
    title: 'IGNITE',
    titleKa: 'IGNITE',
    subtitle: 'SPEED HAS A NEW NAME',
    subtitleKa: 'სისწრაფეს ახალი სახელი აქვს',
    buttonText: 'View collection',
    buttonTextKa: 'კოლექციის ნახვა',
    buttonHref: '/collections/zapatillas-futbol-sala',
    buttonBg: '#ffffff',
    buttonTextColor: '#16424b',
    align: 'center-end',
  },
];

export const FEATURED_COLLECTION_1: KelmeProductItem[] = [
  {
    id: 'fc1-1',
    handle: 'final-indoor-negro-55031-1126',
    title: 'FINAL INDOOR BLACK SOCCER SHOES',
    titleKa: 'FINAL INDOOR შავი ფუტსალის ფეხსაცმელი',
    badge: '- 30%',
    salePrice: 40.53,
    regularPrice: 57.9,
    rating: '(5.0)',
    reviewsCount: 1,
    primaryImg:
      'https://kelme.com/cdn/shop/files/55031-1126_1.jpg?v=1774861427&width=1024',
    secondaryImg:
      'https://kelme.com/cdn/shop/files/55031-1126_5.jpg?v=1763142751&width=1248',
    category: 'Futsal',
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
  },
  {
    id: 'fc1-2',
    handle: 'madrid-azul-46976-4021',
    title: 'MADRID BLUE RUNNING SHOES',
    titleKa: 'MADRID ლურჯი სარბენი ფეხსაცმელი',
    badge: '- 30%',
    salePrice: 49.63,
    regularPrice: 70.9,
    rating: '(4.9)',
    reviewsCount: 18,
    primaryImg:
      'https://kelme.com/cdn/shop/files/46976-4021_1.jpg?v=1774857907&width=1024',
    secondaryImg:
      'https://kelme.com/cdn/shop/files/46976-4021_5.jpg?v=1763141370&width=1248',
    category: 'Running',
    sizes: ['39', '40', '41', '42', '43', '44'],
  },
  {
    id: 'fc1-3',
    handle: 'precision-azul-55211-289',
    title: 'PRECISION INDOOR FOOTBALL BOOTS BLUE-GOLD',
    titleKa: 'PRECISION ფუტსალის ბუცი ლურჯი-ოქროსფერი',
    badge: '- 30%',
    salePrice: 41.93,
    regularPrice: 59.9,
    rating: '(4.7)',
    reviewsCount: 94,
    primaryImg:
      'https://kelme.com/cdn/shop/files/55211-289_1.jpg?v=1774860940&width=1024',
    secondaryImg:
      'https://kelme.com/cdn/shop/files/55211-289_4.jpg?v=1775561612&width=1248',
    category: 'Futsal',
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
  },
  {
    id: 'fc1-4',
    handle: 'indoor-copa-blanco-55257-1600',
    title: 'COPA SPECIAL PLAYER INDOOR FOOTBALL SHOES WHITE-GOLD-BLACK',
    titleKa: 'COPA SPECIAL PLAYER ფუტსალის ფეხსაცმელი თეთრი-ოქროსფერი-შავი',
    badge: '- 20%',
    salePrice: 42.32,
    regularPrice: 52.9,
    rating: '(4.7)',
    reviewsCount: 143,
    primaryImg:
      'https://kelme.com/cdn/shop/files/552571600p.jpg?v=1763123863&width=1200',
    secondaryImg:
      'https://kelme.com/cdn/shop/files/552571600e.jpg?v=1763123863&width=1200',
    category: 'Futsal',
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
  },
  {
    id: 'fc1-5',
    handle: 'goleiro-azul-55932-492',
    title: 'GOLEIRO BLUE GREEN INDOOR SOCCER SHOES',
    titleKa: 'GOLEIRO ლურჯი-მწვანე ფუტსალის ფეხსაცმელი',
    badge: '- 30%',
    salePrice: 37.73,
    regularPrice: 53.9,
    rating: '(4.8)',
    reviewsCount: 36,
    primaryImg:
      'https://kelme.com/cdn/shop/files/55932492P.jpg?v=1762447573&width=1200',
    secondaryImg:
      'https://kelme.com/cdn/shop/files/55932492E.jpg?v=1762447941&width=1200',
    category: 'Futsal',
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
  },
  {
    id: 'fc1-6',
    handle: 'barcelona-146949-9310',
    title: 'YELLOW RUNNING SHOES BARCELONA',
    titleKa: 'BARCELONA ყვითელი სარბენი ფეხსაცმელი',
    badge: '- 20%',
    salePrice: 55.12,
    regularPrice: 68.9,
    rating: '(4.7)',
    reviewsCount: 12,
    primaryImg:
      'https://kelme.com/cdn/shop/files/146949-9310_2.png?v=1771584730&width=1200',
    secondaryImg:
      'https://kelme.com/cdn/shop/files/146949-9310_3.png?v=1771584730&width=1200',
    category: 'Running',
    sizes: ['40', '41', '42', '43', '44'],
  },
  {
    id: 'fc1-7',
    handle: 'valencia-46952-402',
    title: 'RUNNING SHOES VALENCIA YELLOW',
    titleKa: 'VALENCIA ყვითელი სარბენი ფეხსაცმელი',
    badge: '- 20%',
    salePrice: 56.72,
    regularPrice: 70.9,
    rating: '(4.7)',
    reviewsCount: 19,
    primaryImg:
      'https://kelme.com/cdn/shop/files/46952810P.jpg?v=1771320897&width=1200',
    secondaryImg:
      'https://kelme.com/cdn/shop/files/46952810E.jpg?v=1771320897&width=1200',
    category: 'Running',
    sizes: ['39', '40', '41', '42', '43', '44'],
  },
  {
    id: 'fc1-8',
    handle: 'indoor-copa-55257-136',
    title: 'COPA WHITE INDOOR SOCCER SHOES',
    titleKa: 'COPA თეთრი ფუტსალის ფეხსაცმელი',
    badge: '- 20%',
    salePrice: 42.32,
    regularPrice: 52.9,
    rating: '(4.7)',
    reviewsCount: 143,
    primaryImg:
      'https://kelme.com/cdn/shop/files/55257-136_2.png?v=1771512545&width=1200',
    secondaryImg:
      'https://kelme.com/cdn/shop/files/55257-136_1.png?v=1771512545&width=1200',
    category: 'Futsal',
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
  },
];

export const KELME_PROMO_VIDEO_MP4 =
  'https://kelme.com/cdn/shop/videos/c/vp/310ffe345c3342a8952b5cc2df0d3382/310ffe345c3342a8952b5cc2df0d3382.HD-1080p-7.2Mbps-92865354.mp4?v=0';

export const MEDIA_GRID_ITEMS: KelmeMediaGridItem[] = [
  {
    id: 'mg-1',
    href: '#featured-2',
    img: 'https://kelme.com/cdn/shop/files/HOME_KIT_1.jpg?v=1787913904&width=1080',
    buttonText: 'WIND',
    buttonTextKa: 'ქარი (WIND)',
    buttonBg: '#ffffff',
    buttonTextColor: '#0019ff',
  },
  {
    id: 'mg-2',
    href: '#featured-2',
    img: 'https://kelme.com/cdn/shop/files/MAPOESPANYOL0656.jpg?v=1787913944&width=1600',
    buttonText: 'View collection',
    buttonTextKa: 'კოლექციის ნახვა',
    buttonBg: '#ff0000',
    buttonTextColor: '#fafafa',
  },
  {
    id: 'mg-3',
    href: '#featured-2',
    img: 'https://kelme.com/cdn/shop/files/MAPOESPANYOL0525-Editar_LOW.jpg?v=1787914077&width=1600',
    buttonText: 'ICE',
    buttonTextKa: 'ყინული (ICE)',
    buttonBg: '#dbff57',
    buttonTextColor: '#000000',
  },
  {
    id: 'mg-4',
    href: '#featured-2',
    img: 'https://kelme.com/cdn/shop/files/prepartido-camiseta-botones-26-27-adulto.jpg?v=1787914386&width=1100',
    buttonText: 'View collection',
    buttonTextKa: 'კოლექციის ნახვა',
    buttonBg: '#ffffff',
    buttonTextColor: '#0019ff',
  },
];

export const FEATURED_COLLECTION_2: KelmeProductItem[] = [
  {
    id: 'fc2-1',
    handle: 'final-indoor-negro-55031-1126',
    title: 'FINAL INDOOR BLACK SOCCER SHOES',
    titleKa: 'FINAL INDOOR შავი ფუტსალის ფეხსაცმელი',
    badge: '- 30%',
    salePrice: 40.53,
    regularPrice: 57.9,
    rating: '(5.0)',
    reviewsCount: 1,
    primaryImg:
      'https://kelme.com/cdn/shop/files/55031-1126_1.jpg?v=1774861427&width=1024',
    secondaryImg:
      'https://kelme.com/cdn/shop/files/55031-1126_5.jpg?v=1763142751&width=1248',
    category: 'Futsal',
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
  },
  {
    id: 'fc2-2',
    handle: 'ritmo-in',
    title: 'WHITE RITMO INDOOR SOCCER SHOES',
    titleKa: 'RITMO თეთრი ფუტსალის ფეხსაცმელი',
    badge: '- 40%',
    salePrice: 49.14,
    regularPrice: 81.9,
    rating: '(4.0)',
    reviewsCount: 9,
    primaryImg:
      'https://kelme.com/cdn/shop/files/55172_6_p.jpg?v=1749628397&width=1200',
    secondaryImg:
      'https://kelme.com/cdn/shop/files/55172_6_e.jpg?v=1762272038&width=1200',
    category: 'Futsal',
    sizes: ['39', '40', '41', '42', '43', '44'],
  },
  {
    id: 'fc2-3',
    handle: 'precision-38',
    title: 'PRECISION Red Indoor Football Boot',
    titleKa: 'PRECISION წითელი ფუტსალის ბუცი',
    badge: '- 30%',
    salePrice: 41.93,
    regularPrice: 59.9,
    rating: '(4.7)',
    reviewsCount: 94,
    primaryImg:
      'https://kelme.com/cdn/shop/files/55211-9656_1.jpg?v=1763368721&width=1024',
    secondaryImg:
      'https://kelme.com/cdn/shop/files/55211-9656_3.jpg?v=1763369318&width=1024',
    category: 'Futsal',
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
  },
  {
    id: 'fc2-4',
    handle: 'final-indoor-azul-55031-4021',
    title: 'FINAL INDOOR BLUE SOCCER SHOES',
    titleKa: 'FINAL INDOOR ლურჯი ფუტსალის ფეხსაცმელი',
    badge: '- 30%',
    salePrice: 40.53,
    regularPrice: 57.9,
    rating: '(5.0)',
    reviewsCount: 4,
    primaryImg:
      'https://kelme.com/cdn/shop/files/55031-4021_1.jpg?v=1763717643&width=1024',
    secondaryImg:
      'https://kelme.com/cdn/shop/files/55031-4021_5.jpg?v=1763717758&width=1088',
    category: 'Futsal',
    sizes: ['39', '40', '41', '42', '43', '44'],
  },
  {
    id: 'fc2-5',
    handle: 'goleiro-negro-55932-586',
    title: 'GOLEIRO BLACK YELLOW FUTSAL SHOES',
    titleKa: 'GOLEIRO შავი-ყვითელი ფუტსალის ფეხსაცმელი',
    badge: '- 30%',
    salePrice: 37.73,
    regularPrice: 53.9,
    rating: '(4.8)',
    reviewsCount: 36,
    primaryImg:
      'https://kelme.com/cdn/shop/files/55932586P.jpg?v=1763122820&width=1200',
    secondaryImg:
      'https://kelme.com/cdn/shop/files/55932586E.jpg?v=1763122820&width=1200',
    category: 'Futsal',
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
  },
  {
    id: 'fc2-6',
    handle: 'precision-azul-55211-289',
    title: 'PRECISION INDOOR FOOTBALL BOOTS BLUE-GOLD',
    titleKa: 'PRECISION ფუტსალის ბუცი ლურჯი-ოქროსფერი',
    badge: '- 30%',
    salePrice: 41.93,
    regularPrice: 59.9,
    rating: '(4.7)',
    reviewsCount: 94,
    primaryImg:
      'https://kelme.com/cdn/shop/files/55211-289_1.jpg?v=1774860940&width=1024',
    secondaryImg:
      'https://kelme.com/cdn/shop/files/55211-289_4.jpg?v=1775561612&width=1248',
    category: 'Futsal',
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
  },
  {
    id: 'fc2-7',
    handle: 'indoor-copa-blanco-55257-1600',
    title: 'COPA SPECIAL PLAYER INDOOR FOOTBALL SHOES WHITE-GOLD-BLACK',
    titleKa: 'COPA SPECIAL PLAYER ფუტსალის ფეხსაცმელი თეთრი-ოქროსფერი-შავი',
    badge: '- 20%',
    salePrice: 42.32,
    regularPrice: 52.9,
    rating: '(4.7)',
    reviewsCount: 143,
    primaryImg:
      'https://kelme.com/cdn/shop/files/552571600p.jpg?v=1763123863&width=1200',
    secondaryImg:
      'https://kelme.com/cdn/shop/files/552571600e.jpg?v=1763123863&width=1200',
    category: 'Futsal',
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
  },
  {
    id: 'fc2-8',
    handle: 'stiletto-azul-55967-3',
    title: 'BLUE STILETTO INDOOR SOCCER SHOES',
    titleKa: 'STILETTO ლურჯი ფუტსალის ფეხსაცმელი',
    badge: '- 30%',
    salePrice: 48.93,
    regularPrice: 69.9,
    rating: '(5.0)',
    reviewsCount: 5,
    primaryImg:
      'https://kelme.com/cdn/shop/files/55967-3_8.jpg?v=1774858849&width=1024',
    secondaryImg:
      'https://kelme.com/cdn/shop/files/55967-3_5.jpg?v=1774858849&width=1200',
    category: 'Futsal',
    sizes: ['39', '40', '41', '42', '43', '44'],
  },
];

export const COLLECTION_CARDS: KelmeCollectionCard[] = [
  {
    id: 'col-men',
    title: "Men's clothing",
    titleKa: 'კაცის ტანსაცმელი',
    href: '/collections/ropa-hombre',
    img: 'https://kelme.com/cdn/shop/files/Banner_Hombre.jpg?v=1747748950&width=1500',
  },
  {
    id: 'col-women',
    title: "Women's clothing",
    titleKa: 'ქალის ტანსაცმელი',
    href: '/collections/ropa-mujer',
    img: 'https://kelme.com/cdn/shop/files/Banner_Cloud.jpg?v=1747748966&width=1500',
  },
  {
    id: 'col-kids',
    title: "Children's clothing",
    titleKa: 'ბავშვის ტანსაცმელი',
    href: '/collections/zapatillas-futbol-sala-nino',
    img: 'https://kelme.com/cdn/shop/files/Banner_kids.jpg?v=1747748995&width=1500',
  },
  {
    id: 'col-sponsorships',
    title: 'Sponsorships',
    titleKa: 'სპონსორობა',
    href: '/collections/official-products',
    img: 'https://kelme.com/cdn/shop/files/55235023563_a049171d99_o.jpg?v=1779266035&width=1600',
  },
  {
    id: 'col-outlet',
    title: 'Outlet',
    titleKa: 'აუთლეტი',
    href: '/collections/outlet',
    img: 'https://kelme.com/cdn/shop/files/Banner_outlet.jpg?v=1747748980&width=1500',
  },
];

export const JUDGEME_SUMMARY = {
  averageRating: '4.75',
  numberOfReviews: 3585,
  verifiedCount: 1321,
  monthlyRecord: 278,
  aiSummaryText:
    'Store offers quality sportswear and footwear with competitive pricing. Fast shipping and efficient delivery are frequently praised. Customers appreciate comfort, fit, and durability of products. Some issues reported with sizing accuracy, return costs, and occasional delivery delays. Overall positive feedback on customer service responsiveness.',
  aiSummaryTextKa:
    'მაღაზია გთავაზობთ მაღალი ხარისხის სპორტულ ტანსაცმელსა და ფეხსაცმელს კონკურენტულ ფასად. მომხმარებლები ხშირად აღნიშნავენ სწრაფ და ეფექტურ მიწოდებას, პროდუქციის კომფორტს, მორგებასა და გამძლეობას. მთლიანობაში, მომხმარებელთა მომსახურების სისწრაფესა და ხარისხზე შეფასებები უაღრესად დადებითია.',
  keywords: ['Comfort', 'Quality', 'Service', 'Price', 'Delivery'],
  keywordsKa: ['კომფორტი', 'ხარისხი', 'სერვისი', 'ფასი', 'მიწოდება'],
  histogram: [
    { rating: 5, frequency: 3118, percentage: 87 },
    { rating: 4, frequency: 231, percentage: 6 },
    { rating: 3, frequency: 98, percentage: 3 },
    { rating: 2, frequency: 57, percentage: 2 },
    { rating: 1, frequency: 81, percentage: 2 },
  ],
};

export const BLOG_POSTS: KelmeBlogPost[] = [
  {
    id: 'blog-1',
    category: 'Football',
    categoryKa: 'ფეხბურთი',
    title: 'NEW INDONESIA NATIONAL TEAM 26/27 THIRD KIT',
    titleKa: 'ინდონეზიის ეროვნული ნაკრების 26/27 სეზონის მესამე ფორმა',
    excerpt:
      'KELME and the Football Association of Indonesia (PSSI) reinforce their joint commitment with the presentation of the third kit for the Indonesian national football and futsal teams for the 2026/27 ...',
    excerptKa:
      'KELME და ინდონეზიის ფეხბურთის ასოციაცია (PSSI) განამტკიცებენ ერთობლივ თანამშრომლობას და წარადგენენ ინდონეზიის საფეხბურთო და ფუტსალის ეროვნული ნაკრებების 2026/27 სეზონის მესამე ფორმას...',
    href: '#blog',
    img: 'https://kelme.com/cdn/shop/articles/Untitled-2_7c3afdcb-b3f7-48a1-92f1-bdd6bb4dc10c.jpg?v=1789983621&width=1200',
  },
  {
    id: 'blog-2',
    category: 'Catgas Energia',
    categoryKa: 'Catgas Energia',
    title: 'CATGAS ENERGIA 26/27 KITS NOW AVAILABLE',
    titleKa: 'CATGAS ENERGIA-ს 26/27 სეზონის ფორმები უკვე გაყიდვაშია',
    excerpt:
      'The Catgas Energia kits are now available at kelme.com, get yours!',
    excerptKa:
      'Catgas Energia-ს ახალი ეკიპირება უკვე ხელმისაწვდომია kelme.com-ზე, შეიძინეთ თქვენი ფორმა!',
    href: '#blog',
    img: 'https://kelme.com/cdn/shop/articles/CUADRADO_76101ce0-b822-473d-b611-4dc2f8ec861a.png?v=1790246285&width=1080',
  },
  {
    id: 'blog-3',
    category: 'Kelme',
    categoryKa: 'Kelme',
    title: 'LEGACY INGRAINED: THE NEW WATFORD FC 26/27 THIRD KIT',
    titleKa: 'ტრადიცია და მემკვიდრეობა: WATFORD FC-ის ახალი 26/27 მესამე ფორმა',
    excerpt:
      "KELME and Watford FC present the new third kit for the 2026/27 season: a light grey design that brings back the iconic Happy Hornet, featured on some of the club's most emblematic shirts during the...",
    excerptKa:
      'KELME და Watford FC წარმოგიდგენთ 2026/27 სეზონის ახალ მესამე ფორმას: ღია ნაცრისფერი დიზაინი, რომელიც აბრუნებს კლუბის ლეგენდარულ სიმბოლოს Happy Hornet-ს...',
    href: '#blog',
    img: 'https://kelme.com/cdn/shop/articles/1x1_f0446a79-ec01-487b-8f76-3d99e6683d39.jpg?v=1786708700&width=1200',
  },
];

export const FOOTER_INFO_LINKS_BY_LANG: Record<KelmeLang, KelmeNavLink[]> = {
  en: [
    { label: 'Legal notice', href: '#footer' },
    { label: 'Terms of Service', href: '#footer' },
    { label: 'Privacy Policy', href: '#footer' },
    { label: 'Return policy', href: '#footer' },
    { label: 'Shipping Policy', href: '#footer' },
    { label: 'Contact', href: '#footer' },
  ],
  ka: [
    { label: 'სამართლებრივი ცნობა', href: '#footer' },
    { label: 'მომსახურების პირობები', href: '#footer' },
    { label: 'კონფიდენციალურობის პოლიტიკა', href: '#footer' },
    { label: 'დაბრუნების პოლიტიკა', href: '#footer' },
    { label: 'მიწოდების პოლიტიკა', href: '#footer' },
    { label: 'კონტაქტი', href: '#footer' },
  ],
};

export const FOOTER_INFO_LINKS = FOOTER_INFO_LINKS_BY_LANG.en;

export const COUNTRIES_LIST = [
  {
    code: 'ES',
    name: 'Spain',
    nameKa: 'ესპანეთი',
    currency: 'EUR €',
    symbol: '€',
    rate: 1,
    flag: 'https://cdn.shopify.com/static/images/flags/es.svg?format=jpg&width=60',
  },
  {
    code: 'GE',
    name: 'Georgia',
    nameKa: 'საქართველო',
    currency: 'GEL ₾',
    symbol: '₾',
    rate: 2.95,
    flag: 'https://cdn.shopify.com/static/images/flags/ge.svg?format=jpg&width=60',
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    nameKa: 'დიდი ბრიტანეთი',
    currency: 'GBP £',
    symbol: '£',
    rate: 0.85,
    flag: 'https://cdn.shopify.com/static/images/flags/gb.svg?format=jpg&width=60',
  },
  {
    code: 'US',
    name: 'United States',
    nameKa: 'აშშ',
    currency: 'USD $',
    symbol: '$',
    rate: 1.08,
    flag: 'https://cdn.shopify.com/static/images/flags/us.svg?format=jpg&width=60',
  },
  {
    code: 'DE',
    name: 'Germany',
    nameKa: 'გერმანია',
    currency: 'EUR €',
    symbol: '€',
    rate: 1,
    flag: 'https://cdn.shopify.com/static/images/flags/de.svg?format=jpg&width=60',
  },
  {
    code: 'FR',
    name: 'France',
    nameKa: 'საფრანგეთი',
    currency: 'EUR €',
    symbol: '€',
    rate: 1,
    flag: 'https://cdn.shopify.com/static/images/flags/fr.svg?format=jpg&width=60',
  },
  {
    code: 'IT',
    name: 'Italy',
    nameKa: 'იტალია',
    currency: 'EUR €',
    symbol: '€',
    rate: 1,
    flag: 'https://cdn.shopify.com/static/images/flags/it.svg?format=jpg&width=60',
  },
];

export const LANGUAGES_OPTIONS: {
  code: KelmeLang;
  label: string;
  shortLabel: string;
}[] = [
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'ka', label: 'ქართული', shortLabel: 'KA' },
];

export const LANGUAGES_LIST = ['English', 'ქართული'];

export const UI_STRINGS: Record<
  KelmeLang,
  {
    allOurFutsal: string;
    seeMore: string;
    igniteHeading: string;
    basedOnReviews: (count: string) => string;
    aiSummaryBtn: string;
    readMore: string;
    newsletterTitle: string;
    newsletterSubtitle: string;
    emailPlaceholder: string;
    subscribeBtn: string;
    subscribeSuccess: string;
    moreInfoTitle: string;
    aboutKelmeTitle: string;
    aboutKelmeBody: string;
    followOnShop: string;
    copyrightText: string;
    cartTitle: string;
    cartEmpty: string;
    continueShopping: string;
    sizeLabel: string;
    totalLabel: string;
    shippingNote: string;
    freeShippingQualify: string;
    checkoutBtn: string;
    orderPlacedAlert: (amount: string) => string;
    searchPlaceholder: string;
    sizeEuLabel: string;
    addToCartBtn: string;
    loginTitle: string;
    loginPrompt: string;
    passwordPlaceholder: string;
    loginBtn: string;
    chooseOptionsAria: string;
    checkoutTitle: string;
    customerInfo: string;
    fullNamePlaceholder: string;
    phonePlaceholder: string;
    cityPlaceholder: string;
    addressPlaceholder: string;
    paymentMethodTitle: string;
    payCardOption: string;
    payCashOption: string;
    orderNotesPlaceholder: string;
    completeOrderBtn: string;
    orderSuccessTitle: string;
    orderSuccessText: string;
    orderIdLabel: string;
    backToShopBtn: string;
    loginTab: string;
    registerTab: string;
    createAccountPrompt: string;
    repeatPasswordPlaceholder: string;
    forgotPasswordText: string;
    orContinueWith: string;
  }
> = {
  en: {
    allOurFutsal: 'ALL OUR FUTSAL',
    seeMore: 'See more',
    igniteHeading: 'Ignite - nuevo lanzamiento',
    basedOnReviews: (count) => `Based on ${count} reviews`,
    aiSummaryBtn: 'Ver resumen de reseñas de IA',
    readMore: 'Read more',
    newsletterTitle: 'Newsletter',
    newsletterSubtitle:
      'Sign up to receive our best offers and see the latest releases',
    emailPlaceholder: 'E-mail',
    subscribeBtn: 'Subscribe',
    subscribeSuccess: 'Thank you for subscribing to Kelme newsletter!',
    moreInfoTitle: 'More information',
    aboutKelmeTitle: 'ABOUT KELME',
    aboutKelmeBody:
      'KELME is a Spanish sports equipment brand with over 60 years of history. A leader in the world of indoor soccer and football, we use the latest and greatest technologies dedicated to each sport to offer durable, lightweight, and flexible footwear that guarantees the best performance for all players.',
    followOnShop: 'Follow on Shop',
    copyrightText: '© 2026 - Kelme España',
    cartTitle: 'Cart',
    cartEmpty: 'Your cart is empty',
    continueShopping: 'Continue shopping',
    sizeLabel: 'Size: EU',
    totalLabel: 'Total',
    shippingNote: 'Shipping & taxes calculated at checkout.',
    freeShippingQualify: '✓ You qualify for FREE SHIPPING!',
    checkoutBtn: 'Checkout',
    orderPlacedAlert: (amount) => `Order placed! Total: ${amount}`,
    searchPlaceholder: 'Search for products, futsal shoes, running...',
    sizeEuLabel: 'Size (EU):',
    addToCartBtn: 'Add to cart',
    loginTitle: 'Login',
    loginPrompt: 'Enter your email and password to login:',
    passwordPlaceholder: 'Password',
    loginBtn: 'Login',
    chooseOptionsAria: 'Choose options',
    checkoutTitle: 'Checkout & Delivery',
    customerInfo: 'Contact & Delivery Details',
    fullNamePlaceholder: 'Full Name',
    phonePlaceholder: 'Phone Number (e.g. +995 599 ...)',
    cityPlaceholder: 'City (e.g. Tbilisi, Batumi, Kutaisi)',
    addressPlaceholder: 'Street address, building, apt',
    paymentMethodTitle: 'Payment Method',
    payCardOption: 'Credit / Debit Card (Visa, Mastercard, Apple Pay)',
    payCashOption: 'Cash / Card on Delivery (Courier)',
    orderNotesPlaceholder: 'Order notes or special delivery instructions (optional)',
    completeOrderBtn: 'Confirm & Place Order',
    orderSuccessTitle: 'Order Placed Successfully!',
    orderSuccessText:
      'Thank you for your order! We have received your purchase and our manager will contact you promptly to arrange express delivery.',
    orderIdLabel: 'Order ID:',
    backToShopBtn: 'Continue Shopping',
    loginTab: 'Sign In',
    registerTab: 'Register',
    createAccountPrompt:
      'Create an account to track deliveries and access exclusive KELME member privileges:',
    repeatPasswordPlaceholder: 'Confirm password',
    forgotPasswordText: 'Forgot password?',
    orContinueWith: 'or continue with',
  },
  ka: {
    allOurFutsal: 'ჩვენი ფუტსალის კოლექცია',
    seeMore: 'ნახეთ მეტი',
    igniteHeading: 'Ignite - ახალი კოლექცია',
    basedOnReviews: (count) => `დაფუძნებულია ${count} შეფასებაზე`,
    aiSummaryBtn: 'AI შეფასებების შეჯამების ნახვა',
    readMore: 'სრულად წაკითხვა',
    newsletterTitle: 'სიახლეების გამოწერა',
    newsletterSubtitle:
      'გამოიწერეთ ჩვენი საუკეთესო შეთავაზებები და უახლესი კოლექციები',
    emailPlaceholder: 'ელ. ფოსტა',
    subscribeBtn: 'გამოწერა',
    subscribeSuccess: 'მადლობა Kelme-ს სიახლეების გამოწერისთვის!',
    moreInfoTitle: 'დამატებითი ინფორმაცია',
    aboutKelmeTitle: 'KELME-ს შესახებ',
    aboutKelmeBody:
      'KELME არის ესპანური სპორტული ეკიპირების ბრენდი 60 წელზე მეტი ისტორიით. მსოფლიო ლიდერი ფუტსალისა და ფეხბურთის სამყაროში — ჩვენ ვიყენებთ თითოეული სპორტისთვის შექმნილ უახლეს ტექნოლოგიებს, რათა შემოგთავაზოთ გამძლე, მსუბუქი და მოქნილი ფეხსაცმელი, რომელიც ყველა მოთამაშეს საუკეთესო შედეგს უზრუნველყოფს.',
    followOnShop: 'გამოგვყევით Shop-ზე',
    copyrightText: '© 2026 - Kelme საქართველო',
    cartTitle: 'კალათა',
    cartEmpty: 'თქვენი კალათა ცარიელია',
    continueShopping: 'შოპინგის გაგრძელება',
    sizeLabel: 'ზომა: EU',
    totalLabel: 'ჯამი',
    shippingNote: 'მიწოდება და გადასახადები იანგარიშება გადახდისას.',
    freeShippingQualify: '✓ თქვენ გეკუთვნით უფასო მიწოდება!',
    checkoutBtn: 'შეკვეთის გაფორმება',
    orderPlacedAlert: (amount) => `შეკვეთა მიღებულია! ჯამი: ${amount}`,
    searchPlaceholder: 'მოძებნეთ პროდუქცია, ფუტსალის ფეხსაცმელი, სარბენი...',
    sizeEuLabel: 'ზომა (EU):',
    addToCartBtn: 'კალათაში დამატება',
    loginTitle: 'შესვლა',
    loginPrompt: 'შეიყვანეთ თქვენი ელ. ფოსტა და პაროლი შესასვლელად:',
    passwordPlaceholder: 'პაროლი',
    loginBtn: 'შესვლა',
    chooseOptionsAria: 'აირჩიეთ ზომა',
    checkoutTitle: 'შეკვეთის გაფორმება',
    customerInfo: 'საკონტაქტო და მიწოდების მონაცემები',
    fullNamePlaceholder: 'სახელი და გვარი',
    phonePlaceholder: 'ტელეფონის ნომერი (მაგ: 599 12 34 56)',
    cityPlaceholder: 'ქალაქი / რეგიონი (თბილისი, ბათუმი, ქუთაისი...)',
    addressPlaceholder: 'მისამართი (ქუჩა, კორპუსი, ბინა)',
    paymentMethodTitle: 'გადახდის მეთოდი',
    payCardOption: 'საბანკო ბარათი (Visa, Mastercard, Apple Pay)',
    payCashOption: 'ნაღდი / ბარათით გადახდა კურიერთან მიწოდებისას',
    orderNotesPlaceholder: 'კომენტარი კურიერისთვის ან შეკვეთაზე (არასავალდებულო)',
    completeOrderBtn: 'შეკვეთის დადასტურება',
    orderSuccessTitle: 'შეკვეთა მიღებულია!',
    orderSuccessText:
      'მადლობას გიხდით Kelme-ში შეძენისთვის! თქვენი შეკვეთა წარმატებით დარეგისტრირდა. ჩვენი მენეჯერი უმოკლეს დროში დაგიკავშირდებათ მიწოდების დეტალების დასადასტურებლად.',
    orderIdLabel: 'შეკვეთის ნომერი:',
    backToShopBtn: 'შოპინგის გაგრძელება',
    loginTab: 'ავტორიზაცია',
    registerTab: 'რეგისტრაცია',
    createAccountPrompt:
      'შექმენით ანგარიში, რათა თვალი ადევნოთ თქვენს შეკვეთებს და მიიღოთ Kelme-ს ექსკლუზიური შეთავაზებები:',
    repeatPasswordPlaceholder: 'გაიმეორეთ პაროლი',
    forgotPasswordText: 'დაგავიწყდათ პაროლი?',
    orContinueWith: 'ან გააგრძელეთ',
  },
};

export const KIDS_COLLECTION_PRODUCTS: KelmeProductItem[] = [
  {
    id: 'kid-1',
    handle: 'final-elastic-indoor-azul-55144-4021',
    title: 'ZAPATILLAS DE FÚTBOL SALA DE NIÑO FINAL ELASTIC INDOOR AZUL',
    titleKa: 'FINAL ELASTIC INDOOR ბავშვის ლურჯი ფუტსალის ბუცი',
    primaryImg: 'https://kelme.com/cdn/shop/files/55144-4021_1.jpg?v=1763142753&width=1024',
    secondaryImg: 'https://kelme.com/cdn/shop/files/55144-4021_1.jpg?v=1763142753&width=1024',
    salePrice: 36.33,
    regularPrice: 51.9,
    badge: '- 30%',
    rating: '(4.9)',
    reviewsCount: 15,
    category: 'Kids',
    sizes: ['32', '33', '34', '35', '36', '37', '38'],
    description: 'Special futsal shoe for children featuring an elastic band closure for easy slip-on and superior ankle support. Non-marking rubber outsole for indoor wooden and synthetic courts.',
    descriptionKa: 'სპეციალური ფუტსალის ბუცი ბავშვებისთვის ელასტიური ფიქსატორით სწრაფი ჩაცმისთვის. დარბაზის უმაღლესი მოჭიდების ძირი (Non-marking).',
  },
  {
    id: 'kid-2',
    handle: 'precision-elastic-amarillo-55986-9933',
    title: 'ZAPATILLAS DE NIÑO PRECISION ELASTIC AMARILLO Y NEGRO',
    titleKa: 'PRECISION ELASTIC ბავშვის ყვითელი-შავი ფუტსალის ბუცი',
    primaryImg: 'https://kelme.com/cdn/shop/files/55986-9933_1.jpg?v=1767614076&width=1200',
    secondaryImg: 'https://kelme.com/cdn/shop/files/55986-9933_1.jpg?v=1767614076&width=1200',
    salePrice: 35.63,
    regularPrice: 50.9,
    badge: '- 30%',
    rating: '(5.0)',
    reviewsCount: 8,
    category: 'Kids',
    sizes: ['33', '34', '35', '36', '37', '38'],
    description: 'Precision range junior model crafted with reinforced toe cap and EVA cushioning. Ideal for school sports and competitive futsal academies.',
    descriptionKa: 'Precision ხაზის საბავშვო მოდელი გაძლიერებული წვერით და EVA ამორტიზაციით. იდეალურია სასკოლო სპორტისა და საფეხბურთო აკადემიებისთვის.',
  },
  {
    id: 'kid-3',
    handle: 'goleiro-elastic-indoor-negro-55167-586',
    title: 'ZAPATILLAS DE NIÑO GOLEIRO ELASTIC INDOOR NEGRO-LIMA',
    titleKa: 'GOLEIRO ELASTIC INDOOR ბავშვის შავი-ლაიმის ფუტსალის ბუცი',
    primaryImg: 'https://kelme.com/cdn/shop/files/GoleiroElasticnegro_611cfeac-cde8-43a9-88aa-d87b09bacb65.png?v=1767615931&width=1200',
    secondaryImg: 'https://kelme.com/cdn/shop/files/GoleiroElasticnegro_611cfeac-cde8-43a9-88aa-d87b09bacb65.png?v=1767615931&width=1200',
    salePrice: 34.93,
    regularPrice: 49.9,
    badge: '- 30%',
    rating: '(4.8)',
    reviewsCount: 22,
    category: 'Kids',
    sizes: ['32', '33', '34', '35', '36', '37', '38'],
    description: 'Lightweight and agile indoor shoes with breathable textile upper and abrasion-resistant synthetic leather overlays.',
    descriptionKa: 'მსუბუქი და მოქნილი დარბაზის ფეხსაცმელი სუნთქვადი ქსოვილითა და გამძლე სინთეტიკური ტყავით.',
  },
  {
    id: 'kid-4',
    handle: 'precision-elastic-azul-marino-55986-179',
    title: 'ZAPATILLAS DE FÚTBOL SALA DE NIÑO PRECISION ELASTIC AZUL MARINO BLANCO',
    titleKa: 'PRECISION ELASTIC ბავშვის მუქი ლურჯი-თეთრი ფუტსალის ბუცი',
    primaryImg: 'https://kelme.com/cdn/shop/files/55986179P_14a74ca2-6dfb-4221-be0c-2a38da486d67.jpg?v=1763123085&width=1200',
    secondaryImg: 'https://kelme.com/cdn/shop/files/55986179P_14a74ca2-6dfb-4221-be0c-2a38da486d67.jpg?v=1763123085&width=1200',
    salePrice: 35.63,
    regularPrice: 50.9,
    badge: '- 30%',
    rating: '(4.7)',
    reviewsCount: 31,
    category: 'Kids',
    sizes: ['33', '34', '35', '36', '37', '38'],
    description: 'Iconic navy blue colorway with white accents, engineered for balance, ball touch, and rotational grip.',
    descriptionKa: 'კლასიკური მუქი ლურჯი დიზაინი თეთრი ელემენტებით, ბურთის უნაკლო კონტროლისა და მოჭიდებისთვის.',
  },
  {
    id: 'kid-5',
    handle: 'final-elastic-indoor-negro-55144-1126',
    title: 'ZAPATILLAS DE FÚTBOL SALA DE NIÑO FINAL ELASTIC INDOOR NEGRO',
    titleKa: 'FINAL ELASTIC INDOOR ბავშვის შავი ფუტსალის ბუცი',
    primaryImg: 'https://kelme.com/cdn/shop/files/55144-1126_1.jpg?v=1763143195&width=1024',
    secondaryImg: 'https://kelme.com/cdn/shop/files/55144-1126_1.jpg?v=1763143195&width=1024',
    salePrice: 36.33,
    regularPrice: 51.9,
    badge: '- 30%',
    rating: '(4.9)',
    reviewsCount: 19,
    category: 'Kids',
    sizes: ['32', '33', '34', '35', '36', '37', '38'],
    description: 'Classic black edition with reinforced double-stitched toe and shock-absorbing midsole.',
    descriptionKa: 'კლასიკური შავი გამოცემა ორმაგი ნაკერით დაცული წვერითა და დარტყმის მშთანთქავი შუა ძირით.',
  },
  {
    id: 'kid-6',
    handle: 'precision-elastic-23',
    title: 'ZAPATILLAS DE FÚTBOL SALA DE NIÑO PRECISION ELASTIC ROJO',
    titleKa: 'PRECISION ELASTIC ბავშვის წითელი ფუტსალის ბუცი',
    primaryImg: 'https://kelme.com/cdn/shop/files/13213.jpg?v=1748010612&width=1200',
    secondaryImg: 'https://kelme.com/cdn/shop/files/13213.jpg?v=1748010612&width=1200',
    salePrice: 35.63,
    regularPrice: 50.9,
    badge: '- 30%',
    rating: '(5.0)',
    reviewsCount: 12,
    category: 'Kids',
    sizes: ['34', '35', '36', '37', '38'],
    description: 'Bold red colorway engineered to give confidence and maximum indoor court traction.',
    descriptionKa: 'თვალისმომჭრელი წითელი ფერი, შექმნილი მაქსიმალური თავდაჯერებულობისა და სისწრაფისთვის.',
  },
];

export const ALL_STORE_PRODUCTS: KelmeProductItem[] = [
  ...FEATURED_COLLECTION_1,
  ...FEATURED_COLLECTION_2,
  ...KIDS_COLLECTION_PRODUCTS,
].filter((p, idx, arr) => arr.findIndex((x) => x.handle === p.handle) === idx);

export interface KelmeCollectionMeta {
  title: string;
  titleKa: string;
  description: string;
  descriptionKa: string;
  bannerImg: string;
  category: string;
}

export const COLLECTIONS_META: Record<string, KelmeCollectionMeta> = {
  'kids': {
    title: "Children's Sneakers & Futsal Shoes",
    titleKa: 'ბავშვის სპორტული და ფუტსალის ფეხსაცმელი',
    description: 'Explore our full range of durable, flexible, and supportive indoor soccer and running shoes designed specifically for young athletes.',
    descriptionKa: 'აღმოაჩინეთ ბავშვის გამძლე, მოქნილი და კომფორტული ფუტსალისა და სპორტული ფეხსაცმელების სრული კოლექცია.',
    category: 'Kids',
    bannerImg: 'https://kelme.com/cdn/shop/files/Banner_kids.jpg?v=1747748995&width=1500',
  },
  'zapatillas-futbol-sala-nino': {
    title: "Children's Futsal & Indoor Shoes",
    titleKa: 'ბავშვის ფუტსალის ფეხსაცმელი',
    description: 'Special non-marking sole shoes with elastic closure and ankle support for young futsal players.',
    descriptionKa: 'სპეციალური მოჭიდების (non-marking) ძირითა და ელასტიური ფიქსაციით შექმნილი ფუტსალის ბუცები ბავშვებისთვის.',
    category: 'Kids',
    bannerImg: 'https://kelme.com/cdn/shop/files/Banner_kids.jpg?v=1747748995&width=1500',
  },
  'botas-futbol-nino': {
    title: "Children's Football Boots",
    titleKa: 'ბავშვის ფეხბურთის ბუცები',
    description: 'Designed for artificial turf and grass pitches to ensure maximum grip and safety.',
    descriptionKa: 'შექმნილია ბუნებრივ და ხელოვნურ საფარზე საუკეთესო მოჭიდებისა და უსაფრთხოებისთვის.',
    category: 'Kids',
    bannerImg: 'https://kelme.com/cdn/shop/files/Banner_kids.jpg?v=1747748995&width=1500',
  },
  'ropa-nino': {
    title: "Children's Sportswear",
    titleKa: 'ბავშვის სპორტული ტანსაცმელი',
    description: 'Breathable, lightweight training kits, hoodies, pants, and polo shirts for children.',
    descriptionKa: 'სუნთქვადი და მსუბუქი სავარჯიშო ფორმები, ჰუდები და სპორტული შარვლები ბავშვებისთვის.',
    category: 'Kids',
    bannerImg: 'https://kelme.com/cdn/shop/files/Banner_kids.jpg?v=1747748995&width=1500',
  },
  'zapatillas-futbol-sala': {
    title: 'All Our Futsal - Indoor Soccer Shoes',
    titleKa: 'ჩვენი ფუტსალის კოლექცია - დარბაზის ფეხსაცმელი',
    description: 'Discover the iconic KELME indoor soccer shoes. Precision, Copa, Goleiro, and Final Indoor engineered with advanced grip outsoles.',
    descriptionKa: 'ლეგენდარული KELME-ს ფუტსალის კოლექცია: Precision, Copa, Goleiro და Final Indoor — უმაღლესი მოჭიდება და ბურთის კონტროლი.',
    category: 'Futsal',
    bannerImg: 'https://kelme.com/cdn/shop/files/Banner_Vuelta_al_Deporte.png?v=1790064671&width=3200',
  },
  'zapatillas-futbol-sala-elite': {
    title: 'Futsal Elite Range',
    titleKa: 'ფუტსალის Elite ხაზი',
    description: 'Professional grade competition footwear built with kangaroo leather and Michelin high-traction rubber.',
    descriptionKa: 'პროფესიონალური საასპარეზო ბუცები Michelin-ის ექსკლუზიური მოჭიდებით.',
    category: 'Futsal',
    bannerImg: 'https://kelme.com/cdn/shop/files/Banner_Vuelta_al_Deporte.png?v=1790064671&width=3200',
  },
  'zapatillas-futbol-sala-precision': {
    title: 'Futsal Precision Range',
    titleKa: 'ფუტსალის Precision ხაზი',
    description: 'The best-selling KELME futsal model worldwide. Maximum flexibility, comfort, and court response.',
    descriptionKa: 'KELME-ს ყველაზე გაყიდვადი ფუტსალის მოდელი მსოფლიოში. მაქსიმალური მოქნილობა და კომფორტი.',
    category: 'Futsal',
    bannerImg: 'https://kelme.com/cdn/shop/files/Banner_Vuelta_al_Deporte.png?v=1790064671&width=3200',
  },
  'zapatilla-futbol-sala-indoor-copa': {
    title: 'Indoor Copa Series',
    titleKa: 'Indoor Copa სერია',
    description: 'Heritage court styling with modern EVA cushioning and durability.',
    descriptionKa: 'კლასიკური დიზაინი თანამედროვე EVA ამორტიზაციითა და გამძლეობით.',
    category: 'Futsal',
    bannerImg: 'https://kelme.com/cdn/shop/files/Banner_Vuelta_al_Deporte.png?v=1790064671&width=3200',
  },
  'zapatillas-futbol-sala-goleiro': {
    title: 'Goleiro Futsal Series',
    titleKa: 'Goleiro ფუტსალის სერია',
    description: 'Engineered for keepers and agile court players needing quick directional changes.',
    descriptionKa: 'შექმნილია მეკარეებისა და მოქნილი მოთამაშეებისთვის მიმართულების სწრაფი შეცვლისთვის.',
    category: 'Futsal',
    bannerImg: 'https://kelme.com/cdn/shop/files/Banner_Vuelta_al_Deporte.png?v=1790064671&width=3200',
  },
  'futsal': {
    title: 'Futsal & Indoor Shoes',
    titleKa: 'ფუტსალის ფეხსაცმელი',
    description: 'The world leader in indoor football footwear with over 40 years of court championship heritage.',
    descriptionKa: 'მსოფლიო ლიდერი დარბაზის ფეხბურთში — 40 წელზე მეტი საჩემპიონო გამოცდილებით.',
    category: 'Futsal',
    bannerImg: 'https://kelme.com/cdn/shop/files/Banner_Vuelta_al_Deporte.png?v=1790064671&width=3200',
  },
  'zapatillas-de-running': {
    title: 'Running and Training Shoes',
    titleKa: 'სარბენი და სავარჯიშო ფეხსაცმელი',
    description: 'Lightweight cushioning, high energy return, and breathable mesh uppers for runners and training sessions.',
    descriptionKa: 'მსუბუქი ამორტიზაცია, ენერგიის დაბრუნება და სუნთქვადი ბადე მორბენლებისთვის.',
    category: 'Running',
    bannerImg: 'https://kelme.com/cdn/shop/files/Banner_Hombre.jpg?v=1747748950&width=1500',
  },
  'zapatillas': {
    title: 'All Kelme Footwear',
    titleKa: 'ყველა ფეხსაცმელი',
    description: 'Explore the complete footwear catalog of Kelme: futsal, running, football boots, and lifestyle sneakers.',
    descriptionKa: 'Kelme-ს ფეხსაცმლის სრული კატალოგი: ფუტსალი, სარბენი, საფეხბურთო ბუცები და ყოველდღიური სნიკერები.',
    category: 'Footwear',
    bannerImg: 'https://kelme.com/cdn/shop/files/Banner_Vuelta_al_Deporte.png?v=1790064671&width=3200',
  },
  'ropa-hombre': {
    title: "Men's Sportswear Collection",
    titleKa: 'კაცის სპორტული ტანსაცმელი',
    description: 'High-performance athletic apparel, training jackets, tech pants, and casual wear for men.',
    descriptionKa: 'მაღალი ხარისხის სავარჯიშო ქურთუკები, შარვლები და ყოველდღიური სპორტული ტანსაცმელი.',
    category: 'Man',
    bannerImg: 'https://kelme.com/cdn/shop/files/Banner_Hombre.jpg?v=1747748950&width=1500',
  },
  'ropa-mujer': {
    title: "Women's Sportswear & Footwear",
    titleKa: 'ქალის სპორტული ტანსაცმელი და ფეხსაცმელი',
    description: 'Ergonomically designed activewear, lightweight sneakers, and comfortable training apparel for women.',
    descriptionKa: 'ერგონომიული სავარჯიშო ფორმები, მსუბუქი სნიკერები და კომფორტული ტანსაცმელი ქალებისთვის.',
    category: 'Women',
    bannerImg: 'https://kelme.com/cdn/shop/files/Banner_Cloud.jpg?v=1747748966&width=1500',
  },
  'official-products': {
    title: 'Official Team & Federation Kits',
    titleKa: 'ოფიციალური ნაკრებებისა და კლუბების ეკიპირება',
    description: 'Authentic match and training kits for RCD Espanyol, Watford FC, National Teams, and Tbilisi Football Academy.',
    descriptionKa: 'RCD Espanyol-ის, Watford FC-ის, ეროვნული ნაკრებებისა და ტფილისის საფეხბურთო აკადემიის ოფიციალური ფორმები.',
    category: 'Official',
    bannerImg: 'https://kelme.com/cdn/shop/files/55235023563_a049171d99_o.jpg?v=1779266035&width=1600',
  },
  'outlet': {
    title: 'Outlet & Special Offers',
    titleKa: 'აუთლეტი და სპეციალური შეთავაზებები',
    description: 'Exclusive discounts up to -50% on selected footwear, clothing, and futsal gear.',
    descriptionKa: 'ექსკლუზიური ფასდაკლებები 50%-მდე შერჩეულ ფეხსაცმელებზე, ტანსაცმელსა და ეკიპირებაზე.',
    category: 'Outlet',
    bannerImg: 'https://kelme.com/cdn/shop/files/Banner_outlet.jpg?v=1747748980&width=1500',
  },
};

export const getProductsByCategory = (catHandle: string): KelmeProductItem[] => {
  const norm = catHandle.toLowerCase();
  if (norm.includes('nino') || norm.includes('kid')) {
    return KIDS_COLLECTION_PRODUCTS;
  }
  if (norm.includes('running')) {
    return ALL_STORE_PRODUCTS.filter((p) => p.category === 'Running');
  }
  if (norm.includes('futsal') || norm.includes('futbol-sala')) {
    return ALL_STORE_PRODUCTS.filter((p) => p.category === 'Futsal');
  }
  if (norm.includes('hombre') || norm.includes('man')) {
    return ALL_STORE_PRODUCTS.filter((p) => p.category !== 'Kids');
  }
  if (norm.includes('mujer') || norm.includes('women')) {
    return ALL_STORE_PRODUCTS.filter((p) => p.category === 'Running' || p.category === 'Futsal');
  }
  if (norm.includes('outlet')) {
    return ALL_STORE_PRODUCTS.filter((p) => p.badge.includes('30%') || p.badge.includes('40%'));
  }
  return ALL_STORE_PRODUCTS;
};

export const getProductByHandle = (handle: string): KelmeProductItem | undefined => {
  return ALL_STORE_PRODUCTS.find((p) => p.handle === handle);
};
