import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { companyMilestones } from '../../data/siteContent';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

interface CompanyJourneySectionProps {
  onDiscoverJourney: () => void;
}

export function CompanyJourneySection({ onDiscoverJourney }: CompanyJourneySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 55%'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative bg-gradient-to-br from-[#43101F] via-[#310A16] to-[#1D060D] text-[#F6F3F1] py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Subtle Diagonal Architectural Rule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 bottom-0 w-[34%] bg-[#D91E2A]/[0.08]"
        style={{ clipPath: 'polygon(35% 0, 100% 0, 100% 100%, 0% 100%)' }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-24">
          <SectionHeader
            theme="dark"
            accentColor="gold"
            eyebrow="Company Introduction"
            lines={['A JOURNEY BUILT', 'ON PERFORMANCE.']}
            description="Built steadily across international markets — uniting UAE origins with growing operations across Kerala and Bengaluru, India."
          />
          <Reveal delay={0.14} className="shrink-0">
            <Button variant="ghostLight" size="md" onClick={onDiscoverJourney}>
              Discover Our Journey
            </Button>
          </Reveal>
        </div>

        {/* Scroll-Animated Horizontal Timeline (Desktop) / Vertical (Mobile) */}
        <div className="relative">
          {/* Desktop Base Track */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[11px] left-0 right-0 h-[2px] bg-[#F6F3F1]/18"
          />
          {/* Desktop Live Scroll-Drawn Progress Line */}
          <motion.div
            aria-hidden="true"
            style={prefersReduced ? { scaleX: 1 } : { scaleX: lineScaleX }}
            className="hidden lg:block absolute top-[11px] left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#D91E2A] via-[#D91E2A] to-[#E8B93A]"
          />

          {/* Mobile Vertical Track */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-2 bottom-2 left-[11px] w-[2px] bg-[#F6F3F1]/22"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8">
            {companyMilestones.map((milestone, idx) => (
              <Reveal
                key={milestone.marker}
                delay={idx * 0.1}
                className="relative pl-11 lg:pl-0"
              >
                {/* Node */}
                <span
                  className={`absolute left-0 top-1 lg:static mb-0 lg:mb-8 flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                    milestone.isCurrent
                      ? 'border-[#E8B93A] bg-[#230710]'
                      : 'border-[#D91E2A] bg-[#230710]'
                  }`}
                  aria-hidden="true"
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      milestone.isCurrent ? 'bg-[#E8B93A]' : 'bg-[#D91E2A]'
                    }`}
                  />
                </span>

                {/* Monumental Year / Marker */}
                <span
                  className={`font-display text-[clamp(2.8rem,4.4vw,4.15rem)] leading-[0.9] block ${
                    milestone.isCurrent ? 'text-[#E8B93A]' : 'text-white'
                  }`}
                >
                  {milestone.marker}
                </span>

                <h3 className="mt-5 text-[1rem] font-bold uppercase tracking-[0.06em] text-[#F6F3F1]">
                  {milestone.title}
                </h3>

                <p className="mt-3 text-[0.94rem] leading-[1.72] text-[#F6F3F1]/75 max-w-xs">
                  {milestone.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
