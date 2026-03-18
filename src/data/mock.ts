export type Tag = "best" | "new" | "seasonal" | "spicy" | "veg" | "popular";

export type Food = {
  id: string;
  collectionSlug: string;
  name: string;
  nameAr: string;
  short: string;
  shortAr: string;
  price: number;
  rating: number;
  tags: Tag[];
  imageKey: string;
};

export type Collection = {
  slug: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  coverEmoji: string; // ✅ fix Moroccan icon here
};

export const collections: Collection[] = [
  {
    slug: "traditional",
    name: "Traditional Moroccan",
    nameAr: "مأكولات مغربية",
    description: "Authentic classics for Ramadan nights.",
    descriptionAr: "أطباق مغربية أصيلة لليالي رمضان.",
    coverEmoji: "🫖", // ✅ better for Moroccan vibe (tea)
  },
  {
    slug: "ramadan",
    name: "Ramadan Specials",
    nameAr: "رمضان",
    description: "Harira, chebakia, sello and more.",
    descriptionAr: "حريرة، شباكية، سلو وأكثر.",
    coverEmoji: "🌙",
  },
  {
    slug: "pizza",
    name: "Pizza & Italian",
    nameAr: "بيتزا",
    description: "Cheesy comfort food — fast & tasty.",
    descriptionAr: "بيتزا لذيذة وسريعة.",
    coverEmoji: "🍕",
  },
  {
    slug: "desserts",
    name: "Desserts & Cakes",
    nameAr: "حلويات",
    description: "Sweet, premium desserts made with love.",
    descriptionAr: "حلويات فاخرة مصنوعة بحب.",
    coverEmoji: "🍰",
  },
];

export const foods: Food[] = [
  // Traditional / Ramadan
  {
    id: "harira",
    collectionSlug: "ramadan",
    name: "Harira",
    nameAr: "حريرة",
    short: "Classic Moroccan soup — perfect at ftour.",
    shortAr: "شوربة مغربية كلاسيكية مثالية للإفطار.",
    price: 25,
    rating: 4.9,
    tags: ["popular", "seasonal", "best"],
    imageKey: "harira",
  },
  {
    id: "chebakia",
    collectionSlug: "ramadan",
    name: "Chebakia",
    nameAr: "شباكية",
    short: "Honey sesame cookies — Ramadan favorite.",
    shortAr: "حلوى بالعسل والزنجلان — مفضلة في رمضان.",
    price: 60,
    rating: 4.8,
    tags: ["popular", "best"],
    imageKey: "chebakia",
  },
  {
    id: "sello",
    collectionSlug: "ramadan",
    name: "Sello",
    nameAr: "سلو",
    short: "Nutty, warm, and rich — premium mix.",
    shortAr: "مغذي ولذيذ — خليط فاخر.",
    price: 75,
    rating: 4.7,
    tags: ["new", "seasonal"],
    imageKey: "sello",
  },

  // Traditional
  {
    id: "bastila",
    collectionSlug: "traditional",
    name: "Bastila",
    nameAr: "بسطيلة",
    short: "Sweet & savory — premium Moroccan pie.",
    shortAr: "حلو ومالح — بسطيلة مغربية فاخرة.",
    price: 120,
    rating: 4.9,
    tags: ["best", "popular"],
    imageKey: "bastila",
  },
  {
    id: "rfissa",
    collectionSlug: "traditional",
    name: "Rfissa",
    nameAr: "رفيسة",
    short: "Chicken & lentils — deeply comforting.",
    shortAr: "دجاج وعدس — طبق شهي ومريح.",
    price: 95,
    rating: 4.8,
    tags: ["popular"],
    imageKey: "rfissa",
  },
  {
    id: "kouskous",
    collectionSlug: "traditional",
    name: "Couscous",
    nameAr: "كسكس",
    short: "Friday classic — veggies + tender meat.",
    shortAr: "كسكس الجمعة — خضر ولحم طري.",
    price: 85,
    rating: 4.7,
    tags: ["best"],
    imageKey: "kouskous",
  },
  {
    id: "tajine",
    collectionSlug: "traditional",
    name: "Tajine Brkouk",
    nameAr: "طاجين برقوق",
    short: "Sweet plum tajine — signature Moroccan taste.",
    shortAr: "طاجين برقوق — مذاق مغربي أصيل.",
    price: 110,
    rating: 4.8,
    tags: ["best", "seasonal"],
    imageKey: "tajineBrkouk",
  },
  {
    id: "kefta",
    collectionSlug: "traditional",
    name: "Kefta",
    nameAr: "كفتة",
    short: "Spiced meatballs — juicy & flavorful.",
    shortAr: "كويرات لحم متبلة — شهية ولذيذة.",
    price: 80,
    rating: 4.6,
    tags: ["spicy", "popular"],
    imageKey: "kefta",
  },

  // Breakfast / sweets
  {
    id: "beghrir",
    collectionSlug: "desserts",
    name: "Beghrir",
    nameAr: "بغرير",
    short: "Moroccan pancakes — honey & butter.",
    shortAr: "بغرير مغربي — عسل وزبدة.",
    price: 35,
    rating: 4.8,
    tags: ["popular", "best"],
    imageKey: "beghrir",
  },
  {
    id: "msemen",
    collectionSlug: "desserts",
    name: "Msemen",
    nameAr: "مسمن",
    short: "Flaky layered flatbread — perfect with tea.",
    shortAr: "مسمن مورق — رائع مع أتاي.",
    price: 30,
    rating: 4.7,
    tags: ["popular"],
    imageKey: "msemen",
  },
  {
    id: "atay",
    collectionSlug: "traditional",
    name: "Moroccan Mint Tea",
    nameAr: "أتاي",
    short: "Fresh mint tea — the Moroccan ritual.",
    shortAr: "أتاي بالنعناع — طقس مغربي أصيل.",
    price: 15,
    rating: 4.9,
    tags: ["best"],
    imageKey: "atay",
  },

  // Pizza / modern
  {
    id: "pizza-maison",
    collectionSlug: "pizza",
    name: "Pizza Maison",
    nameAr: "بيتزا منزلية",
    short: "Crispy crust, rich sauce, premium cheese.",
    shortAr: "عجينة مقرمشة وصلصة غنية وجبن فاخر.",
    price: 80,
    rating: 4.6,
    tags: ["popular", "new"],
    imageKey: "pizza",
  },

  // Cake
  {
    id: "cake-premium",
    collectionSlug: "desserts",
    name: "Chocolate Cake",
    nameAr: "كيك بالشوكولا",
    short: "Soft layers, rich ganache — premium.",
    shortAr: "طبقات طرية وغاناش غني — فاخر.",
    price: 90,
    rating: 4.7,
    tags: ["best"],
    imageKey: "cake",
  },

  // Extra
  {
    id: "djaj-frit",
    collectionSlug: "traditional",
    name: "Djaj Frit",
    nameAr: "دجاج مقلي",
    short: "Golden crispy chicken — family favorite.",
    shortAr: "دجاج مقرمش ذهبي — مفضل للعائلة.",
    price: 75,
    rating: 4.5,
    tags: ["popular"],
    imageKey: "djajFrit",
  },
];
