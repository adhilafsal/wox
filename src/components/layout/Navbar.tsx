import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from '../ui/BrandLogo';
import { Button } from '../ui/Button';

interface DropdownLink {
  label: string;
  to: string;
  description: string;
}

interface NavEntry {
  label: string;
  to?: string;
  matchPaths: string[];
  children?: DropdownLink[];
}

const navEntries: NavEntry[] = [
  { label: 'Home', to: '/', matchPaths: ['/'] },
  {
    label: 'About',
    matchPaths: ['/about', '/journey', '/vision-mission'],
    children: [
      {
        label: 'About WOX',
        to: '/about',
        description: 'Who we are, philosophy & business presence',
      },
      {
        label: 'Our Journey',
        to: '/journey',
        description: 'Verified milestones from 2012 onwards',
      },
      {
        label: 'Vision & Mission',
        to: '/vision-mission',
        description: 'Our purpose and proposed Mission 2030 direction',
      },
    ],
  },
  { label: 'Products', to: '/products', matchPaths: ['/products'] },
  { label: 'Technology', to: '/technology', matchPaths: ['/technology'] },
  {
    label: 'Solutions',
    matchPaths: ['/applications', '/private-label'],
    children: [
      {
        label: 'Applications',
        to: '/applications',
        description: 'Motorcycle, automotive & industrial lubrication',
      },
      {
        label: 'Private Label Solutions',
        to: '/private-label',
        description: 'Custom branding, packaging & partnerships',
      },
    ],
  },
  { label: 'Contact', to: '/contact', matchPaths: ['/contact'] },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const prefersReduced = useReducedMotion();

  const isRouteActive = (entry: NavEntry) => {
    if (entry.to === '/') return pathname === '/';
    return entry.matchPaths.some(
      (path) => pathname === path || pathname.startsWith(`${path}/`),
    );
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeAllMenus = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-400 ease-out ${
          isScrolled || openDropdown
            ? 'bg-[#16161D]/96 backdrop-blur-md border-b border-[#F6F3F1]/10 py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-[#16161D]/88 via-[#16161D]/45 to-transparent py-5 lg:py-6'
        }`}
      >
        <div
          ref={navRef}
          className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12"
        >
          {/* Left: Official Logo Slot */}
          <Link
            to="/"
            onClick={closeAllMenus}
            className="shrink-0 focus-visible:outline-offset-4"
            aria-label="WOX Lubricants — Home"
          >
            <BrandLogo variant="onDark" size={isScrolled ? 'sm' : 'md'} />
          </Link>

          {/* Center / Right: Desktop Navigation with Dropdowns */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-7 2xl:gap-9"
          >
            {navEntries.map((entry) => {
              const active = isRouteActive(entry);
              const isDropdownOpen = openDropdown === entry.label;

              if (entry.children) {
                return (
                  <div
                    key={entry.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(entry.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      aria-expanded={isDropdownOpen}
                      aria-haspopup="menu"
                      onClick={() =>
                        setOpenDropdown((prev) =>
                          prev === entry.label ? null : entry.label,
                        )
                      }
                      className={`relative inline-flex items-center gap-1.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                        active || isDropdownOpen
                          ? 'text-white'
                          : 'text-[#F6F3F1]/74 hover:text-white'
                      }`}
                    >
                      <span>{entry.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-250 ${
                          isDropdownOpen ? 'rotate-180 text-[#D91E2A]' : 'text-[#F6F3F1]/55'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#D91E2A] transition-transform duration-300 origin-left ${
                          active ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          role="menu"
                          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-0 top-full pt-4 w-80"
                        >
                          <div className="bg-[#16161D] border border-[#2B2B36] border-t-2 border-t-[#D91E2A] shadow-[0_24px_60px_rgba(0,0,0,0.6)] divide-y divide-[#2B2B36]/80">
                            {entry.children.map((sub) => {
                              const subActive = pathname === sub.to;
                              return (
                                <Link
                                  key={sub.to}
                                  role="menuitem"
                                  to={sub.to}
                                  onClick={closeAllMenus}
                                  className={`group block px-6 py-4 transition-colors ${
                                    subActive
                                      ? 'bg-[#43101F]/55'
                                      : 'hover:bg-[#1E1E27]'
                                  }`}
                                >
                                  <span
                                    className={`block font-bold uppercase text-[0.76rem] tracking-[0.12em] transition-colors ${
                                      subActive
                                        ? 'text-[#E8B93A]'
                                        : 'text-[#F6F3F1] group-hover:text-white'
                                    }`}
                                  >
                                    {sub.label}
                                  </span>
                                  <span className="mt-1 block text-[0.78rem] leading-[1.5] text-[#F6F3F1]/58">
                                    {sub.description}
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={entry.label}
                  to={entry.to!}
                  onClick={closeAllMenus}
                  className={`relative py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    active ? 'text-white' : 'text-[#F6F3F1]/74 hover:text-white'
                  }`}
                >
                  {entry.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#D91E2A] transition-transform duration-300 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:block">
              <Button
                to="/distributors"
                variant="primary"
                size="sm"
                showArrow={false}
                onClick={closeAllMenus}
              >
                Become a Distributor
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="xl:hidden inline-flex h-10 w-10 items-center justify-center border border-[#F6F3F1]/25 text-[#F6F3F1] hover:border-[#D91E2A] hover:text-white transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Editorial Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div id="mobile-navigation" className="fixed inset-0 z-50 xl:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReduced ? 0 : 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#0D0D12]/80 backdrop-blur-sm"
            />
            <motion.nav
              aria-label="Mobile navigation"
              initial={prefersReduced ? { opacity: 1 } : { x: '100%' }}
              animate={{ x: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: prefersReduced ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col justify-between bg-[#16161D] border-l border-[#2B2B36] px-7 py-7 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#2B2B36]">
                  <Link to="/" onClick={closeAllMenus}>
                    <BrandLogo variant="onDark" size="sm" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#F6F3F1]/20 text-[#F6F3F1] hover:border-[#D91E2A] cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <ul className="mt-6 flex flex-col divide-y divide-[#2B2B36]/80">
                  {navEntries.map((entry) => {
                    const active = isRouteActive(entry);
                    const expanded = mobileExpanded === entry.label;

                    if (entry.children) {
                      return (
                        <li key={entry.label}>
                          <button
                            type="button"
                            onClick={() =>
                              setMobileExpanded((prev) =>
                                prev === entry.label ? null : entry.label,
                              )
                            }
                            aria-expanded={expanded}
                            className={`flex w-full items-center justify-between py-4 font-display text-xl tracking-[0.02em] transition-colors cursor-pointer ${
                              active ? 'text-[#D91E2A]' : 'text-[#F6F3F1]'
                            }`}
                          >
                            <span>{entry.label}</span>
                            <ChevronDown
                              className={`h-5 w-5 transition-transform duration-250 ${
                                expanded ? 'rotate-180 text-[#D91E2A]' : 'text-[#F6F3F1]/55'
                              }`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {expanded && (
                              <motion.ul
                                initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden pb-3 pl-4 border-l border-[#43101F] space-y-2.5"
                              >
                                {entry.children.map((sub) => (
                                  <li key={sub.to}>
                                    <Link
                                      to={sub.to}
                                      onClick={closeAllMenus}
                                      className={`block py-1.5 text-sm font-semibold uppercase tracking-[0.12em] ${
                                        pathname === sub.to
                                          ? 'text-[#E8B93A]'
                                          : 'text-[#F6F3F1]/75 hover:text-white'
                                      }`}
                                    >
                                      {sub.label}
                                    </Link>
                                  </li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </li>
                      );
                    }

                    return (
                      <li key={entry.label}>
                        <Link
                          to={entry.to!}
                          onClick={closeAllMenus}
                          className={`flex items-center justify-between py-4 font-display text-xl tracking-[0.02em] transition-colors ${
                            active
                              ? 'text-[#D91E2A]'
                              : 'text-[#F6F3F1] hover:text-[#E8B93A]'
                          }`}
                        >
                          <span>{entry.label}</span>
                          {active && (
                            <span
                              className="h-1.5 w-6 bg-[#D91E2A]"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-7 mt-7 border-t border-[#2B2B36]">
                <Button
                  to="/distributors"
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={closeAllMenus}
                >
                  Become a Distributor
                </Button>
                <p className="mt-5 font-descriptor text-[0.62rem] text-[#F6F3F1]/50 text-center">
                  Performance for Every Ride
                </p>
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
