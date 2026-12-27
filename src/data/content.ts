// Pictures and texts of the home page. Pictures come from kelme.com.

const CDN = 'https://kelme.com/cdn/shop';

export const HERO_SLIDES = [
  {
    id: 'sport',
    desktopImg: `${CDN}/files/Banner_Vuelta_al_Deporte.png?v=1790064671&width=3200`,
    mobileImg: `${CDN}/files/Banner_Movil_Vuelta_al_deporte.png?v=1790064685&width=1000`,
    gradient: 'linear-gradient(180deg, rgba(129, 10, 10, 0), rgba(4, 4, 4, 0.65) 100%)',
    title: { ka: 'დაბრუნება სპორტში', en: 'Return to sport' },
    subtitle: { ka: '', en: '' },
    button: { ka: 'კოლექციის ნახვა', en: 'See the collection' },
    href: '/collections/all',
    buttonText: '#000000',
    bottom: false,
  },
  {
    id: 'catgas',
    desktopImg: `${CDN}/files/Banner_Catgas_Energia.png?v=1789559810&width=3200`,
    mobileImg: `${CDN}/files/Banner_Movil_Catgas_Energia.png?v=1789559814&width=1000`,
    gradient: 'linear-gradient(180deg, rgba(54, 54, 54, 0.2), rgba(4, 4, 4, 0.65) 100%)',
    title: { ka: 'ფორმები შენი გუნდისთვის', en: 'Kits for your team' },
    subtitle: { ka: 'კლუბები · აკადემიები · სკოლები', en: 'Clubs · Academies · Schools' },
    button: { ka: 'გუნდური შეკვეთა', en: 'Team orders' },
    href: '/team',
    buttonText: '#000000',
    bottom: true,
  },
  {
    id: 'world',
    desktopImg: `${CDN}/files/Banner_Camisetas_Internacional_d9c72a0e-1caa-434d-bfce-cf76d4e90fe2.png?v=1778084154&width=3200`,
    mobileImg: `${CDN}/files/Banner_Movil_4f54876d-fb0a-48b0-95aa-45fbd7365185.png?v=1778084150&width=1000`,
    gradient: 'linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.35) 100%)',
    title: { ka: 'KELME — ნაკრებების არჩევანი', en: 'Worn by national teams' },
    subtitle: { ka: '', en: '' },
    button: { ka: 'გუნდური შეკვეთა', en: 'Team orders' },
    href: '/team',
    buttonText: '#000000',
    bottom: false,
  },
  {
    id: 'ignite',
    desktopImg: `${CDN}/files/Ignite_Banner_Blanca.png?v=1777550682&width=3200`,
    mobileImg: `${CDN}/files/Ignite_Post_Blanca.png?v=1777550783&width=1000`,
    gradient: 'linear-gradient(180deg, rgba(255, 255, 255, 0), rgba(54, 54, 54, 0.2) 100%)',
    title: { ka: 'სისწრაფეს ახალი სახელი აქვს', en: 'Speed has a new name' },
    subtitle: { ka: '', en: '' },
    button: { ka: 'ფეხბურთის კოლექცია', en: 'Football collection' },
    href: '/collections/football',
    buttonText: '#16424b',
    bottom: false,
  },
];

export const PROMO_VIDEO = `${CDN}/videos/c/vp/310ffe345c3342a8952b5cc2df0d3382/310ffe345c3342a8952b5cc2df0d3382.HD-1080p-7.2Mbps-92865354.mp4?v=0`;

export const TEAM_IMAGES = [
  `${CDN}/files/HOME_KIT_1.jpg?v=1787913904&width=1080`,
  `${CDN}/files/MAPOESPANYOL0656.jpg?v=1787913944&width=1600`,
  `${CDN}/files/MAPOESPANYOL0525-Editar_LOW.jpg?v=1787914077&width=1600`,
  `${CDN}/files/prepartido-camiseta-botones-26-27-adulto.jpg?v=1787914386&width=1100`,
];

export const COLLECTION_BANNER = `${CDN}/files/Banner_Vuelta_al_Deporte.png?v=1790064671&width=3200`;

export const NEWS = [
  {
    id: 'indonesia',
    category: { ka: 'ფეხბურთი', en: 'Football' },
    title: {
      ka: 'ინდონეზიის ეროვნული ნაკრების 26/27 სეზონის მესამე ფორმა',
      en: 'New Indonesia national team 26/27 third kit',
    },
    text: {
      ka: 'KELME და ინდონეზიის ფეხბურთის ასოციაცია (PSSI) წარადგენენ საფეხბურთო და ფუტსალის ეროვნული ნაკრებების მესამე ფორმას.',
      en: 'KELME and the Football Association of Indonesia (PSSI) present the third kit of the national football and futsal teams.',
    },
    img: `${CDN}/articles/Untitled-2_7c3afdcb-b3f7-48a1-92f1-bdd6bb4dc10c.jpg?v=1789983621&width=1200`,
  },
  {
    id: 'catgas',
    category: { ka: 'ფუტსალი', en: 'Futsal' },
    title: { ka: 'CATGAS ENERGIA-ს 26/27 სეზონის ფორმები', en: 'Catgas Energia 26/27 kits' },
    text: {
      ka: 'KELME-მ წარადგინა ფუტსალის კლუბ Catgas Energia-ს ახალი სეზონის ეკიპირება.',
      en: 'KELME presents the new season kits of futsal club Catgas Energia.',
    },
    img: `${CDN}/articles/CUADRADO_76101ce0-b822-473d-b611-4dc2f8ec861a.png?v=1790246285&width=1080`,
  },
  {
    id: 'watford',
    category: { ka: 'ფეხბურთი', en: 'Football' },
    title: { ka: 'WATFORD FC-ის ახალი 26/27 მესამე ფორმა', en: 'The new Watford FC 26/27 third kit' },
    text: {
      ka: 'ღია ნაცრისფერი დიზაინი, რომელიც აბრუნებს კლუბის ლეგენდარულ სიმბოლოს — Happy Hornet-ს.',
      en: 'A light grey design that brings back the iconic Happy Hornet.',
    },
    img: `${CDN}/articles/1x1_f0446a79-ec01-487b-8f76-3d99e6683d39.jpg?v=1786708700&width=1200`,
  },
];
