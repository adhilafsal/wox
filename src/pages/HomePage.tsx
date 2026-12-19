import { useNavigate } from 'react-router-dom';
import { BrandIntroSection } from '../components/sections/BrandIntroSection';
import { BrandMarquee } from '../components/sections/BrandMarquee';
import { BusinessSolutionsSection } from '../components/sections/BusinessSolutionsSection';
import { CompanyJourneySection } from '../components/sections/CompanyJourneySection';
import { DistributorCtaSection } from '../components/sections/DistributorCtaSection';
import { GlobalPresenceSection } from '../components/sections/GlobalPresenceSection';
import { HeroSection } from '../components/sections/HeroSection';
import { MotionShowcaseSection } from '../components/sections/MotionShowcaseSection';
import { ProductShowcaseSection } from '../components/sections/ProductShowcaseSection';
import { WhyWoxSection } from '../components/sections/WhyWoxSection';
import type { ProductPreview } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';

/**
 * Preserves the complete Phase 1 homepage intact while wiring CTAs to Phase 2 routes.
 */
export function HomePage() {
  const navigate = useNavigate();

  usePageMeta({
    title: 'WOX Lubricants — Performance for Every Ride',
    description:
      'Discover WOX Lubricants — premium lubrication solutions engineered around Power, Protection and Performance across motorcycle, automotive, and industrial applications.',
    canonicalPath: '/',
  });

  const handleSelectProduct = (product: ProductPreview) => {
    const slug = product.id === 'x1' ? 'wox-x1-4t' : 'wox-x2-4t';
    navigate(`/products/${slug}`);
  };

  return (
    <>
      <HeroSection />
      <BrandMarquee />
      <BrandIntroSection />
      <ProductShowcaseSection onSelectProduct={handleSelectProduct} />
      <MotionShowcaseSection />
      <WhyWoxSection />
      <CompanyJourneySection onDiscoverJourney={() => navigate('/journey')} />
      <GlobalPresenceSection compact />
      <BusinessSolutionsSection onExploreSolutions={() => navigate('/private-label')} />
      <DistributorCtaSection onBecomeDistributor={() => navigate('/distributors')} />
    </>
  );
}
