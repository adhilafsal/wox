import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mediaAssets } from '../../assets';
import { productsCatalog, type ProductRecord } from '../../data/productsData';
import type { ProductPreview } from '../../data/siteContent';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

interface ProductShowcaseSectionProps {
  onSelectProduct: (product: ProductPreview) => void;
}

export function ProductShowcaseSection({ onSelectProduct }: ProductShowcaseSectionProps) {
  const prefersReduced = useReducedMotion();

  const x1 = productsCatalog.find((p) => p.slug === 'wox-x1-4t')!;
  const x2 = productsCatalog.find((p) => p.slug === 'wox-x2-4t')!;
  const flagshipPair: ProductRecord[] = [x1, x2];

  const extendedRange = productsCatalog.filter((p) =>
    ['wox-z1-4t', 'wox-z3-4t', 'wox-x3-petrol'].includes(p.slug),
  );

  const triggerPreview = (product: ProductRecord) => {
    onSelectProduct({
      id: product.slug === 'wox-x1-4t' ? 'x1' : 'x2',
      shortCode: product.slug === 'wox-x1-4t' ? 'X1' : 'X2',
      name: product.name,
      viscosity: product.viscosity ?? '',
      type: product.productType ?? '',
      packSize: product.packSize ?? '',
      identityLabel: product.identityLabel,
      theme: product.theme === 'blue' ? 'blue' : 'maroon',
      imageKey: product.imageKey,
      summary: product.shortDescription,
      sampleNote: product.disclaimer,
    });
  };

  return (
    <section
      id="products"
      className="relative bg-[#16161D] text-[#F6F3F1] overflow-hidden"
    >
      {/* Top Editorial Intro Band */}
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-20 sm:pt-28 lg:pt-32 pb-12 lg:pb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            theme="dark"
            eyebrow="Official Product Range"
            lines={['EXPLORE THE', 'WOX RANGE']}
            description="Now featuring official WOX Lubricants bottle photography — Maroon for X1 & Z1, Ride Blue for X2, Z3 & X3 Petrol."
          />
          <Reveal delay={0.12} className="shrink-0">
            <Button to="/products" variant="ghostLight" size="sm">
              View All Products
            </Button>
          </Reveal>
        </div>
      </div>

      {/* Monumental Full-Bleed 50/50 Flagship Split: X1 4T (Maroon) x X2 4T (Ride Blue) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 w-full">
        {flagshipPair.map((product, index) => {
          const isBlue = product.theme === 'blue';
          const asset = mediaAssets[product.imageKey];

          return (
            <article
              key={product.slug}
              data-cursor="VIEW"
              onClick={() => triggerPreview(product)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  triggerPreview(product);
                }
              }}
              aria-label={`View ${product.name} ${product.viscosity} details`}
              className={`group relative overflow-hidden cursor-pointer focus-visible:outline-offset-[-4px] ${
                isBlue
                  ? 'bg-gradient-to-br from-[#1B4FA8] via-[#12377A] to-[#0B1B3B]'
                  : 'bg-gradient-to-br from-[#5A172B] via-[#43101F] to-[#230710]'
              }`}
            >
              {/* Oversized Ghost Editorial Background Type */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-6 -right-4 sm:-right-8 font-display text-[clamp(8rem,18vw,17rem)] leading-none text-white/[0.06] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:-translate-x-2"
              >
                {product.shortCode}
              </div>

              <div className="relative z-10 flex flex-col justify-between min-h-[540px] sm:min-h-[640px] lg:min-h-[720px] p-5 sm:p-10 lg:p-12 xl:p-14">
                {/* Top Metadata Bar */}
                <div className="flex items-start justify-between gap-4 border-b border-white/18 pb-4 sm:pb-5">
                  <div>
                    <p
                      className={`font-descriptor text-[0.6rem] sm:text-[0.64rem] mb-2 ${
                        isBlue ? 'text-[#C2D8FF]' : 'text-[#E8B93A]'
                      }`}
                    >
                      {product.identityLabel}
                    </p>
                    <h3 className="font-display text-[clamp(2rem,3.8vw,3.4rem)] leading-[0.92] text-white">
                      {product.name}
                    </h3>
                  </div>

                  <span className="inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center border border-white/25 text-white transition-all duration-300 group-hover:bg-white group-hover:text-[#16161D]">
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Official Studio Bottle Presentation w/ Subtle Floating Motion */}
                <div className="my-7 sm:my-9 flex items-center justify-center">
                  <motion.div
                    animate={prefersReduced ? undefined : { y: [0, -8, 0] }}
                    transition={{
                      duration: 4.8 + index * 0.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="relative w-full max-w-[240px] sm:max-w-[290px] lg:max-w-[310px] aspect-[3/4] bg-white p-3.5 sm:p-4 shadow-[0_38px_80px_-24px_rgba(0,0,0,0.65)] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  >
                    <img
                      src={asset.src}
                      alt={asset.alt}
                      loading="lazy"
                      className="h-full w-full object-contain object-center"
                    />
                  </motion.div>
                </div>

                {/* Verified Label Details Strip & CTA */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 border-t border-white/18 pt-5 sm:pt-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                      <div>
                        <p className="font-descriptor text-[0.54rem] text-white/55 mb-0.5">
                          Grade
                        </p>
                        <p className="font-display text-xl sm:text-3xl text-white leading-none">
                          {product.viscosity}
                        </p>
                      </div>
                      <span className="hidden sm:block h-7 w-px bg-white/20" aria-hidden="true" />
                      <div>
                        <p className="font-descriptor text-[0.54rem] text-white/55 mb-0.5">
                          Type
                        </p>
                        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.06em] text-white">
                          {product.productType}
                        </p>
                      </div>
                      <span className="hidden sm:block h-7 w-px bg-white/20" aria-hidden="true" />
                      <div>
                        <p className="font-descriptor text-[0.54rem] text-white/55 mb-0.5">
                          Pack
                        </p>
                        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.06em] text-white">
                          {product.packSize}
                        </p>
                      </div>
                    </div>

                    {product.labelTags && (
                      <div className="flex flex-wrap gap-1.5">
                        {product.labelTags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 bg-white/12 border border-white/15 font-descriptor text-[0.52rem] text-white/90"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <Button
                    variant={isBlue ? 'ghostLight' : 'primary'}
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerPreview(product);
                    }}
                    className={`w-full sm:w-auto ${
                      isBlue
                        ? '!bg-white !text-[#1B4FA8] !border-white hover:!bg-[#0B1B3B] hover:!text-white hover:!border-white'
                        : ''
                    }`}
                  >
                    Explore Product
                  </Button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Extended Official Lineup: Z1 4T · Z3 4T · X3 PETROL */}
      <div className="bg-[#111116] border-t border-[#2B2B36]">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 py-14 sm:py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-descriptor text-[0.64rem] text-[#E8B93A] mb-2">
                Extended Motorcycle Lineup
              </p>
              <h3 className="font-display text-[clamp(1.6rem,3vw,2.35rem)] text-white leading-none">
                Z-SERIES &amp; 2.5 L TOURING
              </h3>
            </div>
            <Link
              to="/products?category=Motorcycle"
              className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#F6F3F1]/75 hover:text-[#E8B93A] transition-colors"
            >
              View All 5 Motorcycle Oils →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {extendedRange.map((item, idx) => {
              const asset = mediaAssets[item.imageKey];
              const isBlue = item.theme === 'blue';
              return (
                <Reveal key={item.slug} delay={idx * 0.08}>
                  <Link
                    to={`/products/${item.slug}`}
                    data-cursor="VIEW"
                    className="group flex flex-col h-full bg-[#191922] border border-[#2B2B36] hover:border-[#D91E2A] transition-colors overflow-hidden"
                  >
                    <div
                      className={`h-1 w-full ${isBlue ? 'bg-[#1B4FA8]' : 'bg-[#43101F]'}`}
                    />
                    <div className="bg-white p-6 aspect-[4/3] flex items-center justify-center overflow-hidden">
                      <img
                        src={asset.src}
                        alt={asset.alt}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 flex flex-1 flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <h4 className="font-display text-xl sm:text-2xl text-white leading-none">
                            {item.name}
                          </h4>
                          <ArrowUpRight className="h-4 w-4 text-[#E8B93A] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                        <p className="mt-2.5 text-[0.84rem] font-semibold text-[#F6F3F1]/82">
                          {item.viscosity} · {item.productType} · {item.packSize}
                        </p>
                      </div>
                      {item.labelTags && (
                        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#2B2B36]">
                          {item.labelTags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 bg-[#242430] font-descriptor text-[0.52rem] text-[#F6F3F1]/75"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
