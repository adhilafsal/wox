import { useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { brandPillars, type PillarItem } from '../../data/siteContent';
import { MediaFrame } from '../ui/MediaFrame';
import { ImageReveal, Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

interface PillarChapterProps {
  pillar: PillarItem;
  index: number;
  onActive: (index: number) => void;
}

function PillarChapter({ pillar, index, onActive }: PillarChapterProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: '-42% 0px -42% 0px' });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <article
      ref={ref}
      id={`pillar-${pillar.title.toLowerCase()}`}
      className="group scroll-mt-32"
    >
      <ImageReveal className="relative">
        {/* Sharp Official-Color Architectural Offset */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -bottom-3 -right-3 w-2/5 h-3"
          style={{ backgroundColor: pillar.accentHex }}
        />
        <MediaFrame
          assetKey={pillar.imageKey}
          aspectClass="aspect-[4/3] sm:aspect-[16/10]"
          hoverZoom
          className="shadow-[0_32px_70px_-30px_rgba(22,22,29,0.42)]"
        />
        {/* Crisp Corner Index Tag */}
        <div
          className="absolute top-4 left-4 px-3 py-1.5 font-display text-sm text-white leading-none"
          style={{ backgroundColor: pillar.accentHex }}
        >
          {pillar.number}
        </div>
      </ImageReveal>

      <Reveal delay={0.08} className="mt-8 sm:mt-10 relative">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#16161D]/15 pb-5">
          <h3
            className="font-display text-[clamp(2.2rem,4.5vw,3.75rem)] leading-[0.92]"
            style={{ color: pillar.accentHex }}
          >
            {pillar.title}
          </h3>
          <span className="font-descriptor text-[0.66rem] text-[#16161D]/55">
            Pillar {pillar.number} / 03
          </span>
        </div>

        <p className="mt-5 text-[1.15rem] sm:text-[1.28rem] font-bold text-[#16161D] leading-[1.35]">
          {pillar.tagline}
        </p>
        <p className="mt-3.5 text-[0.98rem] leading-[1.78] text-[#16161D]/74 max-w-xl">
          {pillar.description}
        </p>
      </Reveal>
    </article>
  );
}

export function BrandIntroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="about"
      className="relative bg-[#F6F3F1] text-[#16161D] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Anchor + Interactive Pillar Switcher */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeader
              theme="light"
              accentColor="maroon"
              eyebrow="Brand Essence"
              lines={['ENGINEERED FOR PERFORMANCE.', 'BUILT FOR PROTECTION.']}
            />

            <Reveal delay={0.1} className="mt-7">
              <p className="text-[0.98rem] leading-[1.78] text-[#16161D]/74 max-w-md">
                WOX Lubricants makes premium motorcycle engine oils and broader
                lubrication solutions for riders who expect power, protection and
                performance on every ride.
              </p>
            </Reveal>

            {/* Live Scroll-Tracked Official Pillar Index */}
            <nav
              aria-label="Brand pillars navigation"
              className="mt-10 hidden lg:flex flex-col border-t border-[#16161D]/12"
            >
              {brandPillars.map((pillar, index) => {
                const isActive = activeIndex === index;
                return (
                  <a
                    key={pillar.title}
                    href={`#pillar-${pillar.title.toLowerCase()}`}
                    onClick={() => setActiveIndex(index)}
                    className={`group flex items-center justify-between py-4 border-b border-[#16161D]/12 transition-all duration-300 ${
                      isActive ? 'pl-4' : 'pl-0 hover:pl-2'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="h-2 w-2 rounded-full transition-transform duration-300"
                        style={{
                          backgroundColor: pillar.accentHex,
                          transform: isActive ? 'scale(1.4)' : 'scale(0.85)',
                          opacity: isActive ? 1 : 0.4,
                        }}
                      />
                      <span
                        className={`font-display text-xl transition-colors duration-300 ${
                          isActive ? 'text-[#16161D]' : 'text-[#16161D]/40 group-hover:text-[#16161D]/75'
                        }`}
                      >
                        {pillar.title}
                      </span>
                    </div>
                    <span
                      className="font-descriptor text-[0.64rem] transition-opacity duration-300"
                      style={{
                        color: isActive ? pillar.accentHex : '#16161D',
                        opacity: isActive ? 1 : 0.35,
                      }}
                    >
                      {pillar.number}
                    </span>
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Right Scroll-Storytelling Chapters */}
          <div className="lg:col-span-7 flex flex-col gap-20 sm:gap-24 lg:gap-32">
            {brandPillars.map((pillar, index) => (
              <PillarChapter
                key={pillar.title}
                pillar={pillar}
                index={index}
                onActive={setActiveIndex}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
