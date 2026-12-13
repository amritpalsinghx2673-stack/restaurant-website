export type PageView = 'home' | 'specials' | 'viewer';

export type PlatterKey = 'royal' | 'festive' | 'kadhi' | 'sev';

export interface HotspotItem {
  name: string;
  diet: string;
  notes: string;
}

export interface PlatterSpec {
  key: PlatterKey;
  shortLabel: string;
  title: string;
  tag: string;
  price: number;
  img: string;
  fallbackImg: string;
  desc: string;
  c1: string;
  c2: string;
  hotspots: [HotspotItem, HotspotItem, HotspotItem];
}

export interface MenuItem {
  id: string;
  category: 'thali' | 'curry' | 'drink';
  title: string;
  price: number;
  description: string;
  metaLabel: string;
  metaTone?: 'tertiary' | 'secondary' | 'primary';
  img: string;
  fallbackImg: string;
  alt: string;
  isDrinkContain?: boolean;
}

export interface SpecialItem {
  id: string;
  filter: 'platters' | 'bowls' | 'pairings';
  title: string;
  price?: number;
  description: string;
  metaLabel: string;
  metaTone?: 'tertiary' | 'secondary' | 'primary';
  img: string;
  fallbackImg: string;
  alt: string;
  isDrinkContain?: boolean;
  isCounterBooking?: boolean;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export const IMAGES = {
  royalThali: {
    primary:
      'https://lh3.googleusercontent.com/aida/ALJJyrB5mgdKzu6-r1_KsiUiO6RJalOZYqG1cWlt2EYQv99hejX707akfYIdrcUVNteIR6QcOO2FVwdVeGaUBLDeM64I1BYzzI2vpaCQrTZBur9bFIxusMo56hUhlYLBSeJMdxWwOmSE-UOWcd4YiG1zpZRb52BQ4KLq-yYm_RRnaWvvTxvJZCxvHIepoAxnUh5XM69D7NvTWihbCV9Gg0ym1UpvBDD_8HLLM0U_II0Eth1sn7hgYWfmTTDyo54p',
    fallback: '/src/assets/images/royal_gujarati_thali_1797147021293.jpg',
  },
  festiveThali: {
    primary:
      'https://lh3.googleusercontent.com/aida/ALJJyrB9OdyFgKjUhZmBXz2RKmNPZf018_INO__rKePEreLf72J7TEPFxXq4UCVTMMItvB7yOvE4_pQBfr9nFB8JUcif50Wo1mFjgaEIO6WsLhTlP3gi2o2SNLj1GV4JEb-Vfqv5_cFHwLFOFwxWkqdifk4baQANSvd3bqvdP3CRCJ5C-5fRGH6k28lX4igMNOTwPxNyOsiueSaKuGDcsMPyUA4q3HOQpKsRmYGogZUlTFwc_1Xh_EHaBHj1OW9s',
    fallback: '/src/assets/images/festive_saffron_thali_1797147021102.jpg',
  },
  kadhiThali: {
    primary:
      'https://lh3.googleusercontent.com/aida/ALJJyrDcFFyk8VswhvjIKG7-2npU9qRG2dYVOxFsRA61lt-ePNjs89p_98QPXJGISCJbKazdEU1BcKNJS8hyfSgnF7uKjfBJHdsZpyT6sRmVofdbIflEQ4IGj04pt2vlxAsYTbcNhUaxXK0GILT8lMM_tLRzR0742x5j5Cj9JD31N8ukvbHfa8tjeTolyaVfSE86NUB1Twfa371jALbPK6szRaT3aiNwJzmnYojeJs-Lp8JdzYkFRlzi6Nk5R7m1',
    fallback: '/src/assets/images/kadhi_basmati_thali_1797147022716.jpg',
  },
  sevTametaPlatter: {
    primary:
      'https://lh3.googleusercontent.com/aida/ALJJyrD7YuOd_-b5Ht5gndtD6b5XI4OFGLVwkVyCi6pfSEmZNOeu34m1GWvLTV1z3CwhAKIhGPvYpYx7IBBsk-pSDAb_PERU5ecdmX7G2K29ICGrWJyKdYQyYcjG5UE7KFFZAcRuzDuN8p5hj2kFerQ565dgLHW71NbITbaNk_gSWkte2JRF4yUIBYILAawqQ58kITScKUm8iPKthCL_WAL611Gn7fNYR8MkLy7k53ZSGVj0Dnilu8yzW2G749HZ',
    fallback: '/src/assets/images/sev_tameta_curry_1797147021139.jpg',
  },
  sevTametaBowl: {
    primary:
      'https://lh3.googleusercontent.com/aida/ALJJyrCTVKiiudSlO8eLi3yfH4XweF9OutUkOgimNEaBqsRxKaEfxjyMrDXGB20kCHqUJBdAf38vFE9hd3Im5JbWbhJD-wMqQd-tYVyiqI46QEvGdc_iuIgFdEnkhwjhH2UzA11PtyfS38RL6l6c-ZwgqwC25BmLpGY1Gnlb2wGsYpHNNhUtDk6r6cb3EDHaLomP73I5hqORNPdNn_nWAKObfVawOjV6JvNIcOLL9TPNgevOVo89CdrEWXVVXMLH',
    fallback: '/src/assets/images/sev_tameta_curry_1797147021139.jpg',
  },
  mangoLassi: {
    primary:
      'https://lh3.googleusercontent.com/aida/ALJJyrBuYh6v-c3jd0UojLq-qGQG6uaNQp1dOoFhRmJdF8Ttc7zczwXJdeuBgJuwD71mOV0287u01MG3TwlJnd3QQXXzGqVxUAsaPkZUX19-PoCPOONn7tNeW1hNs_Fzw73WgQnqRMS68HcU-cUF0gBeYHm-jK9JK46P27i-NdW215SDZOEyrdnHTdS1QxCNQI1_2Kc8Qm6Z4BEYVADObSjRzzVQ7s-tdqhIgQCn3bQn5-tSzQcXOtC95q4sMd4',
    fallback: '/src/assets/images/saffron_mango_lassi_1797147022164.jpg',
  },
  spicedChaas: {
    primary:
      'https://lh3.googleusercontent.com/aida/ALJJyrCgckWTN5p2i9-OYmNOfjcq9riP8O8D7Q1DPtl3pvizRmYzvU3kNUtSHXd-ZBSZvjAv_X6QqNX-gbVvYTY3rgHjldNmlWJtzGUkW-tKGGroz0O13jlG4i95MGuHExP13GRu3ru5mKgVbljjm3FCI9ttikK9H61zmzkAJx-qDtfkaZluLiHejH7ZoB7RHQU6DrxWiNJPLq6kjFew-eYQElNz5-c0KNqY2SDc9nfu2G85Ncjf8EeBY20HIKL0',
    fallback: '/src/assets/images/saffron_mango_lassi_1797147022164.jpg',
  },
  brickExterior: {
    primary:
      'https://lh3.googleusercontent.com/aida/ALJJyrDgsjrSABewbFJcx0ilClkA-IXgzFUYwL5rdFF9mqqyiFCRb06UIg2a9YAlmB_pGgX92KPqCSundG5Kbm5VrXFknrt6pmCXgSRLI1KNcZSVW4mzB2L3GI40_GH7wXDWnMuSmpsHm1im9T-UltOSJFgjzxIo5X8eidZu0f-_j7XB1mddXJNE-_XLJjEFkskjyNbusLxhS2pyOp-7ZyMFC9PXwvP7XGVQ6ji6uU3dMHj-9v7enmEOrQY1bLY',
    fallback: '/src/assets/images/arch_bistro_dining_room_1797147023883.jpg',
  },
  diningInterior: {
    primary:
      'https://lh3.googleusercontent.com/aida/ALJJyrBNwQtNAGpkxabcAwnXlAwlJgHD9qQruMT8RW7-NhQZph5Z_EAQQRzv1BlmmFywimJZvXVP38ij-a9dviluV7cQmMqR1F8G52nzrapJYgw6fBxcWldCGVApeOblYN8p_XfkGJ17CxAiD7vRhSLGlQnjxEH6m8-FLhQOK2sNNDlXbfAjVKvBI5NDWQtLXRXsb945HBz6uyXfmAfqyMtRY-DFLPTlw5fwOW-m_QKbYB2WRVeNmDjFCqVz2lTh',
    fallback: '/src/assets/images/arch_bistro_dining_room_1797147023883.jpg',
  },
};

export const PLATTERS: Record<PlatterKey, PlatterSpec> = {
  royal: {
    key: 'royal',
    shortLabel: 'Royal Thali',
    title: 'Royal Gujarati Thali',
    tag: '12-Bowl Feast',
    price: 28.0,
    img: IMAGES.royalThali.primary,
    fallbackImg: IMAGES.royalThali.fallback,
    desc: 'Our signature hammered-steel platter featuring paneer makhani, yellow dal tadka, spiced chana, aloo gobi, boondi raita, mint chutney, phulka rotis, poori, papad, and warm gulab jamun.',
    c1: 'Paneer Makhani',
    c2: 'Warm Gulab Jamun',
    hotspots: [
      {
        name: 'Paneer Makhani',
        diet: 'Vegetarian · Mild',
        notes: 'Charred cottage cheese simmered in velvet heirloom tomato, butter, and kasuri methi gravy.',
      },
      {
        name: 'Warm Gulab Jamun',
        diet: 'House Dessert',
        notes: 'Cardamom-scented milk dumplings steeped in rosewater saffron syrup.',
      },
      {
        name: 'Boondi Raita & Mint Chutney',
        diet: 'Cooling Side',
        notes: 'Whisked yogurt with crisp gram-flour pearls, roasted cumin, and fresh garden mint.',
      },
    ],
  },
  festive: {
    key: 'festive',
    shortLabel: 'Festive Saffron',
    title: 'Festive Saffron Thali',
    tag: 'Chef Special',
    price: 32.0,
    img: IMAGES.festiveThali.primary,
    fallbackImg: IMAGES.festiveThali.fallback,
    desc: 'Celebratory thali centered on cashew-saffron pulao, palak paneer, pink beetroot raita, tangy kadhi, crisp pooris, and warm pistachio halwa.',
    c1: 'Beetroot Raita',
    c2: 'Saffron Halwa',
    hotspots: [
      {
        name: 'Beetroot Mint Raita',
        diet: 'Vegetarian · Fresh',
        notes: 'Ruby-tinted yogurt folded with grated roasted beets, toasted cumin, and mint.',
      },
      {
        name: 'Cashew Saffron Pulao',
        diet: 'Aromatic Center',
        notes: 'Long-grain basmati infused with Kashmiri saffron, green peas, pomegranate, and roasted cashews.',
      },
      {
        name: 'Saffron Pistachio Halwa',
        diet: 'Warm Dessert',
        notes: 'Slow-toasted semolina pudding finished with ghee, cardamom, and slivered pistachios.',
      },
    ],
  },
  kadhi: {
    key: 'kadhi',
    shortLabel: 'Kadhi & Rice',
    title: 'Kadhi & Basmati Thali',
    tag: 'Gluten-Free · Mild',
    price: 18.0,
    img: IMAGES.kadhiThali.primary,
    fallbackImg: IMAGES.kadhiThali.fallback,
    desc: 'Silky yogurt and gram-flour kadhi tempered with curry leaves, mustard seeds, and whole dried red chilies alongside fragrant aged basmati rice.',
    c1: 'Tempered Kadhi',
    c2: 'Aged Basmati',
    hotspots: [
      {
        name: 'Tempered Gujarati Kadhi',
        diet: 'Gluten-Free · Mild',
        notes: 'Tangy yogurt broth whisked with besan, tempered in ghee with mustard seeds and curry leaves.',
      },
      {
        name: 'Cilantro Basmati Rice',
        diet: 'Steamed Grain',
        notes: 'Fluffy aged basmati rice garnished with fresh chopped coriander.',
      },
      {
        name: 'Whole Dried Chilies',
        diet: 'Aromatic Tadka',
        notes: 'Crisp-blistered red chilies adding gentle smoky warmth without overpowering heat.',
      },
    ],
  },
  sev: {
    key: 'sev',
    shortLabel: 'Sev Tameta',
    title: 'Sev Tameta Curry Bowl',
    tag: 'Medium Spice',
    price: 16.0,
    img: IMAGES.sevTametaPlatter.primary,
    fallbackImg: IMAGES.sevTametaPlatter.fallback,
    desc: 'Sweet-tangy heirloom tomato curry topped generously with crisp gram-flour sev and fresh cilantro.',
    c1: 'Crispy Besan Sev',
    c2: 'Heirloom Tomato',
    hotspots: [
      {
        name: 'Crispy Besan Sev',
        diet: 'Crunchy Topping',
        notes: 'Golden spiced chickpea-flour noodles scattered tableside for contrast.',
      },
      {
        name: 'Heirloom Tomato Gravy',
        diet: 'Vegan · Medium',
        notes: 'Slow-cooked vine tomatoes balanced with jaggery, ginger, and mustard seed tadka.',
      },
      {
        name: 'Fresh Cilantro & Peppers',
        diet: 'Bright Finish',
        notes: 'Hand-torn coriander leaves and diced green chilies for crisp herbal aroma.',
      },
    ],
  },
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'royal-thali',
    category: 'thali',
    title: 'Royal Gujarati Thali',
    price: 28.0,
    description:
      'Twelve seasonal katoris with paneer makhani, dal tadka, boondi raita, phulka rotis, and gulab jamun.',
    metaLabel: 'Vegetarian · Signature',
    metaTone: 'tertiary',
    img: IMAGES.royalThali.primary,
    fallbackImg: IMAGES.royalThali.fallback,
    alt: 'Royal Gujarati Thali',
  },
  {
    id: 'festive-thali',
    category: 'thali',
    title: 'Festive Saffron Thali',
    price: 32.0,
    description:
      'Cashew-saffron pulao, palak paneer, beetroot raita, kadhi, poori, and saffron pistachio halwa.',
    metaLabel: 'Chef Special',
    metaTone: 'tertiary',
    img: IMAGES.festiveThali.primary,
    fallbackImg: IMAGES.festiveThali.fallback,
    alt: 'Festive Saffron Thali',
  },
  {
    id: 'kadhi-thali',
    category: 'thali',
    title: 'Kadhi & Basmati Thali',
    price: 18.0,
    description:
      'Velvety yogurt-gram curry tempered with curry leaves, dried red chilies, and steamed aged basmati rice.',
    metaLabel: 'Gluten-Free · Mild',
    metaTone: 'tertiary',
    img: IMAGES.kadhiThali.primary,
    fallbackImg: IMAGES.kadhiThali.fallback,
    alt: 'Kadhi Curry & Basmati Rice Thali',
  },
  {
    id: 'sev-tameta',
    category: 'curry',
    title: 'Sev Tameta Curry Bowl',
    price: 16.0,
    description:
      'Sweet-tangy heirloom tomato curry finished with crispy besan sev, red onion, fresh lime, and cilantro.',
    metaLabel: 'Medium Spice',
    metaTone: 'secondary',
    img: IMAGES.sevTametaBowl.primary,
    fallbackImg: IMAGES.sevTametaBowl.fallback,
    alt: 'Sev Tameta Curry Bowl',
  },
  {
    id: 'mango-lassi',
    category: 'drink',
    title: 'Saffron Mango Lassi',
    price: 7.5,
    description:
      'Alphonso mango churned with house-cultured yogurt, crushed green pistachios, and Kashmiri saffron threads.',
    metaLabel: 'Craft Drink · Chilled',
    metaTone: 'tertiary',
    img: IMAGES.mangoLassi.primary,
    fallbackImg: IMAGES.mangoLassi.fallback,
    alt: 'Saffron Pistachio Mango Lassi',
    isDrinkContain: true,
  },
  {
    id: 'spiced-chaas',
    category: 'drink',
    title: 'Herbed Spiced Chaas',
    price: 6.0,
    description:
      'Refreshing churned buttermilk seasoned with roasted cumin, mint, cilantro, and black salt.',
    metaLabel: 'Digestif · Savory',
    metaTone: 'tertiary',
    img: IMAGES.spicedChaas.primary,
    fallbackImg: IMAGES.spicedChaas.fallback,
    alt: 'Herbed Spiced Chaas',
    isDrinkContain: true,
  },
];

