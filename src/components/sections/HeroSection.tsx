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

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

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

      {/* Brand-Tuned Atmospheric Scrims — crisp dark left, vivid rider right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#16161D]/92 via-[#16161D]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#16161D]/90 via-transparent to-[#16161D]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_62%,rgba(67,16,31,0.42)_0%,rgba(217,30,42,0.1)_38%,transparent_70%)]"
      />

      {/* Official Diagonal Corner Accent */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute -bottom-1 -left-1 w-40 lg:w-56 h-14 lg:h-20 bg-[#D91E2A]/90"
        style={{ clipPath: 'polygon(0 28%, 0 100%, 100% 100%)' }}
      />

      {/* Top Nav Spacer */}
      <div className="h-20 sm:h-22 shrink-0" aria-hidden="true" />

      {/* Main Responsive Hero Typography & CTAs — fits cleanly above the fold */}
      <motion.div
        style={prefersReduced ? undefined : { y: textY }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 py-6 sm:py-8 lg:py-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-9">
            {/* Official Tagline Eyebrow */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: EASE_HERO }}
              className="mb-4 sm:mb-5 flex flex-wrap items-center gap-x-3.5 gap-y-1.5"
            >
              <span className="inline-block h-[2px] w-8 sm:w-10 bg-[#D91E2A]" aria-hidden="true" />
              <span className="font-descriptor text-[0.64rem] sm:text-[0.74rem] text-[#E8B93A]">
                {brandInfo.tagline}.
              </span>
              <span className="hidden sm:inline-block h-3 w-px bg-[#F6F3F1]/30" aria-hidden="true" />
              <span className="hidden sm:inline-block font-descriptor text-[0.6rem] text-[#F6F3F1]/70">
                UAE · India · Africa Exports
              </span>
            </motion.div>

            {/* Razor-Sharp 2-Line Display Headline (never overlaps rider on desktop/laptop) */}
            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.14, ease: EASE_HERO }}
              className="font-display text-[clamp(2rem,4.9vw,4.55rem)] leading-[0.96] tracking-[-0.025em] text-white"
            >
              <span className="block lg:whitespace-nowrap">POWER YOUR RIDE.</span>
              <span className="block mt-1 sm:mt-1.5 lg:whitespace-nowrap">
                PROTECT YOUR{' '}
                <span className="text-[#D91E2A]">ENGINE.</span>
              </span>
            </motion.h1>

            {/* Supporting Copy & Crisp High-Contrast CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.28, ease: EASE_HERO }}
              className="mt-6 sm:mt-8 flex flex-col gap-5 sm:gap-6"
            >
              <p className="max-w-lg text-[0.94rem] sm:text-[1.02rem] leading-[1.65] text-[#F6F3F1]/90 border-l-2 border-[#D91E2A] pl-4 sm:pl-5">
                Discover WOX Lubricants – premium lubrication solutions engineered
                around <strong className="font-semibold text-white">Power</strong>,{' '}
                <strong className="font-semibold text-white">Protection</strong> and{' '}
                <strong className="font-semibold text-white">Performance</strong>.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 shrink-0">
                <Button href="#products" variant="primary" size="md" className="w-full sm:w-auto">
                  Explore Our Products
                </Button>
                <Button
                  href="#about"
                  variant="ghostLight"
                  size="md"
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
