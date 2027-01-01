export interface ShopQuote {
  id: string;
  shopName: string;
  city: string;
  area: string;
  priceUgx: number;
  verified: boolean;
  freeDelivery: boolean;
  condition: 'New' | 'Used';
}

export interface CompareProduct {
  id: string;
  name: string;
  category: string;
  specs: string;
  quotes: ShopQuote[];
}

export const COMPARE_PRODUCTS: CompareProduct[] = [
  {
    id: 'samsung-a15',
    name: 'Samsung Galaxy A15 5G',
    category: 'Phones',
    specs: '128GB · Unlocked · Local warranty',
    quotes: [
      {
        id: 'q1',
        shopName: 'TechHub UG',
        city: 'Kampala',
        area: 'Kikuubo',
        priceUgx: 685000,
        verified: true,
        freeDelivery: true,
        condition: 'New',
      },
      {
        id: 'q2',
        shopName: 'PhoneWorld',
        city: 'Kampala',
        area: 'Namirembe Road',
        priceUgx: 715000,
        verified: true,
        freeDelivery: false,
        condition: 'New',
      },
      {
        id: 'q3',
        shopName: 'Jinja Mobile Hub',
        city: 'Jinja',
        area: 'Main Street',
        priceUgx: 730000,
        verified: false,
        freeDelivery: false,
        condition: 'New',
      },
      {
        id: 'q4',
        shopName: 'Northern Tech',
        city: 'Gulu',
        area: 'Gulu Main Market',
        priceUgx: 745000,
        verified: true,
        freeDelivery: false,
        condition: 'New',
      },
    ],
  },
  {
    id: 'oraimo-freepods',
    name: 'Oraimo FreePods Pro',
    category: 'Audio',
    specs: 'Active Noise Cancellation · Sealed box',
    quotes: [
      {
        id: 'q5',
        shopName: 'AudioZone',
        city: 'Kampala',
        area: 'Namirembe',
        priceUgx: 85000,
        verified: true,
        freeDelivery: true,
        condition: 'New',
      },
      {
        id: 'q6',
        shopName: 'GadgetZone',
        city: 'Kampala',
        area: 'Wandegeya',
        priceUgx: 92000,
        verified: true,
        freeDelivery: false,
        condition: 'New',
      },
      {
        id: 'q7',
        shopName: 'EastSound Accessories',
        city: 'Mbale',
        area: 'Republic Street',
        priceUgx: 98000,
        verified: false,
        freeDelivery: false,
        condition: 'New',
      },
      {
        id: 'q8',
        shopName: 'Nile Electronics',
        city: 'Jinja',
        area: 'Iganga Road',
        priceUgx: 95000,
        verified: true,
        freeDelivery: false,
        condition: 'New',
      },
    ],
  },
  {
    id: 'tecno-spark-20',
    name: 'Tecno Spark 20 Pro',
    category: 'Phones',
    specs: '256GB · 8GB RAM · Dual SIM',
    quotes: [
      {
        id: 'q9',
        shopName: 'PhoneWorld',
        city: 'Kampala',
        area: 'Namirembe',
        priceUgx: 385000,
        verified: true,
        freeDelivery: false,
        condition: 'New',
      },
      {
        id: 'q10',
        shopName: 'GadgetZone',
        city: 'Kampala',
        area: 'Wandegeya',
        priceUgx: 410000,
        verified: true,
        freeDelivery: true,
        condition: 'New',
      },
      {
        id: 'q11',
        shopName: 'Jinja Mobile Hub',
        city: 'Jinja',
        area: 'Main Street',
        priceUgx: 425000,
        verified: true,
        freeDelivery: false,
        condition: 'New',
      },
      {
        id: 'q12',
        shopName: 'Acholi Telecom',
        city: 'Gulu',
        area: 'Coronation Road',
        priceUgx: 438000,
        verified: false,
        freeDelivery: false,
        condition: 'New',
      },
    ],
  },
];

export const TOWN_FILTERS = ['All Towns', 'Kampala', 'Jinja', 'Gulu', 'Mbale'] as const;

export interface AppScreenPreview {
  id: string;
  label: string;
  title: string;
  summary: string;
  highlights: string[];
  image: string;
  alt: string;
  cropMode: 'framed' | 'full-phone';
}

