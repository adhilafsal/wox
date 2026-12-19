import { ArrowLeft, ArrowUpRight, Info } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { mediaAssets } from '../assets';
import { DistributorCtaSection } from '../components/sections/DistributorCtaSection';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { getProductBySlug, productsCatalog } from '../data/productsData';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = slug ? getProductBySlug(slug) : undefined;

  usePageMeta({
    title: product
      ? `${product.name} — WOX Lubricants`
      : 'Product Not Found — WOX Lubricants',
    description:
      product?.shortDescription ??
      'Explore confirmed WOX Lubricants product packaging identities and categories.',
    canonicalPath: product ? `/products/${product.slug}` : undefined,
  });

  if (!product) {
    return (
      <section className="min-h-[75vh] bg-[#16161D] text-[#F6F3F1] flex items-center pt-32 pb-20">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 text-center">
          <p className="font-descriptor text-[0.7rem] text-[#E8B93A] mb-4">
            Catalog Notice
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-white">
            PRODUCT NOT FOUND
          </h1>
          <p className="mt-5 text-[1rem] text-[#F6F3F1]/70 max-w-md mx-auto">
            The requested product listing could not be found in the current catalog.
          </p>
          <div className="mt-8">
            <Button to="/products" variant="primary" size="md">
              Back to Products
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const asset = mediaAssets[product.imageKey];
  const isBlue = product.theme === 'blue';
  const isMaroon = product.theme === 'maroon';
  const related = productsCatalog.filter((p) => p.slug !== product.slug).slice(0, 3);

  const heroSurface = isBlue
    ? 'bg-gradient-to-br from-[#1B4FA8] via-[#12326D] to-[#0B1B3B]'
    : isMaroon
      ? 'bg-gradient-to-br from-[#5A172B] via-[#43101F] to-[#230710]'
      : 'bg-[#16161D]';

  return (
    <>
      {/* Product Detail Hero */}
      <section className={`relative text-white pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-28 overflow-hidden ${heroSurface}`}>
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-6 bottom-0 font-display text-[clamp(8rem,22vw,20rem)] leading-none text-white/[0.05]"
        >
          {product.shortCode}
        </span>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 font-descriptor text-[0.66rem] text-white/75 hover:text-white transition-colors mb-10"
          >
            <ArrowLeft className="h-4 w-4 text-[#E8B93A]" />
            <span>Back to All Products</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Image Stage */}
            <Reveal className="lg:col-span-5">
              <div
                className={`relative aspect-[3/4] max-w-sm sm:max-w-md mx-auto lg:mx-0 overflow-hidden shadow-[0_38px_80px_-24px_rgba(0,0,0,0.6)] ring-1 ring-white/15 ${
                  asset.isStudioCutout ? 'bg-white p-6 sm:p-8 flex items-center justify-center' : ''
                }`}
              >
                <img
                  src={asset.src}
                  alt={asset.alt}
                  className={`h-full w-full ${
                    asset.isStudioCutout ? 'object-contain' : 'object-cover'
                  }`}
                />
                {product.isPlaceholder && (
                  <span className="absolute bottom-4 left-4 px-3 py-1 bg-[#16161D]/80 backdrop-blur-sm border border-white/15 font-descriptor text-[0.58rem] text-[#E8B93A]">
                    Sample Placeholder
                  </span>
                )}
              </div>
            </Reveal>

            {/* Primary Info */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <p className="font-descriptor text-[0.68rem] text-[#E8B93A] mb-4">
                {product.category} Lubricants · {product.identityLabel}
              </p>
              <h1 className="font-display text-[clamp(2.6rem,5.6vw,4.8rem)] leading-[0.92] text-white">
                {product.name}
              </h1>

              {!product.isPlaceholder && (
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <span
                    className={`px-4 py-2 text-[0.8rem] font-bold uppercase tracking-[0.14em] ${
                      isBlue ? 'bg-white text-[#1B4FA8]' : 'bg-[#D91E2A] text-white'
                    }`}
                  >
                    {product.viscosity}
                  </span>
                  <span className="px-4 py-2 border border-white/25 text-[0.76rem] font-medium uppercase tracking-[0.14em]">
                    {product.productType}
                  </span>
                  <span className="px-4 py-2 border border-white/25 text-[0.76rem] font-medium uppercase tracking-[0.14em] text-white/85">
                    {product.packSize}
                  </span>
                </div>
              )}

              <p className="mt-7 text-[1.05rem] leading-[1.78] text-white/82 max-w-2xl">
                {product.description}
              </p>

              <ul className="mt-7 space-y-2.5">
                {product.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-center gap-3 text-[0.94rem] text-white/86"
                  >
                    <span className="h-1.5 w-4 bg-[#E8B93A] shrink-0" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap gap-3.5">
                <Button
                  to="/distributors"
                  variant={isBlue ? 'ghostLight' : 'primary'}
                  size="lg"
                  className={
                    isBlue
                      ? '!bg-white !text-[#1B4FA8] !border-white hover:!bg-[#0B1B3B] hover:!text-white'
                      : ''
                  }
                >
                  Business Enquiry
                </Button>
                <Button to="/contact" variant="ghostLight" size="lg" showArrow={false}>
                  Contact WOX
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Verified Specifications Table */}
      <section className="bg-[#F6F3F1] text-[#16161D] py-20 sm:py-24 lg:py-32">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="font-descriptor text-[0.7rem] text-[#D91E2A] mb-3">
                Verified Details
              </p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[0.96] text-[#16161D]">
                PRODUCT OVERVIEW
              </h2>
              <div className="mt-6 flex items-start gap-3 border-l-2 border-[#43101F] pl-4 py-1 text-[0.86rem] leading-[1.65] text-[#16161D]/72">
                <Info className="h-4 w-4 text-[#43101F] shrink-0 mt-0.5" />
                <span>{product.disclaimer}</span>
              </div>
            </div>

            <div className="lg:col-span-7 border-t border-[#16161D]/15 divide-y divide-[#16161D]/15">
              {product.verifiedSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 py-5 items-baseline"
                >
                  <dt className="sm:col-span-5 font-descriptor text-[0.66rem] text-[#16161D]/55">
                    {spec.label}
                  </dt>
                  <dd className="sm:col-span-7 text-[1rem] font-bold text-[#16161D]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </div>
          </div>

          {/* Related Catalog Entries */}
          <div className="mt-24 pt-16 border-t border-[#16161D]/15">
            <h2 className="font-display text-2xl sm:text-3xl text-[#16161D] mb-10">
              EXPLORE OTHER ENTRIES
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/products/${item.slug}`}
                  className="group block bg-white border border-[#16161D]/10 hover:border-[#43101F] transition-colors overflow-hidden"
                >
                  <div
                    className={`aspect-[4/3] overflow-hidden ${
                      mediaAssets[item.imageKey].isStudioCutout
                        ? 'bg-white p-5 flex items-center justify-center'
                        : 'bg-[#16161D]'
                    }`}
                  >
                    <img
                      src={mediaAssets[item.imageKey].src}
                      alt={mediaAssets[item.imageKey].alt}
                      loading="lazy"
                      className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                        mediaAssets[item.imageKey].isStudioCutout
                          ? 'object-contain'
                          : 'object-cover'
                      }`}
                    />
                  </div>
                  <div className="p-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-descriptor text-[0.58rem] text-[#D91E2A] mb-1.5">
                        {item.category}
                      </p>
                      <p className="font-display text-xl text-[#16161D] leading-tight">
                        {item.name}
                      </p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-[#43101F] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <DistributorCtaSection onBecomeDistributor={() => navigate('/distributors')} />
    </>
  );
}
