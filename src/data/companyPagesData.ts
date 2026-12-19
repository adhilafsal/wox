import type { MediaAssetKey } from '../assets';

/**
 * Editable Company & Internal Pages Content
 * ---------------------------------------------------------------------------
 * Proposed editorial copy (such as Vision, Mission, and Mission 2030) is
 * clearly isolated here so stakeholders can review and refine it without
 * modifying page components.
 */

export const journeyDetailedMilestones = [
  {
    marker: '2012',
    location: 'United Arab Emirates',
    title: 'Foundations in the UAE',
    description: 'WOX started its operations in the United Arab Emirates.',
    imageKey: 'bizDistribution' as MediaAssetKey,
    accentHex: '#D91E2A',
  },
  {
    marker: '2020',
    location: 'UAE & India',
    title: 'Cross-Border Trade Expansion',
    description:
      'Expanded operations between the UAE and India through export and import activities.',
    imageKey: 'bizPrivateLabel' as MediaAssetKey,
    accentHex: '#E8B93A',
  },
  {
    marker: '2022',
    location: 'Kannur, Kerala, India',
    title: 'India Operations Established',
    description: 'Started operations in Kannur, Kerala.',
    imageKey: 'pillarPerformance' as MediaAssetKey,
    accentHex: '#1B4FA8',
  },
  {
    marker: 'EXPANSION',
    location: 'Kerala & Bengaluru',
    title: 'Growing Regional Presence',
    description:
      'Subsequently expanded with branches across Kerala and Bengaluru.',
    imageKey: 'whyWoxEditorial' as MediaAssetKey,
    accentHex: '#43101F',
  },
];

export const visionMissionContent = {
  notice:
    'Proposed editorial direction — kept centralized and editable for final stakeholder confirmation.',
  vision: {
    label: 'Our Vision',
    statement:
      'To establish WOX as a trusted name in lubrication solutions through quality, reliability and continuous growth.',
  },
  mission: {
    label: 'Our Mission',
    statement:
      'To deliver dependable lubrication solutions, strengthen customer relationships and expand our capabilities through innovation, quality and responsible business development.',
  },
  mission2030: {
    eyebrow: 'Proposed Strategic Direction',
    heading: 'MISSION 2030',
    intro:
      'Looking ahead toward 2030, WOX Lubricants outlines six proposed focus areas to guide long-term growth and brand stewardship.',
    pillars: [
      {
        index: '01',
        title: 'Brand Development',
        description:
          'Building consistent recognition and rider-first brand equity across every market touchpoint.',
      },
      {
        index: '02',
        title: 'Product Portfolio Expansion',
        description:
          'Broadening lubrication offerings thoughtfully across motorcycle, automotive, and industrial needs.',
      },
      {
        index: '03',
        title: 'Stronger Business Partnerships',
        description:
          'Deepening collaborative ties with distributors, retailers, and private-label partners.',
      },
      {
        index: '04',
        title: 'Market Expansion',
        description:
          'Extending regional reach while maintaining dependable supply and operational discipline.',
      },
      {
        index: '05',
        title: 'Customer Trust',
        description:
          'Earning repeat confidence through clear communication, consistency, and service focus.',
      },
      {
        index: '06',
        title: 'Continuous Improvement',
        description:
          'Refining capabilities, processes, and customer experience step by step over time.',
      },
    ],
  },
};

export const technologyTopics = [
  {
    index: '01',
    title: 'The Importance of Lubrication',
    summary: 'Reducing friction where moving metal components meet.',
    body: 'Inside any engine or mechanical assembly, rotating shafts, gears, and sliding surfaces generate continuous friction. Appropriate lubrication creates a supportive film between moving parts so machinery can operate smoothly rather than wearing directly metal-to-metal.',
    imageKey: 'pillarProtection' as MediaAssetKey,
    accentHex: '#43101F',
  },
  {
    index: '02',
    title: 'Engine Performance',
    summary: 'Supporting crisp response and smooth mechanical motion.',
    body: 'When internal surfaces move freely with balanced lubrication, engines maintain smoother mechanical feel across everyday commutes and sustained highway operation. Choosing the right lubricant category for the application helps riders get consistent day-to-day response.',
    imageKey: 'pillarPower' as MediaAssetKey,
    accentHex: '#D91E2A',
  },
  {
    index: '03',
    title: 'Protection Against Wear and Heat',
    summary: 'Helping manage friction and everyday thermal demands.',
    body: 'Engines and industrial systems generate heat as they work. Lubrication plays a vital role in carrying heat away from contact zones while helping defend vital surfaces against routine operational wear under demanding conditions.',
    imageKey: 'bizIndustrial' as MediaAssetKey,
    accentHex: '#E8B93A',
  },
  {
    index: '04',
    title: 'Consistency and Reliability',
    summary: 'Dependable behaviour from routine start-up to sustained use.',
    body: 'Consistent lubrication supports predictable equipment operation over time. For both riders and commercial operators, reliability means matching recommended grades and maintaining disciplined service intervals.',
    imageKey: 'whyWoxEditorial' as MediaAssetKey,
    accentHex: '#1B4FA8',
  },
  {
    index: '05',
    title: 'Quality Commitment',
    summary: 'Honest communication and steady operational focus.',
    body: 'WOX Lubricants is committed to presenting accurate product details and dependable service rather than overstated claims. Verified technical specifications, testing documentation, and official approvals will be published transparently as confirmed.',
    imageKey: 'bizPrivateLabel' as MediaAssetKey,
    accentHex: '#43101F',
  },
];

