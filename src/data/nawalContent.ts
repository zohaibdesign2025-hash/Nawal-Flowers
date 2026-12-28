export type CategoryId =
  | 'flowers'
  | 'chocolates'
  | 'food'
  | 'homedecor'
  | 'gifts'
  | 'events';

export interface ProductItem {
  id: string;
  category: CategoryId;
  categoryLabel: string;
  title: string;
  subtitle: string;
  image: string;
  featuredTag?: string;
}

export interface CategoryInfo {
  id: CategoryId;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  bannerIcon?: string;
  coverImage: string;
  emptyNotice?: string;
}

export interface Milestone {
  year: string;
  label: string;
  detail: string;
}

export interface QuoteSlide {
  kicker: string;
  quote: string;
  attribution: string;
}

export const BRAND = {
  name: 'Nawal Flowers',
  since: 'Since 1989',
  founder: 'Nawal Al Sabbagh',
  logo: '/assets/nawal/logo.png',
  aboutImage: '/assets/nawal/parallax_home_banner.jpg',
  heroSlides: [
    {
      id: 'hero-1',
      image: '/assets/nawal/parallax_home_banner.jpg',
      alt: 'Nawal Flowers soft pink ranunculus and sweet pea bouquet',
      title: 'Welcome to Nawal Flowers',
      subtitle:
        'Founded and managed by Nawal Al Sabbagh with a deeply-rooted passion for flowers and chocolates.',
      ctaLabel: 'Explore Flowers',
      targetSection: 'artistic-flowers',
      positionClass: 'object-[78%_center] md:object-right',
    },
    {
      id: 'hero-2',
      image: '/assets/nawal/slide02.jpg',
      alt: 'Blush and ivory roses wrapped in delicate lace by Nawal Flowers',
      title: 'Artistic Flowers Since 1989',
      subtitle:
        'Each and every flower arrangement is hand-crafted and individually styled while introducing fresh ideas and new design.',
      ctaLabel: 'View Collections',
      targetSection: 'signature-collections',
      positionClass: 'object-center',
    },
  ],
  eventBannerImage: '/assets/nawal/slide01.jpg',
  eventBannerAlt: 'White phalaenopsis orchid wedding centerpiece table by Nawal Flowers',
  storyFeatureImage: '/src/assets/images/nawal_packaging_hd_1798462466245.jpg',
  storyFeatureAlt: 'Signature Nawal Since 1989 ivory gift bags and chocolate boxes',
  contact: {
    poBox: 'P.O. Box: 54226',
    cityCountry: 'Manama, Kingdom of Bahrain',
    addressLine1: 'Abu Ghazal Avenue',
    addressLine2: 'Road 30, Villa 55, New Zinj',
    tel: '+973 17 276 200',
    telHref: 'tel:+97317276200',
    fax: '+973 17 275 200',
    email: 'nawal@nawalsince1989.com',
    emailHref: 'mailto:nawal@nawalsince1989.com',
  },
  founderQuote:
    'Creative innovation and continuous development, combined with our tradition and know-how are the key to our success.',
  copyright: 'Copyright 2015 Nawal Flowers. Powered by Explore Bahrain',
};

