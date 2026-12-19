import { useNavigate } from 'react-router-dom';
import { DistributorCtaSection } from '../components/sections/DistributorCtaSection';
import { Button } from '../components/ui/Button';
import { MediaFrame } from '../components/ui/MediaFrame';
import { PageHero } from '../components/ui/PageHero';
import { ImageReveal, Reveal } from '../components/ui/Reveal';
import { technologyTopics } from '../data/companyPagesData';
import { usePageMeta } from '../hooks/usePageMeta';

export function TechnologyPage() {
  const navigate = useNavigate();

  usePageMeta({
    title: 'Technology & Quality — WOX Lubricants',
    description:
      'Understand the fundamentals of lubrication, engine performance, wear and heat protection, consistency, and WOX Lubricants’ quality commitment.',
    canonicalPath: '/technology',
  });

  return (
    <>
      <PageHero
        theme="carbon"
        eyebrow="Technology & Quality"
        lines={['ENGINEERING CONFIDENCE.', 'DELIVERING PERFORMANCE.']}
        description="Accessible insight into how dependable lubrication supports engines and machinery — shared plainly, without overstated technical claims."
        imageKey="pillarProtection"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Technology & Quality' }]}
      >
        <div className="flex flex-wrap gap-3.5">
          <Button to="/products" variant="primary" size="md">
            Explore Products
          </Button>
          <Button to="/applications" variant="ghostLight" size="md" showArrow={false}>
            View Applications
          </Button>
        </div>
      </PageHero>

      {/* Editorial Sticky Index + Deep Storytelling Chapters */}
      <section className="bg-[#F6F3F1] text-[#16161D] py-24 sm:py-28 lg:py-36">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Sticky Index */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="font-descriptor text-[0.68rem] text-[#43101F] mb-5">
                Five Core Principles
              </p>
              <ul className="border-t border-[#16161D]/15 divide-y divide-[#16161D]/15">
                {technologyTopics.map((topic) => (
                  <li key={topic.index}>
                    <a
                      href={`#tech-${topic.index}`}
                      className="group flex items-baseline gap-4 py-4 hover:pl-2 transition-all"
                    >
                      <span
                        className="font-display text-lg shrink-0"
                        style={{ color: topic.accentHex }}
                      >
                        {topic.index}
                      </span>
                      <span className="text-[0.88rem] font-semibold text-[#16161D]/80 group-hover:text-[#16161D]">
                        {topic.title}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-l-2 border-[#43101F] pl-4 text-[0.8rem] leading-[1.65] text-[#16161D]/62">
                No proprietary formulas, laboratory results, or third-party approvals are
                claimed here pending official technical documentation.
              </p>
            </aside>

            {/* Right Storytelling Chapters */}
            <div className="lg:col-span-8 space-y-20 lg:space-y-28">
              {technologyTopics.map((topic) => (
                <article
                  key={topic.index}
                  id={`tech-${topic.index}`}
                  className="scroll-mt-32"
                >
                  <ImageReveal className="relative">
                    <div
                      aria-hidden="true"
                      className="hidden sm:block absolute -bottom-3 -left-3 h-3 w-1/3"
                      style={{ backgroundColor: topic.accentHex }}
                    />
                    <MediaFrame
                      assetKey={topic.imageKey}
                      aspectClass="aspect-[16/10]"
                      className="shadow-[0_28px_64px_-28px_rgba(22,22,29,0.38)]"
                    />
                  </ImageReveal>

                  <Reveal delay={0.08} className="mt-9">
                    <div className="flex items-center gap-3 mb-4">
                      <span
                        className="h-[2px] w-8"
                        style={{ backgroundColor: topic.accentHex }}
                        aria-hidden="true"
                      />
                      <span
                        className="font-descriptor text-[0.66rem]"
                        style={{ color: topic.accentHex }}
                      >
                        Chapter {topic.index}
                      </span>
                    </div>

                    <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[0.98] text-[#16161D]">
                      {topic.title}
                    </h2>
                    <p className="mt-4 text-[1.12rem] font-bold text-[#43101F] leading-[1.35]">
                      {topic.summary}
                    </p>
                    <p className="mt-4 text-[0.98rem] leading-[1.82] text-[#16161D]/76 max-w-2xl">
                      {topic.body}
                    </p>
                  </Reveal>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <DistributorCtaSection onBecomeDistributor={() => navigate('/distributors')} />
    </>
  );
}
