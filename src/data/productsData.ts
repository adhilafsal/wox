import type { MediaAssetKey } from '../assets';

export type ProductCategory = 'Motorcycle' | 'Automotive' | 'Industrial';

export interface ProductSpecItem {
  label: string;
  value: string;
}

export interface ProductRecord {
  slug: string;
  name: string;
  shortCode: string;
  category: ProductCategory;
  /** Distinguishes confirmed official WOX products from upcoming placeholder categories. */
  isPlaceholder: boolean;
  /** Packaging colour identity used for product presentation accents. */
  theme: 'maroon' | 'blue' | 'carbon';
  identityLabel: string;
  viscosity: string | null;
  productType: string | null;
  packSize: string | null;
  /** Optional API / JASO / Tech tags read directly from official uploaded bottle labels. */
  labelTags?: string[];
  imageKey: MediaAssetKey;
  shortDescription: string;
  description: string;
  verifiedSpecs: ProductSpecItem[];
  highlights: string[];
  disclaimer: string;
}

export const PRODUCT_CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Motorcycle',
  'Automotive',
  'Industrial',
];

/**
 * Centralized WOX Lubricants Product Catalog
 * ---------------------------------------------------------------------------
 * Confirmed motorcycle products reflect the exact details printed on the
 * official uploaded WOX bottle photographs. No extra unverified claims added.
 */
