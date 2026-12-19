import { ArrowUpRight, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { mediaAssets } from '../assets';
import { DistributorCtaSection } from '../components/sections/DistributorCtaSection';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import {
  PRODUCT_CATEGORIES,
  productsCatalog,
  type ProductCategory,
} from '../data/productsData';
import { usePageMeta } from '../hooks/usePageMeta';

const VERIFIED_GRADES = Array.from(
  new Set(
    productsCatalog
      .map((p) => p.viscosity)
      .filter((grade): grade is string => Boolean(grade)),
  ),
);

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState<string>('All');
  const navigate = useNavigate();

  const urlCat = searchParams.get('category');
  const activeCategory: 'All' | ProductCategory =
    urlCat && PRODUCT_CATEGORIES.includes(urlCat as ProductCategory)
      ? (urlCat as ProductCategory)
      : 'All';

  usePageMeta({
    title: 'Products — WOX Lubricants',
    description:
      'Explore the WOX Lubricants catalog featuring confirmed packaging identities WOX X1 4T (10W-30) and WOX X2 4T (20W-40), alongside automotive and industrial categories.',
    canonicalPath: '/products',
  });

  const handleCategoryChange = (category: 'All' | ProductCategory) => {
    if (category === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category }, { replace: true });
    }
  };

  const hasActiveFilters =
    activeCategory !== 'All' || gradeFilter !== 'All' || query.trim().length > 0;

  const clearAllFilters = () => {
    setQuery('');
    setGradeFilter('All');
    handleCategoryChange('All');
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return productsCatalog.filter((product) => {
      const matchesCat =
        activeCategory === 'All' || product.category === activeCategory;
      const matchesGrade =
        gradeFilter === 'All' || product.viscosity === gradeFilter;
      if (!matchesCat || !matchesGrade) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        (product.viscosity?.toLowerCase().includes(q) ?? false) ||
        (product.productType?.toLowerCase().includes(q) ?? false) ||
        product.shortDescription.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, gradeFilter, query]);

  return (
    <>
      <PageHero
        theme="carbon"
        eyebrow="Product Catalog"
        lines={['ENGINEERED FOR', 'EVERY APPLICATION.']}
        description="Browse official WOX Lubricants motorcycle engine oils alongside automotive and industrial category placeholders. All product records are managed centrally."
        imageKey="campaignX1X2"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
      />

      {/* Sticky Category, Verified Grade & Search Bar */}
      <div className="sticky top-[68px] lg:top-[72px] z-30 bg-[#16161D]/96 backdrop-blur-md border-y border-[#2B2B36]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col xl:flex-row xl:items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 py-4">
          {/* Categories */}
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap items-center gap-2"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#D91E2A] border-[#D91E2A] text-white'
                      : 'bg-transparent border-[#2B2B36] text-[#F6F3F1]/72 hover:border-[#F6F3F1]/45 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Verified Spec Filter + Search + Clear */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              aria-label="Filter by verified viscosity grade"
              className="bg-[#1E1E27] border border-[#2B2B36] px-3.5 py-2 text-[0.8rem] font-medium uppercase tracking-[0.1em] text-[#F6F3F1] focus:border-[#D91E2A] focus:outline-none cursor-pointer"
            >
              <option value="All">All Verified Grades</option>
              {VERIFIED_GRADES.map((grade) => (
                <option key={grade} value={grade}>
                  {grade}
                </option>
              ))}
            </select>

            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#F6F3F1]/45"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name or grade..."
                aria-label="Search products"
                className="w-full bg-[#1E1E27] border border-[#2B2B36] pl-10 pr-9 py-2 text-[0.86rem] text-[#F6F3F1] placeholder:text-[#F6F3F1]/40 focus:border-[#D91E2A] focus:outline-none transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#F6F3F1]/50 hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#E8B93A] hover:text-white transition-colors whitespace-nowrap cursor-pointer px-1"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Product Showcase List */}
      <section className="bg-[#F6F3F1] text-[#16161D] py-20 sm:py-24 lg:py-32">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-12 border-b border-[#16161D]/12">
            <p className="font-descriptor text-[0.68rem] text-[#16161D]/60">
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'entry' : 'entries'}
              {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
              {gradeFilter !== 'All' ? ` · ${gradeFilter}` : ''}
            </p>
            <p className="text-[0.82rem] text-[#43101F]/80">
              Only confirmed packaging examples list viscosity &amp; pack details.
            </p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center border border-[#16161D]/12 bg-white">
              <p className="font-display text-2xl text-[#16161D]">
                NO MATCHING PRODUCTS
              </p>
              <p className="mt-3 text-[0.94rem] text-[#16161D]/65">
                Try clearing your filters or searching for another term.
              </p>
              <div className="mt-6">
                <Button
                  variant="primary"
                  size="sm"
                  showArrow={false}
                  onClick={clearAllFilters}
                >
                  Clear All Filters
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-10 lg:space-y-12">
              {filteredProducts.map((product, index) => {
                const asset = mediaAssets[product.imageKey];
                const isBlue = product.theme === 'blue';
                const isMaroon = product.theme === 'maroon';
                const bgPanel = isBlue
                  ? 'bg-[#102A5C] text-white'
                  : isMaroon
                    ? 'bg-[#43101F] text-white'
                    : 'bg-[#16161D] text-[#F6F3F1]';

                return (
                  <Reveal key={product.slug} delay={index * 0.06}>
                    <article
                      data-cursor="VIEW"
                      className={`group grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-[0_26px_60px_-28px_rgba(22,22,29,0.35)] ${bgPanel}`}
                    >
                      {/* Visual Column */}
                      <div
                        className={`relative lg:col-span-5 overflow-hidden flex items-center justify-center ${
                          asset.isStudioCutout
                            ? 'bg-white p-6 sm:p-8 aspect-[4/3] lg:aspect-auto lg:min-h-[380px]'
                            : 'aspect-[16/10] lg:aspect-auto lg:min-h-[360px]'
                        }`}
                      >
                        <img
                          src={asset.src}
                          alt={asset.alt}
                          loading="lazy"
                          decoding="async"
                          className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-105 ${
                            asset.isStudioCutout ? 'object-contain max-h-[360px]' : 'object-cover'
                          }`}
                        />
                        {product.isPlaceholder ? (
                          <span className="absolute top-4 left-4 px-3 py-1 bg-[#16161D]/80 backdrop-blur-sm border border-white/15 font-descriptor text-[0.58rem] text-[#E8B93A]">
                            Sample Placeholder
                          </span>
                        ) : (
                          <span className="absolute top-4 left-4 px-3 py-1 bg-[#43101F] text-white font-descriptor text-[0.56rem]">
                            Official Pack
                          </span>
                        )}
                      </div>

                      {/* Details Column */}
                      <div className="relative lg:col-span-7 p-8 sm:p-11 lg:p-14 flex flex-col justify-between">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none select-none hidden sm:block absolute top-4 right-8 font-display text-[clamp(4.5rem,9vw,8rem)] leading-none text-white/[0.05]"
                        >
                          {product.shortCode}
                        </span>

                        <div className="relative z-10">
                          <div className="flex flex-wrap items-center gap-3 mb-4">
                            <span
                              className={`font-descriptor text-[0.64rem] ${
                                isBlue ? 'text-[#B5D0FF]' : 'text-[#E8B93A]'
                              }`}
                            >
                              {product.category} Lubricants
                            </span>
                            <span className="h-1 w-1 rounded-full bg-white/40" aria-hidden="true" />
                            <span className="font-descriptor text-[0.62rem] text-white/65">
                              {product.identityLabel}
                            </span>
                          </div>

                          <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[0.96] text-white">
                            {product.name}
                          </h2>

                          {!product.isPlaceholder && (
                            <div className="mt-6 space-y-3">
                              <div className="flex flex-wrap items-center gap-2.5">
                                <span
                                  className={`px-3.5 py-1.5 text-[0.76rem] font-bold uppercase tracking-[0.14em] ${
                                    isBlue ? 'bg-[#1B4FA8]' : 'bg-[#D91E2A]'
                                  }`}
                                >
                                  {product.viscosity}
                                </span>
                                <span className="px-3.5 py-1.5 border border-white/25 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-white/90">
                                  {product.productType}
                                </span>
                                <span className="px-3.5 py-1.5 border border-white/25 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-white/80">
                                  {product.packSize}
                                </span>
                              </div>
                              {product.labelTags && (
                                <div className="flex flex-wrap gap-2">
                                  {product.labelTags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="px-2.5 py-1 bg-white/12 border border-white/15 font-descriptor text-[0.56rem] text-white/90"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}

                          <p className="mt-6 text-[0.98rem] leading-[1.75] text-white/78 max-w-xl">
                            {product.shortDescription}
                          </p>
                        </div>

                        <div className="relative z-10 mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                          <Link
                            to={`/products/${product.slug}`}
                            className="inline-flex items-center gap-2 text-[0.76rem] font-bold uppercase tracking-[0.18em] text-white hover:text-[#E8B93A] transition-colors"
                          >
                            <span>View Product</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>

                          <Button
                            to={`/products/${product.slug}`}
                            variant={isBlue ? 'ghostLight' : 'primary'}
                            size="sm"
                            className={
                              isBlue
                                ? '!bg-white !text-[#1B4FA8] !border-white hover:!bg-[#0B1B3B] hover:!text-white'
                                : ''
                            }
                          >
                            View Details
                          </Button>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <DistributorCtaSection onBecomeDistributor={() => navigate('/distributors')} />
    </>
  );
}
