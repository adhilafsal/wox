import { useNavigate } from 'react-router-dom';
import { DistributorCtaSection } from '../components/sections/DistributorCtaSection';
import { Button } from '../components/ui/Button';
import { MediaFrame } from '../components/ui/MediaFrame';
import { PageHero } from '../components/ui/PageHero';
import { ImageReveal, Reveal } from '../components/ui/Reveal';
import { applicationWorlds } from '../data/companyPagesData';
import { usePageMeta } from '../hooks/usePageMeta';

export function ApplicationsPage() {
  const navigate = useNavigate();

  usePageMeta({
    title: 'Applications — WOX Lubricants',
    description:
      'Powering performance across Motorcycle, Automotive, and Industrial lubrication applications.',
    canonicalPath: '/applications',
  });

  return (
    <>
      <PageHero
        theme="carbon"
        eyebrow="Applications"
        lines={['POWERING PERFORMANCE.', 'ACROSS APPLICATIONS.']}
        description="Three core application domains — each supported by distinct visual identity and straightforward product architecture."
        imageKey="bizAutomotive"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Applications' }]}
      />

      {/* Three Distinct Full-Bleed Application Worlds */}
      {applicationWorlds.map((world, idx) => {
        const isMist = world.theme === 'mist';
        const isMaroon = world.theme === 'darkMaroon';
        const sectionBg = isMist
          ? 'bg-[#F6F3F1] text-[#16161D]'
          : isMaroon
            ? 'bg-gradient-to-br from-[#43101F] via-[#2C0914] to-[#16161D] text-[#F6F3F1]'
            : 'bg-[#16161D] text-[#F6F3F1]';

        const reversed = idx === 1;

        return (
          <section
            key={world.id}
            id={world.id}
            className={`relative overflow-hidden py-24 sm:py-28 lg:py-36 ${sectionBg}`}
          >
            {/* Giant Subtle Background Title */}
            <div
              aria-hidden="true"
              className={`pointer-events-none select-none absolute -bottom-8 left-4 font-display text-[clamp(5.5rem,17vw,15rem)] leading-none whitespace-nowrap ${
                isMist ? 'text-[#16161D]/[0.04]' : 'text-white/[0.04]'
              }`}
            >
              {world.title.toUpperCase()}
            </div>

            <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <Reveal
                  className={`lg:col-span-5 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="flex items-center gap-3.5 mb-5">
                    <span
                      className={`h-[2px] w-8 ${
                        isMist ? 'bg-[#D91E2A]' : 'bg-[#E8B93A]'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`font-descriptor text-[0.68rem] ${
                        isMist ? 'text-[#43101F]' : 'text-[#E8B93A]'
                      }`}
                    >
                      Application {world.index} / 03
                    </span>
                  </div>

                  <h2 className="font-display text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[0.94]">
                    {world.title.toUpperCase()}
                  </h2>

                  <p
                    className={`mt-4 text-[1.15rem] font-bold leading-[1.35] ${
                      isMist ? 'text-[#43101F]' : 'text-[#E8B93A]'
                    }`}
                  >
                    {world.subtitle}
                  </p>

                  <p
                    className={`mt-5 text-[0.98rem] leading-[1.78] ${
                      isMist ? 'text-[#16161D]/74' : 'text-[#F6F3F1]/78'
                    }`}
                  >
                    {world.description}
                  </p>

                  <ul
                    className={`mt-7 space-y-2.5 border-t pt-6 ${
                      isMist ? 'border-[#16161D]/12' : 'border-white/15'
                    }`}
                  >
                    {world.focusPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-3 text-[0.9rem] font-medium"
                      >
                        <span className="h-1.5 w-4 bg-[#D91E2A] shrink-0" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9">
                    <Button
                      to={`/products?category=${world.categoryQuery}`}
                      variant={isMist ? 'secondary' : 'primary'}
                      size="md"
                    >
                      View {world.title} Range
                    </Button>
                  </div>
                </Reveal>

                <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <ImageReveal className="relative">
                    <div
                      aria-hidden="true"
                      className={`hidden sm:block absolute -bottom-3 ${
                        reversed ? '-left-3 bg-[#1B4FA8]' : '-right-3 bg-[#D91E2A]'
                      } h-3 w-2/5`}
                    />
                    <MediaFrame
                      assetKey={world.imageKey}
                      aspectClass="aspect-[4/3] sm:aspect-[16/10]"
                      className="shadow-[0_32px_70px_-28px_rgba(0,0,0,0.48)]"
                    />
                  </ImageReveal>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <DistributorCtaSection onBecomeDistributor={() => navigate('/distributors')} />
    </>
  );
}
