import { brandInfo } from '../../data/siteContent';

const marqueeItems = [
  'POWER',
  'PROTECTION',
  'PERFORMANCE',
  brandInfo.tagline.toUpperCase(),
];

export function BrandMarquee() {
  const sequence = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden bg-[#43101F] border-y border-[#F6F3F1]/12 py-4 sm:py-5 select-none"
    >
      <div className="wox-marquee-track items-center gap-10 sm:gap-14">
        {sequence.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex items-center gap-10 sm:gap-14 shrink-0"
          >
            <span
              className={`font-display text-[1.15rem] sm:text-[1.4rem] tracking-[0.04em] leading-none whitespace-nowrap ${
                idx % 4 === 3 ? 'text-[#E8B93A]' : 'text-[#F6F3F1]'
              }`}
            >
              {label}
            </span>
            <span className="h-2 w-2 rotate-45 bg-[#D91E2A] shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
