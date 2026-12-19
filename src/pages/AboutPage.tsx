import { DistributorCtaSection } from '../components/sections/DistributorCtaSection';
import { GlobalPresenceSection } from '../components/sections/GlobalPresenceSection';
import { Button } from '../components/ui/Button';
import { MediaFrame } from '../components/ui/MediaFrame';
import { PageHero } from '../components/ui/PageHero';
import { ImageReveal, Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { aboutCommitments, aboutPresence } from '../data/companyPagesData';
import { brandInfo, brandPillars } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { useNavigate } from 'react-router-dom';

export function AboutPage() {
  const navigate = useNavigate();

  usePageMeta({
    title: 'About WOX — WOX Lubricants',
    description:
      'Learn about WOX Lubricants — our brand philosophy, commitment to Power, Protection and Performance, and growing UAE–India business presence.',
    canonicalPath: '/about',
  });

  return (
    <>
      <PageHero
        theme="maroon"
        eyebrow="About WOX Lubricants"
        lines={['BUILT ON PERFORMANCE.', 'DRIVEN BY PURPOSE.']}
        description="WOX Lubricants is a lubricant brand focused on delivering performance-oriented lubrication solutions for automotive and industrial applications."
        imageKey="whyWoxEditorial"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About WOX' }]}
      >
        <div className="flex flex-wrap gap-3.5">
          <Button to="/journey" variant="primary" size="md">
            Our Journey
          </Button>
          <Button to="/vision-mission" variant="ghostLight" size="md" showArrow={false}>
            Vision &amp; Mission
          </Button>
        </div>
      </PageHero>

      {/* Who We Are — Asymmetric Editorial Spread */}
      <section className="bg-[#F6F3F1] text-[#16161D] py-24 sm:py-28 lg:py-36">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <SectionHeader
                theme="light"
                accentColor="maroon"
                eyebrow="Who We Are"
                lines={['PERFORMANCE-ORIENTED', 'LUBRICATION SOLUTIONS.']}
              />
              <Reveal delay={0.1} className="mt-7 space-y-5 text-[1rem] leading-[1.8] text-[#16161D]/76 max-w-xl">
                <p>
                  WOX Lubricants focuses on dependable motorcycle engine oils alongside
                  broader automotive, industrial, and private-label lubrication solutions.
                </p>
                <p>
                  Guided by a bold, dynamic, dependable, and rider-first personality, we
                  connect operational experience in the UAE with expanding regional presence
                  across Kerala and Bengaluru, India.
                </p>
              </Reveal>
              <Reveal delay={0.16} className="mt-8 flex flex-wrap gap-3">
                {brandInfo.personality.map((trait) => (
                  <span
                    key={trait}
                    className="px-4 py-2 bg-[#43101F] text-[#F6F3F1] font-descriptor text-[0.64rem]"
                  >
                    {trait}
                  </span>
                ))}
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <ImageReveal className="relative">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-3 -right-3 h-3 w-2/5 bg-[#D91E2A]"
                />
                <MediaFrame
                  assetKey="pillarProtection"
                  aspectClass="aspect-[4/3]"
                  className="shadow-[0_32px_70px_-30px_rgba(22,22,29,0.4)]"
                />
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Philosophy — Monumental Dark Pull Statement */}
      <section className="relative bg-[#16161D] text-[#F6F3F1] py-24 sm:py-28 lg:py-32 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 -bottom-6 font-display text-[clamp(5rem,14vw,12rem)] leading-none text-white/[0.03] text-center whitespace-nowrap"
        >
          PERFORMANCE
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-4xl">
            <p className="font-descriptor text-[0.7rem] text-[#E8B93A] mb-6">
              Our Brand Philosophy
            </p>
            <blockquote className="font-display text-[clamp(1.9rem,4.5vw,3.9rem)] leading-[0.98] text-white">
              “CONFIDENT. ENERGETIC. DIRECT.{' '}
              <span className="text-[#D91E2A]">FACTS PLAINLY SAID.</span>”
            </blockquote>
            <p className="mt-7 text-[1.02rem] leading-[1.78] text-[#F6F3F1]/74 max-w-2xl">
              We believe trust in lubrication begins with clear product identities,
              straightforward communication, and a consistent focus on real-world riding
              and operational dependability.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Three Brand Pillars — Official Color-Coded Horizontal Bands */}
      <section className="bg-[#16161D]">
        {brandPillars.map((pillar) => (
          <div
            key={pillar.title}
            className="text-white border-t border-white/10"
            style={{ backgroundColor: pillar.accentHex }}
          >
            <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 py-14 sm:py-18 lg:py-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                <div className="lg:col-span-2">
                  <span className="font-display text-5xl sm:text-6xl text-white/35 leading-none">
                    {pillar.number}
                  </span>
                </div>
                <div className="lg:col-span-4">
                  <h2 className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-none text-white">
                    {pillar.title}
                  </h2>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-[1.15rem] font-bold text-white leading-[1.35]">
                    {pillar.tagline}
                  </p>
                  <p className="mt-2.5 text-[0.95rem] leading-[1.72] text-white/82 max-w-xl">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Our Commitment — Hairline Editorial Rows */}
      <section className="bg-[#F6F3F1] text-[#16161D] py-24 sm:py-28 lg:py-36">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionHeader
            theme="light"
            accentColor="red"
            eyebrow="Our Commitment"
            lines={['STANDARDS WE', 'BUILD AROUND.']}
          />

          <div className="mt-14 divide-y divide-[#16161D]/15 border-t border-b border-[#16161D]/15">
            {aboutCommitments.map((item, idx) => (
              <Reveal key={item.index} delay={idx * 0.08}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 sm:py-10 items-baseline">
                  <span className="md:col-span-2 font-display text-2xl text-[#D91E2A]">
                    {item.index}
                  </span>
                  <h3 className="md:col-span-4 font-display text-[1.45rem] sm:text-[1.7rem] text-[#16161D] leading-tight">
                    {item.title}
                  </h3>
                  <p className="md:col-span-6 text-[0.96rem] leading-[1.74] text-[#16161D]/74">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Our Business Presence */}
          <div className="mt-24 pt-16 border-t border-[#16161D]/15">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <SectionHeader
                  theme="light"
                  accentColor="maroon"
                  eyebrow="Our Business Presence"
                  lines={['UAE ORIGINS.', 'SOUTH INDIA GROWTH.']}
                  description="Verified operational footprint spanning the United Arab Emirates and India."
                />
                <div className="mt-8">
                  <Button to="/journey" variant="ghostDark" size="md">
                    Explore Full Timeline
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
                {aboutPresence.map((entry, idx) => (
                  <Reveal
                    key={entry.label}
                    delay={idx * 0.08}
                    className="border-t-2 border-[#43101F] pt-5"
                  >
                    <p className="font-descriptor text-[0.64rem] text-[#D91E2A] mb-2">
                      {entry.label}
                    </p>
                    <p className="text-[1.15rem] font-bold text-[#16161D] leading-[1.35]">
                      {entry.value}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <GlobalPresenceSection />

      <DistributorCtaSection onBecomeDistributor={() => navigate('/distributors')} />
    </>
  );
}