export const productsCatalog: ProductRecord[] = [
  {
    slug: 'wox-x1-4t',
    name: 'WOX X1 4T',
    shortCode: 'X1',
    category: 'Motorcycle',
    isPlaceholder: false,
    theme: 'maroon',
    identityLabel: 'Maroon Packaging Identity',
    viscosity: '10W-30',
    productType: 'Synthetic Blend',
    packSize: '800 mL',
    labelTags: ['VHVI tech', 'API SL', 'JASO MA2'],
    imageKey: 'productX1',
    shortDescription:
      'Synthetic blend motorcycle engine oil in signature WOX Maroon packaging with VHVI tech, API SL & JASO MA2.',
    description:
      'WOX X1 4T (10W-30 Synthetic Blend) combines bold maroon packaging identity with clear four-stroke scooter and motorcycle positioning. Engineered around Power, Protection, and Performance — Performance for Every Ride.',
    verifiedSpecs: [
      { label: 'Product Name', value: 'WOX X1 4T' },
      { label: 'Category', value: 'Motorcycle Lubricants' },
      { label: 'Viscosity Grade', value: '10W-30' },
      { label: 'Formulation Type', value: 'Synthetic Blend' },
      { label: 'Technology (per bottle)', value: 'VHVI tech' },
      { label: 'Standards (per bottle)', value: 'API SL · JASO MA2' },
      { label: 'Pack Size', value: '800 mL' },
      { label: 'Packaging Identity', value: 'WOX Maroon (#43101F)' },
    ],
    highlights: [
      'Official WOX Maroon packaging identity (800 mL)',
      'VHVI tech · API SL · JASO MA2 (as printed on bottle)',
      'Built for smooth everyday riding & throttle response',
    ],
    disclaimer:
      'Product details match the official uploaded WOX X1 4T bottle label. Full technical data sheets can be attached when supplied.',
  },
  {
    slug: 'wox-x2-4t',
    name: 'WOX X2 4T',
    shortCode: 'X2',
    category: 'Motorcycle',
    isPlaceholder: false,
    theme: 'blue',
    identityLabel: 'Ride Blue Packaging Identity',
    viscosity: '20W-40',
    productType: 'Synthetic Blend',
    packSize: '1 Ltr',
    labelTags: ['VHVI tech', 'API SL', 'JASO MA2'],
    imageKey: 'productX2',
    shortDescription:
      'Synthetic blend motorcycle engine oil in Ride Blue packaging with VHVI tech, API SL & JASO MA2.',
    description:
      'WOX X2 4T (20W-40 Synthetic Blend) features the dedicated Ride Blue packaging identity for crisp range separation and dependable four-stroke motorcycle lubrication.',
    verifiedSpecs: [
      { label: 'Product Name', value: 'WOX X2 4T' },
      { label: 'Category', value: 'Motorcycle Lubricants' },
      { label: 'Viscosity Grade', value: '20W-40' },
      { label: 'Formulation Type', value: 'Synthetic Blend' },
      { label: 'Technology (per bottle)', value: 'VHVI tech' },
      { label: 'Standards (per bottle)', value: 'API SL · JASO MA2' },
      { label: 'Pack Size', value: '1 Ltr' },
      { label: 'Packaging Identity', value: 'Ride Blue (#1B4FA8)' },
    ],
    highlights: [
      'Official Ride Blue packaging identity (1 Ltr)',
      'VHVI tech · API SL · JASO MA2 (as printed on bottle)',
      'Designed for clear visual range distinction',
    ],
    disclaimer:
      'Product details match the official uploaded WOX X2 4T bottle label. Full technical data sheets can be attached when supplied.',
  },
  {
    slug: 'wox-z1-4t',
    name: 'WOX Z1 4T',
    shortCode: 'Z1',
    category: 'Motorcycle',
    isPlaceholder: false,
    theme: 'maroon',
    identityLabel: 'Maroon Z-Series Identity',
    viscosity: '10W-30',
    productType: 'Synthetic Blend',
    packSize: '1 Ltr',
    labelTags: ['VHVI tech', 'API SN', 'JASO MA2'],
    imageKey: 'productZ1',
    shortDescription:
      'Synthetic blend 10W-30 motorcycle engine oil in 1 Ltr maroon Z-Series packaging with API SN & JASO MA2.',
    description:
      'WOX Z1 4T brings the 10W-30 Synthetic Blend Z-Series formulation in a full 1 Ltr maroon bottle, clearly marked VHVI tech, API SN, and JASO MA2.',
    verifiedSpecs: [
      { label: 'Product Name', value: 'WOX Z1 4T' },
      { label: 'Category', value: 'Motorcycle Lubricants' },
      { label: 'Viscosity Grade', value: '10W-30' },
      { label: 'Formulation Type', value: 'Synthetic Blend' },
      { label: 'Technology (per bottle)', value: 'VHVI tech' },
      { label: 'Standards (per bottle)', value: 'API SN · JASO MA2' },
      { label: 'Pack Size', value: '1 Ltr' },
      { label: 'Packaging Identity', value: 'WOX Maroon (#43101F)' },
    ],
    highlights: [
      'Official 1 Ltr Z-Series maroon bottle',
      'VHVI tech · API SN · JASO MA2 (as printed on bottle)',
      'Rider-first clarity across scooter & bike applications',
    ],
    disclaimer:
      'Product details match the official uploaded WOX Z1 4T bottle label. Full technical data sheets can be attached when supplied.',
  },
  {
    slug: 'wox-z3-4t',
    name: 'WOX Z3 4T',
    shortCode: 'Z3',
    category: 'Motorcycle',
    isPlaceholder: false,
    theme: 'blue',
    identityLabel: 'Blue Z-Series Identity',
    viscosity: '20W-50',
    productType: 'Synthetic Blend',
    packSize: '1 Ltr',
    labelTags: ['VHVI tech', 'API SN', 'JASO MA2'],
    imageKey: 'productZ3',
    shortDescription:
      'Synthetic blend 20W-50 motorcycle engine oil in 1 Ltr blue Z-Series packaging with API SN & JASO MA2.',
    description:
      'WOX Z3 4T pairs the 20W-50 Synthetic Blend Z-Series formulation with Ride Blue 1 Ltr packaging, marked VHVI tech, API SN, and JASO MA2.',
    verifiedSpecs: [
      { label: 'Product Name', value: 'WOX Z3 4T' },
      { label: 'Category', value: 'Motorcycle Lubricants' },
      { label: 'Viscosity Grade', value: '20W-50' },
      { label: 'Formulation Type', value: 'Synthetic Blend' },
      { label: 'Technology (per bottle)', value: 'VHVI tech' },
      { label: 'Standards (per bottle)', value: 'API SN · JASO MA2' },
      { label: 'Pack Size', value: '1 Ltr' },
      { label: 'Packaging Identity', value: 'Ride Blue (#1B4FA8)' },
    ],
    highlights: [
      'Official 1 Ltr Z-Series blue bottle',
      'VHVI tech · API SN · JASO MA2 (as printed on bottle)',
      'Higher-grade 20W-50 synthetic blend formulation',
    ],
    disclaimer:
      'Product details match the official uploaded WOX Z3 4T bottle label. Full technical data sheets can be attached when supplied.',
  },
  {
    slug: 'wox-x3-petrol',
    name: 'WOX X3 PETROL',
    shortCode: 'X3',
    category: 'Motorcycle',
    isPlaceholder: false,
    theme: 'blue',
    identityLabel: '2.5 L Touring Pack Identity',
    viscosity: '15W-50',
    productType: 'Synthetic Blend',
    packSize: '2.5 L',
    labelTags: ['API SM', 'JASO MA2'],
    imageKey: 'productX3',
    shortDescription:
      'Larger-capacity 2.5 L synthetic blend 15W-50 motorcycle engine oil container with API SM & JASO MA2.',
    description:
      'WOX X3 Petrol delivers 15W-50 Synthetic Blend protection in an ergonomic 2.5 L handle container, marked API SM and JASO MA2 for motorcycle applications requiring larger fill volumes.',
    verifiedSpecs: [
      { label: 'Product Name', value: 'WOX X3 PETROL' },
      { label: 'Category', value: 'Motorcycle Lubricants' },
      { label: 'Viscosity Grade', value: '15W-50' },
      { label: 'Formulation Type', value: 'Synthetic Blend' },
      { label: 'Standards (per bottle)', value: 'API SM · JASO MA2' },
      { label: 'Pack Size', value: '2.5 L' },
      { label: 'Packaging Identity', value: 'Ride Blue (#1B4FA8)' },
    ],
    highlights: [
      'Official 2.5 L ergonomic handle jug',
      '15W-50 Synthetic Blend · API SM · JASO MA2',
      'Designed for larger-capacity motorcycle oil changes',
    ],
    disclaimer:
      'Product details match the official uploaded WOX X3 Petrol container label. Full technical data sheets can be attached when supplied.',
  },
  {
    slug: 'automotive-range-placeholder',
    name: 'Automotive Lubricants Range',
    shortCode: 'AUTO',
    category: 'Automotive',
    isPlaceholder: true,
    theme: 'carbon',
    identityLabel: 'Sample Category Placeholder',
    viscosity: null,
    productType: null,
    packSize: null,
    imageKey: 'bizAutomotive',
    shortDescription:
      'Illustrative placeholder slot for future WOX automotive engine oil and vehicle lubricant listings.',
    description:
      'This entry serves as a structured catalog placeholder for the WOX Automotive Lubricants category. Official product names, viscosity grades, pack sizes, and technical specifications will populate this template once confirmed.',
    verifiedSpecs: [
      { label: 'Category', value: 'Automotive Lubricants' },
      { label: 'Listing Status', value: 'Sample Placeholder — Details Pending' },
      { label: 'Product Codes', value: 'To be confirmed' },
      { label: 'Specifications', value: 'To be supplied by WOX' },
    ],
    highlights: [
      'Structured template ready for rapid catalog updates',
      'Zero unverified product claims or certifications',
      'Illustrative studio photography shown',
    ],
    disclaimer:
      'Sample category placeholder only — not a finalized official product SKU. Replace this record in src/data/productsData.ts when automotive product details are supplied.',
  },
  {
    slug: 'industrial-range-placeholder',
    name: 'Industrial Lubricants Range',
    shortCode: 'IND',
    category: 'Industrial',
    isPlaceholder: true,
    theme: 'carbon',
    identityLabel: 'Sample Category Placeholder',
    viscosity: null,
    productType: null,
    packSize: null,
    imageKey: 'bizIndustrial',
    shortDescription:
      'Illustrative placeholder slot for future WOX industrial and commercial equipment lubricant listings.',
    description:
      'This entry serves as a structured catalog placeholder for the WOX Industrial Lubricants category. Official industrial product lines, grades, packaging formats, and application guides will be added here once approved.',
    verifiedSpecs: [
      { label: 'Category', value: 'Industrial Lubricants' },
      { label: 'Listing Status', value: 'Sample Placeholder — Details Pending' },
      { label: 'Product Codes', value: 'To be confirmed' },
      { label: 'Specifications', value: 'To be supplied by WOX' },
    ],
    highlights: [
      'Structured template ready for rapid catalog updates',
      'Zero unverified product claims or certifications',
      'Illustrative industrial photography shown',
    ],
    disclaimer:
      'Sample category placeholder only — not a finalized official product SKU. Replace this record in src/data/productsData.ts when industrial product details are supplied.',
  },
];

export function getProductBySlug(slug: string): ProductRecord | undefined {
  return productsCatalog.find((product) => product.slug === slug);
}
