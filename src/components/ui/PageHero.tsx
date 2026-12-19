import { motion, useReducedMotion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { mediaAssets, type MediaAssetKey } from '../../assets';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeroProps {
  eyebrow: string;
  lines: string[];
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  imageKey?: MediaAssetKey;
  theme?: 'carbon' | 'maroon' | 'blue';
  accentLineIndex?: number;
  children?: ReactNode;
}

const EASE_HERO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function PageHero({
  eyebrow,
  lines,
  description,
  breadcrumbs,
  imageKey,
  theme = 'carbon',
  accentLineIndex,
  children,
}: PageHeroProps) {
  const prefersReduced = useReducedMotion();

  const baseBg =
    theme === 'maroon'
      ? 'bg-gradient-to-br from-[#43101F] via-[#2C0914] to-[#16161D]'
      : theme === 'blue'
        ? 'bg-gradient-to-br from-[#1B4FA8] via-[#122E63] to-[#16161D]'
        : 'bg-[#16161D]';

  const lastAccent = accentLineIndex ?? (lines.length > 1 ? lines.length - 1 : -1);

  return (
    <section
      className={`relative w-full overflow-hidden pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-28 text-[#F6F3F1] ${baseBg}`}
    >
      {/* Optional Atmospheric Background Image */}
      {imageKey && (
        <>
          <img
            src={mediaAssets[imageKey].src}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-32"
            loading="eager"
          />
          <div
            aria-hidden="true"
            className={`absolute inset-0 ${
              theme === 'maroon'
                ? 'bg-gradient-to-r from-[#260711]/95 via-[#43101F]/80 to-[#16161D]/65'
                : 'bg-gradient-to-r from-[#16161D]/95 via-[#16161D]/78 to-[#16161D]/45'
            }`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#16161D] via-transparent to-[#16161D]/55"
          />
        </>
      )}

      {/* Subtle Brand Cover Diagonal Corner Accent */}
      <div
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute -bottom-1 -right-1 w-44 lg:w-64 h-16 lg:h-24 bg-[#D91E2A]/85"
        style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 font-descriptor text-[0.62rem] text-[#F6F3F1]/55"
          >
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-2">
                {crumb.to ? (
                  <Link
                    to={crumb.to}
                    className="hover:text-white transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#F6F3F1]/90">{crumb.label}</span>
                )}
                {idx < breadcrumbs.length - 1 && (
                  <ChevronRight className="h-3 w-3 text-[#D91E2A]" aria-hidden="true" />
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Eyebrow */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: EASE_HERO }}
          className="mb-5 flex items-center gap-3.5"
        >
          <span className="inline-block h-[2px] w-10 bg-[#D91E2A]" aria-hidden="true" />
          <span className="font-descriptor text-[0.7rem] sm:text-[0.74rem] text-[#E8B93A]">
            {eyebrow}
          </span>
        </motion.div>

        {/* Monumental Display Headline */}
        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.08, ease: EASE_HERO }}
          className="font-display text-[clamp(2.5rem,6.5vw,5.6rem)] leading-[0.92] tracking-[-0.028em] max-w-5xl"
        >
          {lines.map((line, i) => (
            <span
              key={line}
              className={`block ${i === lastAccent ? 'text-[#D91E2A]' : 'text-[#F6F3F1]'}`}
            >
              {line}
            </span>
          ))}
        </motion.h1>

        {/* Optional Supporting Copy */}
        {description && (
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.2, ease: EASE_HERO }}
            className="mt-7 max-w-2xl text-[1rem] sm:text-[1.08rem] leading-[1.75] text-[#F6F3F1]/80 border-l-2 border-[#D91E2A] pl-5"
          >
            {description}
          </motion.p>
        )}

        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}
