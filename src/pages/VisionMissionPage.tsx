import { Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DistributorCtaSection } from '../components/sections/DistributorCtaSection';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { visionMissionContent } from '../data/companyPagesData';
import { usePageMeta } from '../hooks/usePageMeta';

export function VisionMissionPage() {
  const navigate = useNavigate();
  const { vision, mission, mission2030, notice } = visionMissionContent;

  usePageMeta({
    title: 'Vision, Mission & Mission 2030 — WOX Lubricants',
    description:
      'Discover the proposed Vision, Mission, and Mission 2030 direction guiding WOX Lubricants toward quality, trust, and long-term partnership growth.',
    canonicalPath: '/vision-mission',
  });

  return (
    <>
      <PageHero
        theme="carbon"
        eyebrow="Direction & Purpose"
        lines={['VISION, MISSION', '& MISSION 2030.']}
        description="Long-term purpose framed around quality, reliability, customer relationships, and steady expansion."
        imageKey="pillarPerformance"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'About', to: '/about' },
          { label: 'Vision & Mission' },
        ]}
      />

      {/* Editable Content Notice */}
      <div className="bg-[#EDE7E2] text-[#16161D] border-b border-[#16161D]/10">
        <div className="mx-auto flex w-full max-w-[1440px] items-center gap-3 px-5 sm:px-8 lg:px-12 py-3.5 text-[0.82rem] text-[#16161D]/78">
          <Info className="h-4 w-4 text-[#43101F] shrink-0" aria-hidden="true" />
          <span>{notice}</span>
        </div>
      </div>

      {/* Monumental Split Panels: Vision (Mist) x Mission (Maroon) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 w-full">
        {/* Vision */}
        <div className="bg-[#F6F3F1] text-[#16161D] px-6 sm:px-12 lg:px-16 xl:px-20 py-20 sm:py-28 flex flex-col justify-between min-h-[440px]">
          <Reveal>
            <div className="flex items-center gap-3 mb-8">
              <span className="h-[2px] w-8 bg-[#D91E2A]" aria-hidden="true" />
              <span className="font-descriptor text-[0.7rem] text-[#D91E2A]">
                {vision.label}
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.4rem,4.4vw,3.8rem)] leading-[0.95] text-[#16161D] mb-8">
              VISION
            </h2>
            <p className="text-[1.22rem] sm:text-[1.42rem] leading-[1.58] font-semibold text-[#16161D]/88 max-w-xl">
              {vision.statement}
            </p>
          </Reveal>
          <span
            aria-hidden="true"
            className="mt-12 font-display text-6xl text-[#43101F]/10 select-none"
          >
            01
          </span>
        </div>

        {/* Mission */}
        <div className="bg-[#43101F] text-[#F6F3F1] px-6 sm:px-12 lg:px-16 xl:px-20 py-20 sm:py-28 flex flex-col justify-between min-h-[440px]">
          <Reveal delay={0.1}>
            <div className="flex items-center gap-3 mb-8">
              <span className="h-[2px] w-8 bg-[#E8B93A]" aria-hidden="true" />
              <span className="font-descriptor text-[0.7rem] text-[#E8B93A]">
                {mission.label}
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.4rem,4.4vw,3.8rem)] leading-[0.95] text-white mb-8">
              MISSION
            </h2>
            <p className="text-[1.22rem] sm:text-[1.42rem] leading-[1.58] font-semibold text-[#F6F3F1]/92 max-w-xl">
              {mission.statement}
            </p>
          </Reveal>
          <span
            aria-hidden="true"
            className="mt-12 font-display text-6xl text-white/12 select-none"
          >
            02
          </span>
        </div>
      </section>

      {/* Mission 2030 — Distinctive Dark Editorial Chapter */}
      <section className="relative bg-[#16161D] text-[#F6F3F1] py-24 sm:py-32 lg:py-40 overflow-hidden">
        {/* Giant Background 2030 Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-10 top-6 font-display text-[clamp(8rem,24vw,22rem)] leading-none text-white/[0.03]"
        >
          2030
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-20">
            <SectionHeader
              theme="dark"
              accentColor="gold"
              eyebrow={mission2030.eyebrow}
              lines={[mission2030.heading]}
              description={mission2030.intro}
            />
            <Reveal delay={0.12} className="shrink-0">
              <Button to="/distributors" variant="primary" size="md">
                Partner With Us
              </Button>
            </Reveal>
          </div>

          <div className="divide-y divide-[#F6F3F1]/14 border-t border-b border-[#F6F3F1]/14">
            {mission2030.pillars.map((pillar, idx) => (
              <Reveal key={pillar.index} delay={idx * 0.06}>
                <div className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 sm:py-9 items-baseline transition-colors hover:bg-[#1E1E27]/75 px-3 -mx-3">
                  <span className="md:col-span-2 font-display text-2xl sm:text-3xl text-[#E8B93A]">
                    {pillar.index}
                  </span>
                  <h3 className="md:col-span-4 font-display text-[1.4rem] sm:text-[1.65rem] text-white leading-tight group-hover:text-[#D91E2A] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="md:col-span-6 text-[0.95rem] leading-[1.72] text-[#F6F3F1]/72">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <DistributorCtaSection onBecomeDistributor={() => navigate('/distributors')} />
    </>
  );
}