export const SPECIAL_ITEMS: SpecialItem[] = [
  {
    id: 'royal-thali',
    filter: 'platters',
    title: 'Royal Gujarati Thali',
    price: 28.0,
    description:
      'Twelve seasonal katoris with paneer makhani, dal tadka, phulka rotis, poori, and warm gulab jamun.',
    metaLabel: 'House Classic',
    metaTone: 'tertiary',
    img: IMAGES.royalThali.primary,
    fallbackImg: IMAGES.royalThali.fallback,
    alt: 'Royal Gujarati Thali',
  },
  {
    id: 'kadhi-basmati',
    filter: 'bowls',
    title: 'Tempered Kadhi & Basmati',
    price: 18.0,
    description:
      'Velvety yogurt-gram curry finished tableside with blistered red chilies, mustard seeds, and curry leaves.',
    metaLabel: 'Gluten-Free · Mild',
    metaTone: 'tertiary',
    img: IMAGES.kadhiThali.primary,
    fallbackImg: IMAGES.kadhiThali.fallback,
    alt: 'Tempered Kadhi & Aged Basmati',
  },
  {
    id: 'sev-tameta',
    filter: 'bowls',
    title: 'Heirloom Sev Tameta',
    price: 16.0,
    description:
      'Slow-simmered vine tomatoes with jaggery, crisp gram-flour sev, diced red onion, and fresh lime.',
    metaLabel: 'Medium Spice',
    metaTone: 'secondary',
    img: IMAGES.sevTametaBowl.primary,
    fallbackImg: IMAGES.sevTametaBowl.fallback,
    alt: 'Heirloom Sev Tameta',
  },
  {
    id: 'mango-lassi',
    filter: 'pairings',
    title: 'Saffron Mango Lassi',
    price: 7.5,
    description:
      'Alphonso mango churned with house yogurt, crushed green pistachios, and Kashmiri saffron threads.',
    metaLabel: 'Chilled Pairing',
    metaTone: 'tertiary',
    img: IMAGES.mangoLassi.primary,
    fallbackImg: IMAGES.mangoLassi.fallback,
    alt: 'Saffron Pistachio Mango Lassi',
    isDrinkContain: true,
  },
  {
    id: 'spiced-chaas',
    filter: 'pairings',
    title: 'Herbed Spiced Chaas',
    price: 6.0,
    description:
      'Savory churned buttermilk seasoned with toasted cumin, garden mint, cilantro, and black salt.',
    metaLabel: 'Digestif · Savory',
    metaTone: 'tertiary',
    img: IMAGES.spicedChaas.primary,
    fallbackImg: IMAGES.spicedChaas.fallback,
    alt: 'Herbed Spiced Chaas',
    isDrinkContain: true,
  },
  {
    id: 'copper-counter',
    filter: 'platters',
    title: "Chef's Copper Counter",
    description:
      'Dine front-row by our open copper kitchen with live tadka tempering and warm rotis straight off the tawa.',
    metaLabel: '6 Seats Nightly',
    metaTone: 'primary',
    img: IMAGES.diningInterior.primary,
    fallbackImg: IMAGES.diningInterior.fallback,
    alt: "Chef's Copper Counter at The Arch Bistro",
    isCounterBooking: true,
  },
];