export const CATEGORIES: Record<CategoryId, CategoryInfo> = {
  flowers: {
    id: 'flowers',
    title: 'Artistic Flowers',
    shortTitle: 'Flowers',
    tagline: 'Designing Flower arrangements is an unlimited world.',
    description:
      'The hallmark of luxurious flowers since 1989. Each and every flower arrangement is hand-crafted and individually styled while introducing fresh ideas and new design.',
    bannerIcon: '/assets/nawal/banner01.png',
    coverImage: '/assets/nawal/flower_08.jpg',
  },
  chocolates: {
    id: 'chocolates',
    title: 'Exquisite Chocolates',
    shortTitle: 'Chocolates',
    tagline: 'Chocolate makes us all happy.',
    description:
      'More nuanced chocolate truffles: loved, melted, formed and finished in France — for chocoholics only! The classic chocolate collection, popular since many years, with roasted nuts, pistachio and caramel. Delicious dragees in a myriad of aromas and natural fillings. Sensational truffles and chocolates with Northern deep forest berries and flower petals is our latest addition.',
    bannerIcon: '/assets/nawal/banner02.png',
    coverImage: '/assets/nawal/chocolate_01.jpg',
  },
  food: {
    id: 'food',
    title: 'Sensual Food',
    shortTitle: 'Sensual Food',
    tagline: 'Experience a voyage of worldly flavours.',
    description:
      'A tranquil place on the 1st floor to experience and enjoy natural flavours. Exclusive tea creations by Dammann Frères Paris, precious coffee beans from an artisan roastery in Venice, rare coffee from Jamaica Blue Mountain, Hawaii and St. Helena. Delicacies in chocolate, pastries and fine food with unique floral aromas.',
    coverImage: '/assets/nawal/food_01.jpg',
  },
  homedecor: {
    id: 'homedecor',
    title: 'Home Decor',
    shortTitle: 'Home Decor',
    tagline: 'We love beautiful things.',
    description:
      'Sourced in various countries to beautify your home. Our collection of vases and home decor ranges from classic to modern and from opulent to minimalistic. Fine selection of serving trays and for special moments silver and gold-plated table accessories and trays.',
    bannerIcon: '/assets/nawal/banner04.png',
    coverImage: '/assets/nawal/decor_01.jpg',
  },
  gifts: {
    id: 'gifts',
    title: 'Gifts & Giveaways',
    shortTitle: 'Gifts',
    tagline: 'A perfectly presented gift is more valuable.',
    description:
      'Whatever the occasion, your gifts are excellently wrapped and beautifully decorated. From giveaways to corporate gifts, we have custom-made ideas and exclusive novelties.',
    bannerIcon: '/assets/nawal/banner03.png',
    coverImage: '/assets/nawal/flower_10.jpg',
    emptyNotice:
      'Our original Gifts & Giveaways archive is available on request — reach out for custom wrapping, giveaways, and corporate gift concepts.',
  },
  events: {
    id: 'events',
    title: 'Event Management & Design',
    shortTitle: 'Events',
    tagline: 'Our event services are above & beyond.',
    description:
      'Regardless of the complexity, your event is carefully planned, designed and set up with professionalism and specific attention to every detail. A holistic approach including all dimensions and all senses. We make sure the design suits the location and event, independent of whether you are hosting a corporate or private event. We handle aesthetics believing that all elements of a successful event need to be well thought out, designed and combined to highlight one’s desires.',
    coverImage: '/assets/nawal/slide01.jpg',
    emptyNotice:
      'Our Event Management & Design portfolio is shared privately upon consultation — enquire below for corporate and private celebrations.',
  },
};

export const MILESTONES: Milestone[] = [
  {
    year: '1989',
    label: 'Opening of the first store',
    detail: '1989 — Opening of the first store',
  },
  {
    year: '2000',
    label: "Bahrain Businesswomen's Society",
    detail: "2000 — Member of the Bahrain Businesswomen's society",
  },
  {
    year: '2007',
    label: 'The White House Mentoring',
    detail:
      '2007 — Selected participant to The White House, Washington DC, US mentoring program for leading businesswomen',
  },
  {
    year: '2010',
    label: 'MBR Business Award',
    detail: '2010 — Sheikh Mohamed Bin Rashid Al Maktoum Business Award',
  },
  {
    year: '2015',
    label: 'New store concept revealed',
    detail: '2015 — New store concept revealed',
  },
];

export const QUOTE_SLIDES: QuoteSlide[] = [
  {
    kicker: 'FOUNDER’S PHILOSOPHY',
    quote:
      '“Creative innovation and continuous development, combined with our tradition and know-how are the key to our success.”',
    attribution: 'Nawal Al Sabbagh',
  },
  {
    kicker: 'ARTISTIC FLOWERS',
    quote:
      '“The hallmark of luxurious flowers since 1989, each and every flower arrangement is hand-crafted and individually styled.”',
    attribution: 'Nawal Flowers · Bahrain',
  },
  {
    kicker: 'EXQUISITE CHOCOLATES',
    quote:
      '“More nuanced chocolate truffles: loved, melted, formed and finished in France — for chocoholics only.”',
    attribution: 'Classic & Truffle Collection',
  },
  {
    kicker: 'SENSUAL FOOD · 1ST FLOOR',
    quote:
      '“Exclusive tea creations by Dammann Frères Paris and precious coffee beans from an artisan roastery in Venice.”',
    attribution: 'Nawal Sensual Food',
  },
  {
    kicker: 'EVENT MANAGEMENT & DESIGN',
    quote:
      '“A holistic approach including all dimensions and all senses — designed for corporate and private events.”',
    attribution: 'Nawal Events',
  },
];

