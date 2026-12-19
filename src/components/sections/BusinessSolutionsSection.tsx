import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { mediaAssets } from '../../assets';
import { businessSolutions } from '../../data/siteContent';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

interface BusinessSolutionsSectionProps {
  onExploreSolutions: () => void;
}

/**
 * Phenomenon Studio–inspired interactive editorial capability index:
 * hovering/clicking any row cross-fades the large visual preview stage on desktop,
 * avoiding a repetitive boxed card grid.
 */
export function BusinessSolutionsSection({
  onExploreSolutions,
}: BusinessSolutionsSectionProps) {
  const [activeId, setActiveId] = useState<string>(businessSolutions[0].id);
  const prefersReduced = useReducedMotion();

  const activeSolution =
    businessSolutions.find((item) => item.id === activeId) ?? businessSolutions[0];
  const activeAsset = mediaAssets[activeSolution.imageKey];

  return (
    <section
      id="solutions"
      className="relative bg-[#16161D] text-[#F6F3F1] py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 lg:mb-20">
          <SectionHeader
            theme="dark"
            eyebrow="Business Solutions"
            lines={['LUBRICATION SOLUTIONS.', 'BUSINESS OPPORTUNITIES.']}
            description="Beyond motorcycle engine oils, WOX supports commercial, manufacturing, packaging, and distribution partnerships shaped for evolving markets."
          />
          <Reveal delay={0.14} className="shrink-0">
            <Button variant="primary" size="md" onClick={onExploreSolutions}>
              Explore Business Solutions
            </Button>
          </Reveal>
        </div>

        {/* Interactive Split: Editorial Index (Left) + Cross-Fading Visual Stage (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Capability Rows */}
          <div className="lg:col-span-6 border-t border-[#F6F3F1]/14 divide-y divide-[#F6F3F1]/14">
            {businessSolutions.map((item) => {
              const isActive = item.id === activeId;
              const itemAsset = mediaAssets[item.imageKey];

              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(item.id)}
                    onFocus={() => setActiveId(item.id)}
                    onClick={() => setActiveId(item.id)}
                    aria-expanded={isActive}
                    className="group w-full text-left py-7 sm:py-8 transition-all duration-300 cursor-pointer flex items-start justify-between gap-5"
                  >
                    <div className="flex items-start gap-5 sm:gap-7">
                      <span
                        className={`font-descriptor text-[0.72rem] pt-1.5 transition-colors duration-300 ${
                          isActive ? 'text-[#E8B93A]' : 'text-[#F6F3F1]/38 group-hover:text-[#F6F3F1]/70'
                        }`}
                      >
                        {item.number}
                      </span>

                      <div>
                        <h3
                          className={`font-display text-[clamp(1.35rem,2.4vw,2.05rem)] leading-[1.02] transition-all duration-300 ${
                            isActive
                              ? 'text-white translate-x-1.5'
                              : 'text-[#F6F3F1]/48 group-hover:text-[#F6F3F1]/85'
                          }`}
                        >
                          {item.title}
                        </h3>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.p
                              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden pt-3 text-[0.92rem] leading-[1.7] text-[#F6F3F1]/75 max-w-md translate-x-1.5"
                            >
                              {item.description}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <span
                      className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-300 ${
                        isActive
                          ? 'border-[#D91E2A] bg-[#D91E2A] text-white'
                          : 'border-[#F6F3F1]/20 text-[#F6F3F1]/45 group-hover:border-[#F6F3F1]/50 group-hover:text-white'
                      }`}
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>

                  {/* Inline Image Preview for Mobile/Tablet Only */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:hidden overflow-hidden pb-7"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden bg-[#1E1E27]">
                          <img
                            src={itemAsset.src}
                            alt={itemAsset.alt}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Sticky Live Photography Stage (Desktop) */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1E1E27] shadow-[0_36px_80px_-28px_rgba(0,0,0,0.7)]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeSolution.id}
                  src={activeAsset.src}
                  alt={activeAsset.alt}
                  data-asset-key={activeSolution.imageKey}
                  data-temporary-asset="true"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>

              {/* Editorial Caption Gradient Bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#16161D]/92 via-[#16161D]/45 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-7 flex items-end justify-between gap-4">
                <div>
                  <p className="font-descriptor text-[0.64rem] text-[#E8B93A] mb-1.5">
                    Capability {activeSolution.number} / 05
                  </p>
                  <p className="font-display text-2xl text-white leading-none">
                    {activeSolution.title}
                  </p>
                </div>
                <span className="h-1 w-14 bg-[#D91E2A] shrink-0" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
