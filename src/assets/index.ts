/**
 * Centralized Media & Brand Asset Registry — WOX Lubricants
 * ---------------------------------------------------------------------------
 * Official uploaded WOX product & campaign photography lives alongside
 * temporary editorial stock visuals so every component references one key.
 *
 * Optional MP4 / WebM brand films:
 *   Place approved looping videos inside `src/assets/videos/` and assign
 *   their imports to `brandVideos` below. Both HeroSection and
 *   MotionShowcaseSection automatically upgrade to native <video> playback
 *   when a source is configured (with the animated motion reel as fallback).
 */

import heroMotorcycle from './images/hero-motorcycle.jpg';
import pillarPower from './images/pillar-power.jpg';
import pillarProtection from './images/pillar-protection.jpg';
import pillarPerformance from './images/pillar-performance.jpg';
import whyWoxEditorial from './images/why-wox-editorial.jpg';
import bizAutomotive from './images/biz-automotive.jpg';
import bizIndustrial from './images/biz-industrial.jpg';
import bizPrivateLabel from './images/biz-private-label.jpg';
import bizPackaging from './images/biz-packaging.jpg';
import bizDistribution from './images/biz-distribution.jpg';

// Official uploaded WOX product & campaign visuals
import woxX1Official from './images/wox-x1-4t-official.jpg';
import woxX2Official from './images/wox-x2-4t-official.jpg';
import woxZ1Official from './images/wox-z1-4t-official.jpg';
import woxZ3Official from './images/wox-z3-4t-official.jpg';
import woxX3Official from './images/wox-x3-petrol-official.jpg';
import woxCampaignHero from './images/wox-campaign-x1-x2-hero.jpg';

// Optional official logo files (drop into src/assets/logo/ and uncomment):
// import logoLight from './logo/wox-logo-light.svg';
// import logoDark from './logo/wox-logo-dark.svg';

export const brandLogos: {
  onDark: string | null;
  onLight: string | null;
  alt: string;
} = {
  onDark: null,
  onLight: null,
  alt: 'WOX Lubricants',
};

/** Optional real MP4/WebM brand film slots — drop files in src/assets/videos/ to activate. */
export const brandVideos: {
  heroLoopMp4: string | null;
  campaignFilmMp4: string | null;
} = {
  heroLoopMp4: null,
  campaignFilmMp4: null,
};

export interface MediaAsset {
  src: string;
  alt: string;
  isTemporary: boolean;
  /** True for official white-background studio bottle cutouts (use object-contain). */
  isStudioCutout?: boolean;
  replaceNote: string;
}

