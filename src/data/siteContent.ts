import type { MediaAssetKey } from '../assets';

export const brandInfo = {
  name: 'WOX Lubricants',
  tagline: 'Performance for Every Ride',
  pillars: ['Power', 'Protection', 'Performance'] as const,
  personality: ['Bold', 'Dynamic', 'Dependable', 'Rider-first'] as const,
} as const;

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export const navigationLinks: NavItem[] = [
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Products', href: '#products', sectionId: 'products' },
  { label: 'Technology', href: '#why-wox', sectionId: 'why-wox' },
  { label: 'Applications', href: '#solutions', sectionId: 'solutions' },
  { label: 'Distributors', href: '#distributors', sectionId: 'distributors' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

export interface PillarItem {
  number: string;
  title: string;
  tagline: string;
  description: string;
  imageKey: MediaAssetKey;
  accentHex: string;
}

export const brandPillars: PillarItem[] = [
  {
    number: '01',
    title: 'Power',
    tagline: 'Strong, responsive engine performance.',
    description:
      'Formulated around the demands of modern four-stroke riding, delivering bold throttle feel and consistent mechanical response mile after mile.',
    imageKey: 'pillarPower',
    accentHex: '#D91E2A',
  },
  {
    number: '02',
    title: 'Protection',
    tagline: 'Lasting defence against wear and heat.',
    description:
      'Engineered to shield critical engine components under demanding thermal loads, preserving internal cleanliness and dependability.',
    imageKey: 'pillarProtection',
    accentHex: '#43101F',
  },
  {
    number: '03',
    title: 'Performance',
    tagline: 'A smoother, longer, better ride.',
    description:
      'A balanced, rider-first approach that brings smoothness to daily commutes and confidence to open-road journeys.',
    imageKey: 'pillarPerformance',
    accentHex: '#1B4FA8',
  },
];

export interface ProductPreview {
  id: 'x1' | 'x2';
  shortCode: 'X1' | 'X2';
  name: string;
  viscosity: string;
  type: string;
  packSize: string;
  identityLabel: string;
  theme: 'maroon' | 'blue';
  imageKey: MediaAssetKey;
  summary: string;
  sampleNote: string;
}

/**
 * Product details match the official WOX Brand Identity Portfolio (page 9)
 * packaging examples. No unverified technical claims are added.
 */
export const featuredProducts: ProductPreview[] = [
  {
    id: 'x1',
    shortCode: 'X1',
    name: 'WOX X1 4T',
    viscosity: '10W-30',
    type: 'Synthetic Blend',
    packSize: '800 mL',
    identityLabel: 'Maroon Packaging Identity',
    theme: 'maroon',
    imageKey: 'productX1',
    summary:
      'Anchored in signature WOX Maroon with Power Red highlights — built for immediate visual distinction on the shelf and strong presence across every touchpoint.',
    sampleNote:
      'Temporary unbranded studio bottle mockup shown. Official WOX X1 4T packaging photography will replace this asset in Phase 2.',
  },
  {
    id: 'x2',
    shortCode: 'X2',
    name: 'WOX X2 4T',
    viscosity: '20W-40',
    type: 'Synthetic Blend',
    packSize: '1 L',
    identityLabel: 'Blue Packaging Identity',
    theme: 'blue',
    imageKey: 'productX2',
    summary:
      'Distinguished by the dedicated Ride Blue visual system — engineered for clear range separation and instant rider recognition.',
    sampleNote:
      'Temporary unbranded studio bottle mockup shown. Official WOX X2 4T packaging photography will replace this asset in Phase 2.',
  },
];

export interface WhyWoxValue {
  index: string;
  title: string;
  description: string;
}

export const whyWoxValues: WhyWoxValue[] = [
  {
    index: '01',
    title: 'Power',
    description:
      'Built for riders who expect confident acceleration and poised mechanical energy on every stretch of road.',
  },
  {
    index: '02',
    title: 'Protection',
    description:
      'Focused on shielding hard-working engines from everyday friction, thermal stress, and demanding riding conditions.',
  },
  {
    index: '03',
    title: 'Performance',
    description:
      'Shaped around consistency — delivering a refined, responsive riding feel from ignition to destination.',
  },
  {
    index: '04',
    title: 'Dependability',
    description:
      'Backed by a bold, rider-first ethos and an expanding international operation committed to long-term trust.',
  },
];

export interface MilestoneItem {
  marker: string;
  title: string;
  description: string;
  isCurrent?: boolean;
}

/**
 * Verified company milestones only — no invented dates or unverified locations.
 */
export const companyMilestones: MilestoneItem[] = [
  {
    marker: '2012',
    title: 'UAE Operations Begin',
    description: 'Started operations in the UAE.',
  },
  {
    marker: '2020',
    title: 'Cross-Border Expansion',
    description: 'Expanded UAE–India export and import operations.',
  },
  {
    marker: '2022',
    title: 'India Presence Established',
    description: 'Started operations in Kannur, Kerala, India.',
  },
  {
    marker: 'Growth',
    title: 'Regional Branch Network',
    description: 'Subsequently expanded with branches across Kerala and Bengaluru.',
    isCurrent: true,
  },
];

export interface BusinessSolution {
  id: string;
  number: string;
  title: string;
  description: string;
  imageKey: MediaAssetKey;
  span?: 'wide' | 'standard';
}

export const businessSolutions: BusinessSolution[] = [
  {
    id: 'automotive',
    number: '01',
    title: 'Automotive Lubricants',
    description:
      'Focused lubrication solutions built around motorcycle engine oils and broader automotive requirements.',
    imageKey: 'bizAutomotive',
    span: 'wide',
  },
  {
    id: 'industrial',
    number: '02',
    title: 'Industrial Lubricants',
    description:
      'Dependable lubrication capabilities supporting commercial machinery and operational equipment.',
    imageKey: 'bizIndustrial',
    span: 'standard',
  },
  {
    id: 'private-label',
    number: '03',
    title: 'Private-Label Manufacturing',
    description:
      'Flexible manufacturing partnerships for businesses developing their own branded lubricant ranges.',
    imageKey: 'bizPrivateLabel',
    span: 'standard',
  },
  {
    id: 'packaging',
    number: '04',
    title: 'Customized Packaging Solutions',
    description:
      'Tailored container and packaging options shaped to fit distinct market and brand positioning needs.',
    imageKey: 'bizPackaging',
    span: 'standard',
  },
  {
    id: 'distribution',
    number: '05',
    title: 'Distributor Partnerships',
    description:
      'Collaborative regional and international trade relationships designed for sustained mutual growth.',
    imageKey: 'bizDistribution',
    span: 'wide',
  },
];
