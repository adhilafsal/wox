import { Link } from 'react-router-dom';
import { brandInfo } from '../../data/siteContent';
import { productsCatalog } from '../../data/productsData';
import { BrandLogo } from '../ui/BrandLogo';

const socialPlaceholders = ['LinkedIn', 'Instagram', 'YouTube', 'Facebook'] as const;
const CURRENT_YEAR = new Date().getFullYear();

const footerNav = [
  { label: 'Home', to: '/' },
  { label: 'About WOX', to: '/about' },
  { label: 'Our Journey', to: '/journey' },
  { label: 'Vision & Mission', to: '/vision-mission' },
  { label: 'Technology & Quality', to: '/technology' },
  { label: 'Become a Distributor', to: '/distributors' },
  { label: 'Contact Us', to: '/contact' },
];

const footerSolutions = [
  { label: 'Applications', to: '/applications' },
  { label: 'Motorcycle Lubricants', to: '/products?category=Motorcycle' },
  { label: 'Automotive Lubricants', to: '/products?category=Automotive' },
  { label: 'Industrial Lubricants', to: '/products?category=Industrial' },
  { label: 'Private Label Solutions', to: '/private-label' },
];

export function Footer() {
  const confirmedProducts = productsCatalog.filter((p) => !p.isPlaceholder);

  return (
    <footer className="bg-[#111116] text-[#F6F3F1] border-t border-[#2B2B36]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-22">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="WOX Lubricants — Home">
              <BrandLogo variant="onDark" size="lg" />
            </Link>
            <p className="mt-5 font-descriptor text-[0.7rem] text-[#E8B93A]">
              {brandInfo.tagline}
            </p>
            <p className="mt-5 max-w-sm text-[0.9rem] leading-[1.7] text-[#F6F3F1]/65">
              Premium lubrication solutions engineered around Power, Protection and
              Performance.
            </p>

            {/* Social Media Placeholders (No invented handles or URLs) */}
            <div className="mt-8">
              <p className="font-descriptor text-[0.62rem] text-[#F6F3F1]/45 mb-3">
                Social Channels (Placeholder)
              </p>
              <div className="flex flex-wrap gap-2">
                {socialPlaceholders.map((platform) => (
                  <span
                    key={platform}
                    className="inline-flex items-center px-3 py-1.5 border border-[#2B2B36] text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#F6F3F1]/45 select-none"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-descriptor text-[0.68rem] text-white mb-5">
              Company
            </h3>
            <ul className="space-y-3">
              {footerNav.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[0.88rem] text-[#F6F3F1]/65 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

            {/* Product Links */}
          <div className="lg:col-span-2">
            <h3 className="font-descriptor text-[0.68rem] text-white mb-5">
              Products
            </h3>
            <ul className="space-y-3">
              {confirmedProducts.map((product) => (
                <li key={product.slug}>
                  <Link
                    to={`/products/${product.slug}`}
                    className="block text-[0.86rem] text-[#F6F3F1]/65 hover:text-white transition-colors"
                  >
                    <span className="block font-medium text-[#F6F3F1]/85">
                      {product.name}
                    </span>
                    <span className="text-[0.74rem] text-[#F6F3F1]/48">
                      {product.viscosity} · {product.packSize}
                    </span>
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/products"
                  className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-[#E8B93A] hover:text-white transition-colors"
                >
                  View Full Range →
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div className="lg:col-span-2">
            <h3 className="font-descriptor text-[0.68rem] text-white mb-5">
              Solutions
            </h3>
            <ul className="space-y-3">
              {footerSolutions.map((solution) => (
                <li key={solution.label}>
                  <Link
                    to={solution.to}
                    className="text-[0.88rem] text-[#F6F3F1]/65 hover:text-white transition-colors"
                  >
                    {solution.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-2">
            <h3 className="font-descriptor text-[0.68rem] text-white mb-5">
              Contact
            </h3>
            <div className="space-y-4 text-[0.85rem] leading-[1.65] text-[#F6F3F1]/58 border-l border-[#43101F] pl-4">
              <div>
                <p className="font-descriptor text-[0.58rem] text-[#F6F3F1]/40 mb-1">
                  Operations
                </p>
                <p>UAE · Kerala &amp; Bengaluru, India</p>
              </div>
              <div>
                <p className="font-descriptor text-[0.58rem] text-[#F6F3F1]/40 mb-1">
                  Email / Phone
                </p>
                <p>Official contact details pending.</p>
              </div>
              <div>
                <Link
                  to="/contact"
                  className="text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-[#D91E2A] hover:text-white transition-colors"
                >
                  Contact Page →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Monumental Editorial Sign-Off */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-[#2B2B36]/55 bg-[#0E0E13] px-5 sm:px-8 lg:px-12 pt-8 pb-2 select-none"
      >
        <p className="font-display text-[clamp(2.8rem,11vw,9.2rem)] leading-[0.82] tracking-[-0.04em] text-[#F6F3F1]/[0.05] text-center whitespace-nowrap">
          PERFORMANCE FOR EVERY RIDE
        </p>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#2B2B36]/80 bg-[#0C0C10]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col sm:flex-row items-center justify-between gap-3 px-5 sm:px-8 lg:px-12 py-5 text-[0.76rem] text-[#F6F3F1]/50">
          <p>© {CURRENT_YEAR} WOX Lubricants. All rights reserved.</p>
          <p className="font-descriptor text-[0.6rem] text-[#F6F3F1]/40">
            WOX Lubricants Corporate Website — Phase 2
          </p>
        </div>
      </div>
    </footer>
  );
}
