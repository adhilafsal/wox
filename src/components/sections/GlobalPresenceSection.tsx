import { motion, useReducedMotion } from 'framer-motion';
import { Globe2, MoveRight } from 'lucide-react';
import { mediaAssets } from '../../assets';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

interface PresenceNode {
  id: string;
  marker: string;
  region: string;
  detail: string;
  accent: string;
}

/**
 * Verified business footprint only:
 * No unverified cities, branch addresses, or specific African country names are listed.
 */
const presenceNodes: PresenceNode[] = [
  {
    id: 'uae',
    marker: '2012',
    region: 'United Arab Emirates',
    detail: 'Started operations in the UAE.',
    accent: '#D91E2A',
  },
  {
    id: 'corridor',
    marker: '2020',
    region: 'UAE – India Corridor',
    detail: 'Expanded through cross-border export and import operations.',
    accent: '#E8B93A',
  },
  {
    id: 'india',
    marker: '2022',
    region: 'Kannur, Kerala & Bengaluru',
    detail: 'Started operations in Kannur, Kerala, subsequently expanding across Kerala and Bengaluru.',
    accent: '#1B4FA8',
  },
  {
    id: 'africa',
    marker: 'EXPORT',
    region: 'African Markets',
    detail: 'Ongoing international exports supporting distribution partners in African markets.',
    accent: '#D91E2A',
  },
];

interface GlobalPresenceSectionProps {
  compact?: boolean;
}

export function GlobalPresenceSection({ compact = false }: GlobalPresenceSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="global-presence-heading"
      className={`relative overflow-hidden bg-[#111116] text-[#F6F3F1] ${
        compact ? 'py-20 sm:py-24' : 'py-24 sm:py-32 lg:py-36'
      }`}
    >
      {/* Subtle Atmospheric International Port Image */}
      <img
        src={mediaAssets.bizDistribution.src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.18]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#111116]/96 via-[#16161D]/88 to-[#2B0914]/82"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Header & Abstract Trade Corridor Graphic */}
          <div className="lg:col-span-5">
            <div id="global-presence-heading">
              <SectionHeader
                theme="dark"
                accentColor="gold"
                eyebrow="Global Business Presence"
                lines={['UAE ORIGINS.', 'REGIONAL & EXPORT REACH.']}
                description="Connecting foundational operations in the UAE with growing branches across Kerala and Bengaluru, alongside ongoing exports to African markets."
              />
            </div>

            {/* Abstract Editorial Trade Corridor Schematic (No fabricated pin map) */}
            <Reveal delay={0.14} className="mt-10 border border-[#F6F3F1]/14 bg-[#16161D]/75 p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="inline-flex items-center gap-2 font-descriptor text-[0.62rem] text-[#E8B93A]">
                  <Globe2 className="h-4 w-4" aria-hidden="true" />
                  <span>Verified Trade Corridors</span>
                </span>
                <span className="font-descriptor text-[0.58rem] text-[#F6F3F1]/45">
                  Schematic View
                </span>
              </div>

              <div className="space-y-4">
                {[
                  { from: 'UAE', to: 'India', note: 'Export & Import · 2020', color: '#E8B93A' },
                  { from: 'Kannur', to: 'Kerala & Bengaluru', note: 'Branch Expansion · 2022+', color: '#1B4FA8' },
                  { from: 'WOX', to: 'African Markets', note: 'Ongoing Exports', color: '#D91E2A' },
                ].map((route, idx) => (
                  <motion.div
                    key={route.to}
                    initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F6F3F1]/10 pb-3.5 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-center gap-2.5 text-[0.86rem] font-bold uppercase tracking-[0.06em] text-white">
                      <span>{route.from}</span>
                      <MoveRight
                        className="h-4 w-4 shrink-0"
                        style={{ color: route.color }}
                        aria-hidden="true"
                      />
                      <span>{route.to}</span>
                    </div>
                    <span className="font-descriptor text-[0.56rem] text-[#F6F3F1]/55">
                      {route.note}
                    </span>
                  </motion.div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2} className="mt-8">
              <Button to="/distributors" variant="primary" size="md">
                Explore Distribution Opportunities
              </Button>
            </Reveal>
          </div>

          {/* Right Verified Presence Rows */}
          <div className="lg:col-span-7 divide-y divide-[#F6F3F1]/14 border-t border-b border-[#F6F3F1]/14">
            {presenceNodes.map((node, idx) => (
              <Reveal key={node.id} delay={idx * 0.08}>
                <div className="group grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 py-8 sm:py-9 items-baseline transition-colors hover:bg-white/[0.03] px-2 sm:px-4 -mx-2 sm:-mx-4">
                  <div className="sm:col-span-3">
                    <span
                      className="font-display text-3xl sm:text-4xl leading-none"
                      style={{ color: node.accent }}
                    >
                      {node.marker}
                    </span>
                  </div>
                  <div className="sm:col-span-4">
                    <h3 className="text-[1rem] font-bold uppercase tracking-[0.05em] text-white">
                      {node.region}
                    </h3>
                  </div>
                  <div className="sm:col-span-5">
                    <p className="text-[0.92rem] leading-[1.7] text-[#F6F3F1]/74">
                      {node.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
