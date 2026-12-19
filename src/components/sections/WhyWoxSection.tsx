import { brandInfo, whyWoxValues } from '../../data/siteContent';
import { MediaFrame } from '../ui/MediaFrame';
import { ImageReveal, Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export function WhyWoxSection() {
  return (
    <section
      id="why-wox"
      className="relative bg-[#F6F3F1] text-[#16161D] py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Monumental Background Statement Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-10 right-0 font-display text-[clamp(6rem,16vw,14rem)] leading-none text-[#16161D]/[0.035] whitespace-nowrap translate-x-12"
      >
        RIDER FIRST
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Portrait */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <ImageReveal className="relative">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-3 -left-3 h-28 w-28 border-t-4 border-l-4 border-[#43101F]"
              />
              <MediaFrame
                assetKey="whyWoxEditorial"
                aspectClass="aspect-[3/4]"
                objectPosition="object-top"
                className="shadow-[0_32px_70px_-30px_rgba(22,22,29,0.42)]"
              />
              {/* Personality Descriptor Strip */}
              <div className="bg-[#43101F] text-[#F6F3F1] px-6 py-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                {brandInfo.personality.map((trait) => (
                  <span
                    key={trait}
                    className="font-descriptor text-[0.62rem] text-[#F6F3F1]/90"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </ImageReveal>
          </div>

          {/* Right Oversized Editorial Statement & Hairline Rows */}
          <div className="lg:col-span-7">
            <SectionHeader
              theme="light"
              accentColor="red"
              eyebrow="Why WOX"
              lines={['MORE THAN LUBRICATION.', 'A COMMITMENT TO PERFORMANCE.']}
              description="Confident, energetic, direct — built around four enduring commitments that define the WOX experience."
            />

            <div className="mt-14 sm:mt-16 divide-y divide-[#16161D]/16 border-t border-b border-[#16161D]/16">
              {whyWoxValues.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.08}>
                  <div className="group relative grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 py-8 sm:py-10 transition-colors duration-300 hover:bg-[#EDE7E2]/80 px-2 sm:px-5 -mx-2 sm:-mx-5">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-[#D91E2A] scale-y-0 origin-top transition-transform duration-300 group-hover:scale-y-100"
                    />
                    <div className="sm:col-span-2 flex items-baseline">
                      <span className="font-display text-3xl sm:text-4xl text-[#D91E2A] leading-none">
                        {item.index}
                      </span>
                    </div>
                    <div className="sm:col-span-4 flex items-baseline">
                      <h3 className="font-display text-[1.6rem] sm:text-[1.95rem] text-[#16161D] leading-none transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#43101F]">
                        {item.title}
                      </h3>
                    </div>
                    <div className="sm:col-span-6">
                      <p className="text-[0.95rem] leading-[1.74] text-[#16161D]/74">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