export const APP_SCREENS: AppScreenPreview[] = [
  {
    id: 'home',
    label: 'Home Feed',
    title: 'Lowest prices near your current town',
    summary:
      'Browse electronics, phones, fashion, home goods, beauty, vehicles, and everyday groceries in UGX. Ugashop automatically surfaces the lowest-priced match near your selected trading centre.',
    highlights: [
      'Instant UGX pricing with free-delivery indicators',
      'Quick category navigation for Phones, Electronics, Fashion, and Home',
      'One-tap save button to track items for travel arrival alerts',
    ],
    image: '/src/assets/ugashop/IMG-20261230-WA0011_1ce773a9.webp',
    alt: 'Ugashop home screen showing Kampala location selector, categories, and Lowest Price Picks grid',
    cropMode: 'framed',
  },
  {
    id: 'search',
    label: 'Price Search',
    title: 'Compare identical products across Ugandan towns',
    summary:
      'Sort every search result by Price Low to High and filter by Kampala, Jinja, Gulu, Mbale, or Mukono. Verified shops carry a blue check mark earned through National ID verification.',
    highlights: [
      'Cross-city compare grouping for equivalent models',
      'Clear LOWEST PRICE callout on the cheapest verified offer',
      'Direct cart add button beside every listing',
    ],
    image: '/src/assets/ugashop/IMG-20261230-WA0012_a0f94347.webp',
    alt: 'Ugashop smartphone search results sorted from lowest price with town filter buttons and verified shop badges',
    cropMode: 'framed',
  },
  {
    id: 'location',
    label: 'Location Picker',
    title: 'Shop down to the market or trading centre',
    summary:
      'Jump straight into Kikuubo, Namirembe, Kawempe, Ntinda, Najjera, Kira, Wandegeya, or Kansanga—or tap GPS to detect where you are right now and switch results automatically.',
    highlights: [
      'Pre-mapped trading centres and downtown markets',
      'GPS current location detection for travelers',
      'Triggers nearby deal alerts when arriving in a new town',
    ],
    image: '/src/assets/ugashop/IMG-20261230-WA0016_03fd34d0.webp',
    alt: 'Ugashop location dropdown listing Kikuubo, Namirembe, Kawempe, Ntinda, Najjera, Kira, and Wandegeya',
    cropMode: 'framed',
  },
  {
    id: 'seller',
    label: 'Seller Verification',
    title: '4-step onboarding that keeps buyers safe',
    summary:
      'Sellers pin their physical shop on the map, upload both sides of their Ugandan National ID, and verify that their MTN MoMo or Airtel Money payout name matches their ID.',
    highlights: [
      'Interactive map pin for physical shop or pickup point',
      'Automatic Ugandan National ID name check',
      'Mobile Money payout name match requirement',
    ],
    image: '/src/assets/ugashop/IMG-20261230-WA0030_e85a9d8b.webp',
    alt: 'Ugashop Become a Seller verification screen showing map pin at Kikuubo, National ID upload, and MTN MoMo name matching',
    cropMode: 'full-phone',
  },
  {
    id: 'auth',
    label: 'Sign Up',
    title: 'Fast account setup with phone or Google',
    summary:
      'Browse as a guest anytime, then create a free account when you want to place orders with Mobile Money, send voice notes to sellers, track deliveries, or open your own shop.',
    highlights: [
      'Guest browsing supported with no forced signup gate',
      'Phone number, Google, Facebook, or Apple sign-in options',
      'Synced saved items and order history across devices',
    ],
    image: '/src/assets/ugashop/IMG-20261230-WA0035_299fe1d2.webp',
    alt: 'Ugashop Create Account screen with phone number signup and social login buttons',
    cropMode: 'framed',
  },
];

export const SELLER_STEPS = [
  {
    number: '01',
    title: 'Shop Info',
    description:
      'Add your shop name, primary categories, and WhatsApp number so nearby buyers can reach you directly.',
  },
  {
    number: '02',
    title: 'Location & National ID',
    description:
      'Drop a map pin at your physical shop or pickup counter and upload clear front and back photos of your Ugandan National ID.',
  },
  {
    number: '03',
    title: 'Mobile Money Match',
    description:
      'Enter your MTN MoMo or Airtel Money payout number. The registered account name must match the name detected on your ID.',
  },
  {
    number: '04',
    title: 'Review & Go Live',
    description:
      'Once approved, your listings display the Verified Shop badge and buyers can browse up to five product photos per item.',
  },
];

export const UGANDA_TOWNS = [
  'Kampala (Kikuubo / Ntinda / Wandegeya)',
  'Jinja',
  'Gulu',
  'Mbale',
  'Mbarara',
  'Entebbe',
  'Mukono',
  'Rubirizi',
  'Lira',
  'Fort Portal',
  'Other town in Uganda',
];

export const ASSETS = {
  logo: '/src/assets/ugashop/IMG-20261230-WA0027_9a0f81d4.webp',
  homeScreen: '/src/assets/ugashop/IMG-20261230-WA0011_1ce773a9.webp',
  searchScreen: '/src/assets/ugashop/IMG-20261230-WA0012_a0f94347.webp',
  locationScreen: '/src/assets/ugashop/IMG-20261230-WA0016_03fd34d0.webp',
  sellerScreen: '/src/assets/ugashop/IMG-20261230-WA0030_e85a9d8b.webp',
  authScreen: '/src/assets/ugashop/IMG-20261230-WA0035_299fe1d2.webp',
  kampalaShopPhoto: '/src/assets/images/kampala_shop_editorial_1798807504616.jpg',
};

