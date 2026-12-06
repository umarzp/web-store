export const WHATSAPP_NUMBER = '918089848792';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const LOGO_DATA_URI = '/assets/helix-logo.webp';
export const APPLE_MARK_URI = '/assets/apple-mark.webp';
export const IPHONE_STAGE1_REAR_URI = '/assets/stage1-aligned.webp';
export const IPHONE_STAGE2_SMOKE_URI = '/assets/stage2-aligned.webp';
export const IPHONE_STAGE2_PLATE_URI = '/assets/stage2-plate.webp';
export const IPHONE_STAGE3_SPECS_URI = '/assets/stage3-aligned.webp';

export interface HeroCallout {
  id: string;
  label: string;
  value: string;
  side: 'left' | 'right';
  topClass: string;
}

export const HERO_CALLOUTS: HeroCallout[] = [
  {
    id: 'camera',
    label: 'Camera',
    value: '48MP Dual Fusion Camera System',
    side: 'right',
    topClass: 'top-[13%]',
  },
  {
    id: 'body',
    label: 'Body',
    value: 'Classic',
    side: 'left',
    topClass: 'top-[21%]',
  },
  {
    id: 'display',
    label: 'Display',
    value: 'OLED, Super Retina XDR',
    side: 'right',
    topClass: 'top-[54%]',
  },
  {
    id: 'processor',
    label: 'Processor',
    value: 'Apple A19 Pro (6-core)',
    side: 'left',
    topClass: 'top-[64%]',
  },
  {
    id: 'weight',
    label: 'Weight',
    value: '233 g',
    side: 'right',
    topClass: 'top-[72%]',
  },
];

export interface TrustPillar {
  id: string;
  title: string;
  description: string;
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'military',
    title: 'Military-grade',
    description: 'Drop-tested cases for every major brand.',
  },
  {
    id: 'glass',
    title: '9H Glass',
    description: 'Scratch-proof guards, fitted perfectly.',
  },
  {
    id: 'charge',
    title: 'Fast charge',
    description: 'Certified cables and chargers.',
  },
  {
    id: 'warranty',
    title: 'Warranty',
    description: 'Written warranty on parts and service.',
  },
];

export type ProductCategory = 'Cases' | 'Screen guards' | 'Chargers' | 'Audio' | 'Power';

export type ProductVisualKind =
  | 'case-pro'
  | 'glass-pro'
  | 'case-shield'
  | 'folio'
  | 'glass-9h'
  | 'privacy-guard'
  | 'charger-65w'
  | 'cable'
  | 'buds'
  | 'powerbank';

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  formattedPrice: string;
  visual: ProductVisualKind;
  note?: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'iphone-18-pro-max-case',
    name: 'iPhone 18 Pro Max Case',
    category: 'Cases',
    price: 899,
    formattedPrice: '₹899',
    visual: 'case-pro',
    note: 'In stock',
  },
  {
    id: 'iphone-18-pro-max-glass',
    name: 'iPhone 18 Pro Max Glass',
    category: 'Screen guards',
    price: 399,
    formattedPrice: '₹399',
    visual: 'glass-pro',
    note: 'Precision fit',
  },
  {
    id: 'shield-case',
    name: 'Shield Case',
    category: 'Cases',
    price: 499,
    formattedPrice: '₹499',
    visual: 'case-shield',
  },
  {
    id: 'leather-folio',
    name: 'Leather Folio',
    category: 'Cases',
    price: 899,
    formattedPrice: '₹899',
    visual: 'folio',
  },
  {
    id: '9h-tempered-glass',
    name: '9H Tempered Glass',
    category: 'Screen guards',
    price: 249,
    formattedPrice: '₹249',
    visual: 'glass-9h',
  },
  {
    id: 'privacy-guard',
    name: 'Privacy Guard',
    category: 'Screen guards',
    price: 399,
    formattedPrice: '₹399',
    visual: 'privacy-guard',
  },
  {
    id: '65w-fast-charger',
    name: '65W Fast Charger',
    category: 'Chargers',
    price: 1299,
    formattedPrice: '₹1,299',
    visual: 'charger-65w',
  },
  {
    id: 'braided-cable',
    name: 'Braided Cable',
    category: 'Chargers',
    price: 349,
    formattedPrice: '₹349',
    visual: 'cable',
  },
  {
    id: 'wireless-buds',
    name: 'Wireless Buds',
    category: 'Audio',
    price: 1999,
    formattedPrice: '₹1,999',
    visual: 'buds',
  },
  {
    id: 'power-bank-20000',
    name: '20000 mAh Power Bank',
    category: 'Power',
    price: 1799,
    formattedPrice: '₹1,799',
    visual: 'powerbank',
  },
];

export const REPAIR_STEPS = [
  'Share model and issue',
  'Get a quote in minutes',
  'Walk in or request pickup',
  'Collect with warranty',
];

export const REPAIR_ISSUES = [
  'Screen replacement',
  'Battery replacement',
  'Charging port',
  'Water damage',
  'Software issue',
  'Other',
];

export const SERVICE_TYPES = ['Walk-in', 'Pickup request'];
