import { brandLogos } from '../../assets';

interface BrandLogoProps {
  /** Select the approved logo variation based on the underlying surface. */
  variant?: 'onDark' | 'onLight';
  /** Compact height used in navigation or larger scale in footer. */
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const imageHeights: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'h-7 w-auto',
  md: 'h-8 md:h-9 w-auto',
  lg: 'h-10 md:h-11 w-auto',
};

/**
 * BrandLogo preserves clear space and proportions for the official WOX logo asset.
 * When `brandLogos.onDark` / `brandLogos.onLight` are configured in `src/assets/index.ts`,
 * the approved artwork renders untouched. Until then, a plain typographic placeholder
 * is shown — never a redrawn or fabricated emblem.
 */
export function BrandLogo({
  variant = 'onDark',
  size = 'md',
  className = '',
}: BrandLogoProps) {
  const src = variant === 'onDark' ? brandLogos.onDark : brandLogos.onLight;

  if (src) {
    return (
      <span className={`inline-flex items-center p-1 select-none ${className}`}>
        <img
          src={src}
          alt={brandLogos.alt}
          className={`${imageHeights[size]} object-contain`}
          draggable={false}
        />
      </span>
    );
  }

  const textColor = variant === 'onDark' ? 'text-[#F6F3F1]' : 'text-[#16161D]';
  const subColor = variant === 'onDark' ? 'text-[#F6F3F1]/75' : 'text-[#43101F]';
  const wordSize =
    size === 'sm'
      ? 'text-[1.4rem]'
      : size === 'lg'
        ? 'text-[2.15rem]'
        : 'text-[1.7rem] md:text-[1.85rem]';

  return (
    <span
      className={`inline-flex items-baseline gap-2.5 select-none whitespace-nowrap ${className}`}
      aria-label="WOX Lubricants"
    >
      <span className={`font-display ${wordSize} leading-none tracking-[-0.04em] ${textColor}`}>
        WOX
      </span>
      <span
        className={`hidden sm:inline-block h-4 w-[1.5px] bg-[#D91E2A] self-center opacity-90`}
        aria-hidden="true"
      />
      <span
        className={`hidden sm:inline-block font-descriptor text-[0.62rem] tracking-[0.26em] leading-none ${subColor}`}
      >
        Lubricants
      </span>
    </span>
  );
}