export const mediaAssets: Record<string, MediaAsset> = {
  heroMotorcycle: {
    src: heroMotorcycle,
    alt: 'Sport motorcycle rider leaning on wet dark asphalt at dusk under dramatic red and maroon lighting',
    isTemporary: true,
    replaceNote: 'Temporary campaign hero background (16:9). Replace with approved brand film still.',
  },
  pillarPower: {
    src: pillarPower,
    alt: 'Close-up of machined motorcycle engine cooling fins and exhaust header in dark industrial light',
    isTemporary: true,
    replaceNote: 'Temporary visual for Power pillar (4:3).',
  },
  pillarProtection: {
    src: pillarProtection,
    alt: 'Golden-amber engine lubricant pouring over precision-machined steel gears on a carbon background',
    isTemporary: true,
    replaceNote: 'Temporary visual for Protection pillar (4:3).',
  },
  pillarPerformance: {
    src: pillarPerformance,
    alt: 'Sport motorcycle gliding across a dark mountain highway at twilight',
    isTemporary: true,
    replaceNote: 'Temporary visual for Performance pillar (4:3).',
  },
  productX1: {
    src: woxX1Official,
    alt: 'WOX X1 4T 10W-30 Synthetic Blend 800 mL motorcycle engine oil bottle in maroon packaging',
    isTemporary: false,
    isStudioCutout: true,
    replaceNote: 'Official uploaded WOX X1 4T product photograph.',
  },
  productX2: {
    src: woxX2Official,
    alt: 'WOX X2 4T 20W-40 Synthetic Blend 1 Ltr motorcycle engine oil bottle in ride blue packaging',
    isTemporary: false,
    isStudioCutout: true,
    replaceNote: 'Official uploaded WOX X2 4T product photograph.',
  },
  productZ1: {
    src: woxZ1Official,
    alt: 'WOX Z1 4T 10W-30 Synthetic Blend 1 Ltr motorcycle engine oil bottle in maroon packaging',
    isTemporary: false,
    isStudioCutout: true,
    replaceNote: 'Official uploaded WOX Z1 4T product photograph.',
  },
  productZ3: {
    src: woxZ3Official,
    alt: 'WOX Z3 4T 20W-50 Synthetic Blend 1 Ltr motorcycle engine oil bottle in ride blue packaging',
    isTemporary: false,
    isStudioCutout: true,
    replaceNote: 'Official uploaded WOX Z3 4T product photograph.',
  },
  productX3: {
    src: woxX3Official,
    alt: 'WOX X3 Petrol 15W-50 Synthetic Blend 2.5 L motorcycle engine oil container in blue packaging',
    isTemporary: false,
    isStudioCutout: true,
    replaceNote: 'Official uploaded WOX X3 Petrol 2.5 L product photograph.',
  },
  campaignX1X2: {
    src: woxCampaignHero,
    alt: 'WOX Lubricants X1 4T and X2 4T campaign visual — Performance for Every Ride',
    isTemporary: false,
    replaceNote: 'Official uploaded WOX X1 & X2 campaign visual.',
  },
  whyWoxEditorial: {
    src: whyWoxEditorial,
    alt: 'Motorcycle engineer inspecting an exposed precision engine and clutch assembly in a dark workshop',
    isTemporary: true,
    replaceNote: 'Temporary workshop/engineering editorial photograph (3:4).',
  },
  bizAutomotive: {
    src: bizAutomotive,
    alt: 'Sports motorcycle and open automotive engine block in a dark concrete studio bay',
    isTemporary: true,
    replaceNote: 'Temporary automotive lubricants visual (4:3).',
  },
  bizIndustrial: {
    src: bizIndustrial,
    alt: 'Precision industrial helical steel gears and bearings coated in golden lubricant film',
    isTemporary: true,
    replaceNote: 'Temporary industrial lubricants visual (4:3).',
  },
  bizPrivateLabel: {
    src: bizPrivateLabel,
    alt: 'Automated lubricant bottling line filling rows of unbranded dark matte containers',
    isTemporary: true,
    replaceNote: 'Temporary private-label manufacturing visual (4:3).',
  },
  bizPackaging: {
    src: bizPackaging,
    alt: 'Illustrative unbranded matte maroon, blue, and carbon lubricant containers on dark slate plinths',
    isTemporary: true,
    replaceNote: 'Illustrative custom packaging visual (not official WOX retail products).',
  },
  bizDistribution: {
    src: bizDistribution,
    alt: 'Coastal international container port and highway freight network illuminated at dusk',
    isTemporary: true,
    replaceNote: 'Temporary logistics & global distribution visual (4:3).',
  },
} as const satisfies Record<string, MediaAsset>;

export type MediaAssetKey =
  | 'heroMotorcycle'
  | 'pillarPower'
  | 'pillarProtection'
  | 'pillarPerformance'
  | 'productX1'
  | 'productX2'
  | 'productZ1'
  | 'productZ3'
  | 'productX3'
  | 'campaignX1X2'
  | 'whyWoxEditorial'
  | 'bizAutomotive'
  | 'bizIndustrial'
  | 'bizPrivateLabel'
  | 'bizPackaging'
  | 'bizDistribution';