export const FLOWER_ITEMS: ProductItem[] = [
  {
    id: 'flower-02',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Lavender Rose & Hydrangea',
    subtitle: 'Hand-crafted arrangement',
    image: '/src/assets/images/nawal_lavender_hd_1798462467753.jpg',
    featuredTag: 'Signature',
  },
  {
    id: 'flower-08',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Coral Rose Sculpture',
    subtitle: 'Architectural stem styling',
    image: '/assets/nawal/flower_08.jpg',
  },
  {
    id: 'flower-12',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Blush & Violet Hydrangea',
    subtitle: 'Glass cylinder arrangement',
    image: '/src/assets/images/nawal_hydrangea_hd_1798462467926.jpg',
  },
  {
    id: 'flower-05',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Ivory Candelabra Centerpiece',
    subtitle: 'Grand event floral',
    image: '/src/assets/images/nawal_candelabra_hd_1798462468826.jpg',
    featuredTag: 'Classic',
  },
  {
    id: 'flower-15',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Cerise Rose & Orchid Bowl',
    subtitle: 'Ceramic vessel styling',
    image: '/assets/nawal/flower_15.jpg',
  },
  {
    id: 'flower-14',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Sculptural Vessel Bloom',
    subtitle: 'Roses, hydrangea & orchids',
    image: '/assets/nawal/flower_14.jpg',
  },
  {
    id: 'flower-06',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Pink Rose & Hydrangea Dome',
    subtitle: 'Bespoke table centerpiece',
    image: '/assets/nawal/flower_06.jpg',
  },
  {
    id: 'flower-10',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Gift Box & Floral Pairing',
    subtitle: 'Roses with satin-wrapped gifts',
    image: '/assets/nawal/flower_10.jpg',
  },
  {
    id: 'flower-19',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'White Orchid Floral Wall',
    subtitle: 'Private reception backdrop',
    image: '/assets/nawal/flower_19.jpg',
  },
  {
    id: 'flower-03',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Candlelit Floral Tier',
    subtitle: 'Evening celebration piece',
    image: '/assets/nawal/flower_03.jpg',
  },
  {
    id: 'flower-01',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Botanical Study I',
    subtitle: 'Artistic Flowers archive',
    image: '/assets/nawal/flower_01.jpg',
  },
  {
    id: 'flower-04',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Artistic Arrangement IV',
    subtitle: 'Artistic Flowers archive',
    image: '/assets/nawal/flower_04.jpg',
  },
  {
    id: 'flower-07',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Artistic Arrangement VII',
    subtitle: 'Artistic Flowers archive',
    image: '/assets/nawal/flower_07.jpg',
  },
  {
    id: 'flower-09',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Artistic Arrangement IX',
    subtitle: 'Artistic Flowers archive',
    image: '/assets/nawal/flower_09.jpg',
  },
  {
    id: 'flower-11',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Artistic Arrangement XI',
    subtitle: 'Artistic Flowers archive',
    image: '/assets/nawal/flower_11.jpg',
  },
  {
    id: 'flower-13',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Artistic Arrangement XIII',
    subtitle: 'Artistic Flowers archive',
    image: '/assets/nawal/flower_13.jpg',
  },
  {
    id: 'flower-16',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Artistic Arrangement XVI',
    subtitle: 'Artistic Flowers archive',
    image: '/assets/nawal/flower_16.jpg',
  },
  {
    id: 'flower-17',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Artistic Arrangement XVII',
    subtitle: 'Artistic Flowers archive',
    image: '/assets/nawal/flower_17.jpg',
  },
  {
    id: 'flower-18',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Artistic Arrangement XVIII',
    subtitle: 'Artistic Flowers archive',
    image: '/assets/nawal/flower_18.jpg',
  },
  {
    id: 'flower-20',
    category: 'flowers',
    categoryLabel: 'Artistic Flowers',
    title: 'Artistic Arrangement XX',
    subtitle: 'Artistic Flowers archive',
    image: '/assets/nawal/flower_20.jpg',
  },
];

