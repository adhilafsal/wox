import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { brandVideos, mediaAssets, type MediaAssetKey } from '../../assets';
import { brandInfo } from '../../data/siteContent';
import { Button } from '../ui/Button';
import { LiquidOilCanvas } from '../ui/LiquidOilCanvas';

const EASE_HERO: [number, number, number, number] = [0.22, 1, 0.36, 1];
const HERO_SCENE_MS = 6000;

const heroScenes: Array<{
  id: string;
  imageKey: MediaAssetKey;
  label: string;
  pos: string;
  fromScale: number;
  toScale: number;
}> = [
  {
    id: 'ride',
    imageKey: 'heroMotorcycle',
    label: 'Power',
    pos: 'object-[72%_center] md:object-[68%_center]',
    fromScale: 1.04,
    toScale: 1.12,
  },
  {
    id: 'protect',
    imageKey: 'pillarProtection',
    label: 'Protection',
    pos: 'object-center',
    fromScale: 1.06,
    toScale: 1.14,
  },
  {
    id: 'perform',
    imageKey: 'pillarPerformance',
    label: 'Performance',
    pos: 'object-center',
    fromScale: 1.04,
    toScale: 1.11,
  },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!prefersReduced);

  const hasNativeVideo = Boolean(brandVideos.heroLoopMp4);
  const activeScene = heroScenes[sceneIndex];

  useEffect(() => {
    if (hasNativeVideo || !isPlaying || prefersReduced) return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % heroScenes.length);
    }, HERO_SCENE_MS);
    return () => window.clearInterval(timer);
  }, [hasNativeVideo, isPlaying, prefersReduced]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.15]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#16161D]"
    >
      {/* Full-Bleed Animated Background Video / Multi-Scene Ken Burns Loop */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: bgY }}
        className="absolute inset-0 will-change-transform"
      >
        {hasNativeVideo ? (
          <video
            src={brandVideos.heroLoopMp4!}
            autoPlay
            muted
            loop
            playsInline
            poster={mediaAssets.heroMotorcycle.src}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <AnimatePresence mode="sync">
            <motion.img
              key={activeScene.id}
              src={mediaAssets[activeScene.imageKey].src}
              alt=""
              loading="eager"
              decoding="sync"
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, scale: activeScene.fromScale }
              }
              animate={
                prefersReduced
                  ? { opacity: 1 }
                  : {
                      opacity: 1,
                      scale: isPlaying ? activeScene.toScale : activeScene.fromScale,
                    }
              }
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.0, ease: EASE_HERO },
                scale: { duration: HERO_SCENE_MS / 1000 + 0.8, ease: 'linear' },
              }}
              className={`absolute inset-0 h-full w-full object-cover ${activeScene.pos}`}
            />
          </AnimatePresence>
        )}
      </motion.div>

      {/* Live Subtle Flowing Oil & Ember Canvas */}
      <LiquidOilCanvas intensity="subtle" />

      {/* Brand-Tuned Atmospheric Scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#16161D]/96 via-[#16161D]/74 to-[#16161D]/28"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#16161D] via-transparent to-[#16161D]/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_66%,rgba(67,16,31,0.52)_0%,rgba(217,30,42,0.12)_35%,transparent_72%)]"
      />

      {/* Official Diagonal Corner Accent */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute -bottom-1 -left-1 w-44 lg:w-64 h-16 lg:h-24 bg-[#D91E2A]/85"
        style={{ clipPath: 'polygon(0 28%, 0 100%, 100% 100%)' }}
      />

      {/* Top Nav Spacer */}
      <div className="h-20 sm:h-24 shrink-0" aria-hidden="true" />

      {/* Main Responsive Hero Typography & CTAs */}
      <motion.div
        style={prefersReduced ? undefined : { y: textY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-9">
            {/* Official Tagline Eyebrow */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_HERO }}
              className="mb-5 sm:mb-6 flex flex-wrap items-center gap-x-4 gap-y-2"
            >
              <span className="inline-block h-[2px] w-8 sm:w-10 bg-[#D91E2A]" aria-hidden="true" />
              <span className="font-descriptor text-[0.64rem] sm:text-[0.76rem] text-[#E8B93A]">
                {brandInfo.tagline}.
              </span>
              <span className="hidden sm:inline-block h-3 w-px bg-[#F6F3F1]/25" aria-hidden="true" />
              <span className="hidden sm:inline-block font-descriptor text-[0.62rem] text-[#F6F3F1]/58">
                UAE · India · Africa Exports
              </span>
            </motion.div>

            {/* Monumental Fluid Display Headline (safe from 320px to 1920px+) */}
            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.16, ease: EASE_HERO }}
              className="font-display text-[clamp(2.2rem,8.4vw,6.8rem)] leading-[0.91] tracking-[-0.03em] text-[#F6F3F1]"
            >
              <span className="block">POWER YOUR RIDE.</span>
              <span className="block mt-1.5 sm:mt-2">
                PROTECT YOUR{' '}
                <span className="text-[#D91E2A]">ENGINE.</span>
              </span>
            </motion.h1>

            {/* Supporting Copy & Dual CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.34, ease: EASE_HERO }}
              className="mt-7 sm:mt-10 flex flex-col lg:flex-row lg:items-center gap-6 sm:gap-8 lg:gap-12"
            >
              <p className="max-w-md text-[0.94rem] sm:text-[1.05rem] leading-[1.68] text-[#F6F3F1]/82 border-l-2 border-[#D91E2A] pl-4 sm:pl-5">
                Discover WOX Lubricants – premium lubrication solutions engineered
                around <strong className="font-semibold text-white">Power</strong>,{' '}
                <strong className="font-semibold text-white">Protection</strong> and{' '}
                <strong className="font-semibold text-white">Performance</strong>.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
                <Button href="#products" variant="primary" size="lg" className="w-full sm:w-auto">
                  Explore Our Products
                </Button>
                <Button
                  href="#about"
                  variant="ghostLight"
                  size="lg"
                  showArrow={false}
                  className="w-full sm:w-auto"
                >
                  Discover WOX
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Right Vertical Scroll Callout */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE_HERO }}
            className="hidden lg:flex lg:col-span-3 justify-end pb-2"
          >
            <a
              href="#about"
              className="group inline-flex items-center gap-3 border-b border-[#F6F3F1]/25 pb-2.5 text-[#F6F3F1]/75 hover:border-[#D91E2A] hover:text-white transition-colors"
            >
              <span className="font-descriptor text-[0.65rem]">Scroll to Explore</span>
              <ArrowDownRight className="h-4 w-4 text-[#D91E2A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Status & Ambient Scene Controls */}
      <div className="relative z-10 border-t border-[#F6F3F1]/12 bg-[#16161D]/55 backdrop-blur-[2px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 sm:px-8 lg:px-12 py-3 md:pl-48 lg:pl-68">
          <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-1">
            {heroScenes.map((scene, index) => {
              const active = index === sceneIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setSceneIndex(index)}
                  className="group inline-flex items-center gap-2 py-1 cursor-pointer"
                  aria-label={`Switch hero scene to ${scene.label}`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-transform ${
                      active ? 'scale-125' : 'opacity-45'
                    }`}
                    style={{
                      backgroundColor:
                        index === 0 ? '#D91E2A' : index === 1 ? '#E8B93A' : '#1B4FA8',
                    }}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-descriptor text-[0.6rem] sm:text-[0.64rem] transition-colors ${
                      active ? 'text-white' : 'text-[#F6F3F1]/55 group-hover:text-white/85'
                    }`}
                  >
                    {scene.label}
                  </span>
                </button>
              );
            })}
          </div>

          {!hasNativeVideo && !prefersReduced && (
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause background animation' : 'Play background animation'}
              className="inline-flex items-center gap-2 font-descriptor text-[0.58rem] text-[#F6F3F1]/70 hover:text-white transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5 text-[#D91E2A]" /> : <Play className="h-3.5 w-3.5 text-[#D91E2A]" />}
              <span className="hidden xs:inline">{isPlaying ? 'Motion On' : 'Paused'}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
