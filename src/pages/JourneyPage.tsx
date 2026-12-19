import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DistributorCtaSection } from '../components/sections/DistributorCtaSection';
import { GlobalPresenceSection } from '../components/sections/GlobalPresenceSection';
import { MediaFrame } from '../components/ui/MediaFrame';
import { PageHero } from '../components/ui/PageHero';
import { ImageReveal, Reveal } from '../components/ui/Reveal';
import { journeyDetailedMilestones } from '../data/companyPagesData';
import { usePageMeta } from '../hooks/usePageMeta';

export function JourneyPage() {
  const [selectedMarker, setSelectedMarker] = useState(journeyDetailedMilestones[0].marker);
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 68%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  usePageMeta({
    title: 'Our Journey — WOX Lubricants',
    description:
      'Explore the verified WOX Lubricants journey from 2012 operations in the UAE to UAE–India expansion in 2020, Kannur in 2022, and branches across Kerala and Bengaluru.',
    canonicalPath: '/journey',
  });

  const handleJump = (marker: string) => {
    setSelectedMarker(marker);
    const el = document.getElementById(`milestone-${marker.toLowerCase()}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <>
      <PageHero
        theme="maroon"
        eyebrow="Our Journey"
        lines={['A JOURNEY BUILT', 'ON PERFORMANCE.']}
        description="Every milestone reflects steady operational growth — connecting our foundations in the UAE with expanding presence across Kerala and Bengaluru."
        imageKey="bizDistribution"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'About', to: '/about' },
          { label: 'Our Journey' },
        ]}
      />

      {/* Interactive Year Jump Bar */}
      <div className="sticky top-[68px] lg:top-[72px] z-30 bg-[#16161D]/95 backdrop-blur-md border-b border-[#2B2B36]">
        <div className="mx-auto flex w-full max-w-[1440px] items-center gap-3 overflow-x-auto px-5 sm:px-8 lg:px-12 py-3.5">
          <span className="hidden sm:inline font-descriptor text-[0.62rem] text-[#F6F3F1]/45 mr-2 shrink-0">
            Jump to
          </span>
          {journeyDetailedMilestones.map((m) => {
            const active = selectedMarker === m.marker;
            return (
              <button
                key={m.marker}
                type="button"
                onClick={() => handleJump(m.marker)}
                className={`px-4 py-1.5 text-[0.72rem] font-display tracking-[0.06em] border transition-all cursor-pointer shrink-0 ${
                  active
                    ? 'bg-[#D91E2A] border-[#D91E2A] text-white'
                    : 'bg-transparent border-[#2B2B36] text-[#F6F3F1]/70 hover:border-[#F6F3F1]/45 hover:text-white'
                }`}
              >
                {m.marker}
              </button>
            );
          })}
        </div>
      </div>

      {/* Alternating Vertical Editorial Timeline */}
      <section className="bg-[#F6F3F1] text-[#16161D] py-24 sm:py-28 lg:py-36 overflow-hidden">
        <div
          ref={timelineRef}
          className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12"
        >
          {/* Central Spine (Desktop) / Left Spine (Mobile) */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[23px] lg:left-1/2 lg:-translate-x-1/2 w-[2px] bg-[#16161D]/12"
          />
          <motion.div
            aria-hidden="true"
            style={prefersReduced ? { scaleY: 1 } : { scaleY: spineScaleY }}
            className="absolute top-0 bottom-0 left-[23px] lg:left-1/2 lg:-translate-x-1/2 w-[2px] origin-top bg-gradient-to-b from-[#D91E2A] via-[#43101F] to-[#1B4FA8]"
          />

          <div className="space-y-20 sm:space-y-24 lg:space-y-32">
            {journeyDetailedMilestones.map((milestone, idx) => {
              const isRight = idx % 2 === 1;
              return (
                <article
                  key={milestone.marker}
                  id={`milestone-${milestone.marker.toLowerCase()}`}
                  className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pl-12 lg:pl-0"
                >
                  {/* Spine Node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 lg:left-1/2 lg:-translate-x-1/2 top-2 lg:top-1/2 lg:-translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full bg-[#F6F3F1] border-2"
                    style={{ borderColor: milestone.accentHex }}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: milestone.accentHex }}
                    />
                  </span>

                  {/* Editorial Text Block */}
                  <Reveal
                    className={`lg:col-span-5 ${
                      isRight
                        ? 'lg:order-3 lg:col-start-8 lg:pl-4'
                        : 'lg:order-1 lg:col-start-1 lg:pr-4 lg:text-right'
                    }`}
                  >
                    <p
                      className="font-descriptor text-[0.68rem] mb-3"
                      style={{ color: milestone.accentHex }}
                    >
                      {milestone.location}
                    </p>
                    <h2 className="font-display text-[clamp(3rem,6vw,5.25rem)] leading-[0.88] text-[#16161D]">
                      {milestone.marker}
                    </h2>
                    <h3 className="mt-4 text-[1.2rem] font-bold text-[#43101F]">
                      {milestone.title}
                    </h3>
                    <p
                      className={`mt-3 text-[1rem] leading-[1.78] text-[#16161D]/74 max-w-md ${
                        isRight ? '' : 'lg:ml-auto'
                      }`}
                    >
                      {milestone.description}
                    </p>
                  </Reveal>

                  {/* Media Block */}
                  <div
                    className={`lg:col-span-5 ${
                      isRight
                        ? 'lg:order-1 lg:col-start-1 lg:pr-4'
                        : 'lg:order-3 lg:col-start-8 lg:pl-4'
                    }`}
                  >
                    <ImageReveal className="relative">
                      <div
                        aria-hidden="true"
                        className={`hidden sm:block absolute -bottom-2.5 ${
                          isRight ? '-left-2.5' : '-right-2.5'
                        } h-2.5 w-2/5`}
                        style={{ backgroundColor: milestone.accentHex }}
                      />
                      <MediaFrame
                        assetKey={milestone.imageKey}
                        aspectClass="aspect-[4/3]"
                        className="shadow-[0_28px_60px_-28px_rgba(22,22,29,0.4)]"
                      />
                    </ImageReveal>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <GlobalPresenceSection compact />

      <DistributorCtaSection onBecomeDistributor={() => navigate('/distributors')} />
    </>
  );
}