export const CHOCOLATE_ITEMS: ProductItem[] = [
  {
    id: 'choc-01',
    category: 'chocolates',
    categoryLabel: 'Exquisite Chocolates',
    title: 'Classic Assortment',
    subtitle: 'Chocolates',
    image: '/assets/nawal/chocolate_01.jpg',
    featuredTag: 'French',
  },
  {
    id: 'choc-02',
    category: 'chocolates',
    categoryLabel: 'Exquisite Chocolates',
    title: 'Signature Gift Packaging',
    subtitle: 'Chocolates',
    image: '/src/assets/images/nawal_packaging_hd_1798462466245.jpg',
  },
  {
    id: 'choc-03',
    category: 'chocolates',
    categoryLabel: 'Exquisite Chocolates',
    title: 'Celebration Presentation Tray',
    subtitle: 'Chocolates',
    image: '/src/assets/images/nawal_choc_tray_hd_1798462469059.jpg',
  },
  {
    id: 'choc-04',
    category: 'chocolates',
    categoryLabel: 'Exquisite Chocolates',
    title: 'Orchid & Gold Chocolate Tray',
    subtitle: 'Chocolates',
    image: '/assets/nawal/chocolate_04.jpg',
  },
];

export const FOOD_ITEMS: ProductItem[] = [
  {
    id: 'food-01',
    category: 'food',
    categoryLabel: 'Sensual Food',
    title: 'Citrus & Walnut Salad',
    subtitle: '1st Floor Lounge',
    image: '/assets/nawal/food_01.jpg',
  },
  {
    id: 'food-02',
    category: 'food',
    categoryLabel: 'Sensual Food',
    title: 'Artisan Bread & Fine Food',
    subtitle: '1st Floor Lounge',
    image: '/assets/nawal/food_02.jpg',
  },
];

export const DECOR_ITEMS: ProductItem[] = [
  {
    id: 'decor-01',
    category: 'homedecor',
    categoryLabel: 'Home Decor',
    title: 'White Ceramic Sculptures',
    subtitle: 'Home Decor',
    image: '/assets/nawal/decor_01.jpg',
  },
  {
    id: 'decor-02',
    category: 'homedecor',
    categoryLabel: 'Home Decor',
    title: 'Candlelit Glass Cylinders',
    subtitle: 'Home Decor',
    image: '/src/assets/images/nawal_candles_hd_1798462468864.jpg',
    featuredTag: 'Evening',
  },
  {
    id: 'decor-03',
    category: 'homedecor',
    categoryLabel: 'Home Decor',
    title: 'Colourful Vases & Accents',
    subtitle: 'Home Decor',
    image: '/assets/nawal/decor_03.jpg',
  },
  {
    id: 'decor-04',
    category: 'homedecor',
    categoryLabel: 'Home Decor',
    title: 'Candelabra & Pedestal Urn',
    subtitle: 'Home Decor',
    image: '/assets/nawal/decor_04.jpg',
  },
  {
    id: 'decor-05',
    category: 'homedecor',
    categoryLabel: 'Home Decor',
    title: 'Celebration Favours',
    subtitle: 'Home Decor & Giveaways',
    image: '/assets/nawal/decor_05.jpg',
  },
];

export const SECONDARY_COLLECTION_ITEMS: ProductItem[] = [
  ...CHOCOLATE_ITEMS,
  ...DECOR_ITEMS,
  ...FOOD_ITEMS,
];

export const ALL_ITEMS: ProductItem[] = [
  ...FLOWER_ITEMS,
  ...CHOCOLATE_ITEMS,
  ...FOOD_ITEMS,
  ...DECOR_ITEMS,
];