export function formatUgx(amount: number): string {
  return `UGX ${amount.toLocaleString('en-US')}`;
}

const APK_DOWNLOAD_URL =
  'https://github.com/billgatesjanuario/Ugashop.apk/releases/download/latest-apk/Ugashop.apk';

export function triggerApkDownload(): void {
  const link = document.createElement('a');
  link.href = APK_DOWNLOAD_URL;
  link.setAttribute('download', 'Ugashop.apk');
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export type ProductCategory = 'All' | 'Phones' | 'Audio & TV' | 'Fashion' | 'Groceries';

export interface FeaturedProduct {
  id: string;
  compareProductId?: string;
  title: string;
  category: Exclude<ProductCategory, 'All'>;
  priceUgx: number;
  oldPriceUgx?: number;
  shopName: string;
  city: string;
  area: string;
  verified: boolean;
  freeDelivery: boolean;
  lowestPrice: boolean;
  image: string;
  alt: string;
}

export const FEATURED_CATEGORIES: ProductCategory[] = [
  'All',
  'Phones',
  'Audio & TV',
  'Fashion',
  'Groceries',
];

export const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    id: 'fp-samsung-a15',
    compareProductId: 'samsung-a15',
    title: 'Samsung Galaxy A15 5G',
    category: 'Phones',
    priceUgx: 685000,
    oldPriceUgx: 745000,
    shopName: 'TechHub UG',
    city: 'Kampala',
    area: 'Kikuubo',
    verified: true,
    freeDelivery: true,
    lowestPrice: true,
    image: '/src/assets/images/product_samsung_a15_1798808848909.jpg',
    alt: 'Dark blue Samsung Galaxy A15 5G smartphone photographed on a warm stone surface',
  },
  {
    id: 'fp-oraimo-freepods',
    compareProductId: 'oraimo-freepods',
    title: 'Oraimo FreePods Pro',
    category: 'Audio & TV',
    priceUgx: 85000,
    oldPriceUgx: 98000,
    shopName: 'AudioZone',
    city: 'Kampala',
    area: 'Namirembe',
    verified: true,
    freeDelivery: true,
    lowestPrice: true,
    image: '/src/assets/images/product_wireless_earbuds_1798808849389.jpg',
    alt: 'Matte white wireless earbuds inside their open charging case',
  },
  {
    id: 'fp-leather-handbag',
    title: 'Ladies Leather Handbag',
    category: 'Fashion',
    priceUgx: 60000,
    oldPriceUgx: 75000,
    shopName: 'Fashion Point',
    city: 'Jinja',
    area: 'Main Street',
    verified: true,
    freeDelivery: false,
    lowestPrice: true,
    image: '/src/assets/images/product_leather_handbag_1798808849888.jpg',
    alt: 'Cognac brown structured leather tote handbag with gold clasps',
  },
  {
    id: 'fp-tecno-spark',
    compareProductId: 'tecno-spark-20',
    title: 'Tecno Spark 20 Pro',
    category: 'Phones',
    priceUgx: 385000,
    oldPriceUgx: 438000,
    shopName: 'PhoneWorld',
    city: 'Kampala',
    area: 'Namirembe',
    verified: true,
    freeDelivery: false,
    lowestPrice: false,
    image: '/src/assets/images/product_tecno_phone_1798808848720.jpg',
    alt: 'Obsidian black modern Android smartphone showing dual metallic camera rings',
  },
  {
    id: 'fp-smart-tv',
    title: '43" Frameless Smart LED TV',
    category: 'Audio & TV',
    priceUgx: 920000,
    oldPriceUgx: 1050000,
    shopName: 'Nile Electronics',
    city: 'Jinja',
    area: 'Iganga Road',
    verified: true,
    freeDelivery: true,
    lowestPrice: true,
    image: '/src/assets/images/product_smart_tv_1798808849953.jpg',
    alt: '43-inch frameless flat-screen LED television displaying a warm golden landscape',
  },
  {
    id: 'fp-rice-5kg',
    title: "Mama's Choice Rice 5kg",
    category: 'Groceries',
    priceUgx: 18500,
    shopName: 'FreshMart',
    city: 'Kampala',
    area: 'Ntinda',
    verified: true,
    freeDelivery: false,
    lowestPrice: true,
    image: '/src/assets/images/product_rice_sack_1798808849186.jpg',
    alt: 'Handcrafted wooden bowl filled with white long-grain rice beside a small burlap sack',
  },
];