export const applicationWorlds = [
  {
    id: 'motorcycle',
    index: '01',
    title: 'Motorcycle',
    subtitle: 'Lubrication solutions for motorcycle applications.',
    description:
      'Rooted in our core identity — Power, Protection, and Performance — WOX motorcycle engine oil identities (X1 4T and X2 4T) are built around responsive everyday riding and visual clarity for two-wheeler customers.',
    imageKey: 'heroMotorcycle' as MediaAssetKey,
    theme: 'darkMaroon' as const,
    categoryQuery: 'Motorcycle',
    focusPoints: [
      'Four-stroke motorcycle focus',
      'Signature X1 Maroon & X2 Blue identities',
      'Rider-first brand clarity',
    ],
  },
  {
    id: 'automotive',
    index: '02',
    title: 'Automotive',
    subtitle: 'Lubrication solutions for automotive applications.',
    description:
      'Extending our lubrication expertise across broader automotive requirements, supporting vehicle operators, workshops, and trade partners seeking dependable supply and consistent brand presentation.',
    imageKey: 'bizAutomotive' as MediaAssetKey,
    theme: 'mist' as const,
    categoryQuery: 'Automotive',
    focusPoints: [
      'Broader vehicle lubrication focus',
      'Workshop & trade partner readiness',
      'Expandable catalog architecture',
    ],
  },
  {
    id: 'industrial',
    index: '03',
    title: 'Industrial',
    subtitle: 'Lubrication solutions for industrial requirements.',
    description:
      'Supporting mechanical equipment and commercial operations with lubrication capabilities tailored to steady industrial workflows, dependable handling, and long-term partnership supply.',
    imageKey: 'bizIndustrial' as MediaAssetKey,
    theme: 'carbon' as const,
    categoryQuery: 'Industrial',
    focusPoints: [
      'Commercial & machinery requirements',
      'Structured supply partnerships',
      'Clear, straightforward specification focus',
    ],
  },
];

export const privateLabelSteps = [
  {
    step: '01',
    title: 'Initial Enquiry',
    description:
      'Share your market goals, target lubricant categories, and brand positioning requirements with our team.',
  },
  {
    step: '02',
    title: 'Branding & Packaging Alignment',
    description:
      'Discuss custom branding preferences, container styles, and packaging formats aligned to your business identity.',
  },
  {
    step: '03',
    title: 'Supply Planning',
    description:
      'Align product scope, practical logistics expectations, and partnership terms directly with WOX.',
  },
  {
    step: '04',
    title: 'Ongoing Partnership',
    description:
      'Build a long-term private-label supply relationship designed to support your brand as it grows.',
  },
];

export const aboutPresence = [
  { label: 'Founded Operations', value: 'UAE (2012)' },
  { label: 'Cross-Border Trade', value: 'UAE–India Export & Import (2020)' },
  { label: 'India Operations', value: 'Kannur, Kerala (2022)' },
  { label: 'Branch Expansion', value: 'Across Kerala & Bengaluru' },
];

export const aboutCommitments = [
  {
    index: '01',
    title: 'Rider-First Perspective',
    description:
      'Clear product identities and straightforward messaging shaped around real-world usability.',
  },
  {
    index: '02',
    title: 'Dependable Supply Focus',
    description:
      'Growing regional presence built carefully across the UAE, Kerala, and Bengaluru.',
  },
  {
    index: '03',
    title: 'Partnership Mindset',
    description:
      'Collaborating with distributors, trade customers, and private-label partners for shared long-term progress.',
  },
  {
    index: '04',
    title: 'Honest Brand Stewardship',
    description:
      'Facts plainly said — committed to accuracy, transparency, and steady continuous improvement.',
  },
];
