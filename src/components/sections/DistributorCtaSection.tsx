import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';

interface DistributorCtaSectionProps {
  onBecomeDistributor: () => void;
}

export function DistributorCtaSection({
  onBecomeDistributor,
}: DistributorCtaSectionProps) {
  return (
    <section
      id="distributors"
      className="relative overflow-hidden bg-[#43101F] text-[#F6F3F1]"
    >
      {/* Dynamic Diagonal Power Red Split Panel */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-y-0 right-0 w-[38%] bg-[#D91E2A]"
        style={{ clipPath: 'polygon(22% 0, 100% 0, 100% 100%, 0% 100%)' }}
      />
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-x-0 bottom-0 h-2 bg-[#D91E2A]"
      />

      {/* Subtle Large Watermark Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-10 left-6 font-display text-[clamp(7rem,18vw,16rem)] leading-none text-white/[0.04]"
      >
        WOX
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <Reveal className="lg:col-span-8">
            <div className="flex items-center gap-3.5 mb-5">
              <span className="inline-block h-[2px] w-8 bg-[#E8B93A]" aria-hidden="true" />
              <span className="font-descriptor text-[0.72rem] text-[#E8B93A]">
                Partner Network
              </span>
            </div>

            <h2 className="font-display text-[clamp(2.4rem,5.8vw,4.9rem)] leading-[0.94] text-white">
              GROW WITH WOX.
            </h2>

            <p className="mt-5 max-w-xl text-[1rem] sm:text-[1.1rem] leading-[1.7] text-[#F6F3F1]/86">
              Become part of the WOX network and explore opportunities to grow together.
            </p>
          </Reveal>

          <Reveal
            delay={0.14}
            className="lg:col-span-4 flex lg:justify-end"
          >
            <Button
              variant="secondary"
              size="lg"
              onClick={onBecomeDistributor}
              className="!bg-[#16161D] !border-[#16161D] hover:!bg-white hover:!text-[#16161D] hover:!border-white"
            >
              Become a Distributor
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
