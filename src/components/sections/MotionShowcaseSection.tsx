import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { brandVideos, mediaAssets, type MediaAssetKey } from '../../assets';
import { Button } from '../ui/Button';
import { LiquidOilCanvas } from '../ui/LiquidOilCanvas';
import { SectionHeader } from '../ui/SectionHeader';

interface ReelScene {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  caption: string;
  imageKey: MediaAssetKey;
  accent: string;
  objectFit: 'cover' | 'contain';
  panFrom: { x: string; y: string; scale: number };
  panTo: { x: string; y: string; scale: number };
}

const reelScenes: ReelScene[] = [
  {
    id: 'campaign',
    index: '01',
    eyebrow: 'Official Range Campaign',
    title: 'PERFORMANCE FOR EVERY RIDE.',
    caption: 'WOX X1 4T & X2 4T — synthetic blend motorcycle engine oils built for modern riders.',
    imageKey: 'campaignX1X2',
    accent: '#D91E2A',
    objectFit: 'contain',
    panFrom: { x: '0%', y: '1%', scale: 1.0 },
    panTo: { x: '0%', y: '-1%', scale: 1.06 },
  },
  {
    id: 'power',
    index: '02',
    eyebrow: 'Pillar 01 — Power',
    title: 'STRONG, RESPONSIVE POWER.',
    caption: 'Engineered around responsive mechanical feel and bold four-stroke presence.',
    imageKey: 'pillarPower',
    accent: '#D91E2A',
    objectFit: 'cover',
    panFrom: { x: '-2%', y: '0%', scale: 1.08 },
    panTo: { x: '2%', y: '-2%', scale: 1.15 },
  },
  {
    id: 'protection',
    index: '03',
    eyebrow: 'Pillar 02 — Protection',
    title: 'DEFENCE AGAINST WEAR & HEAT.',
    caption: 'Shielding critical moving surfaces under demanding riding conditions.',
    imageKey: 'pillarProtection',
    accent: '#E8B93A',
    objectFit: 'cover',
    panFrom: { x: '2%', y: '-1%', scale: 1.04 },
    panTo: { x: '-1%', y: '2%', scale: 1.13 },
  },
  {
    id: 'performance',
    index: '04',
    eyebrow: 'Pillar 03 — Performance',
    title: 'SMOOTHER. LONGER. BETTER.',
    caption: 'Consistent ride feel from city commutes to open-highway miles.',
    imageKey: 'pillarPerformance',
    accent: '#1B4FA8',
    objectFit: 'cover',
    panFrom: { x: '-2%', y: '1%', scale: 1.05 },
    panTo: { x: '2%', y: '0%', scale: 1.12 },
  },
  {
    id: 'global',
    index: '05',
    eyebrow: 'UAE · India · African Markets',
    title: 'GROWING ACROSS BORDERS.',
    caption: 'Connecting operational roots in the UAE with India and ongoing exports to African markets.',
    imageKey: 'bizDistribution',
    accent: '#E8B93A',
    objectFit: 'cover',
    panFrom: { x: '1%', y: '0%', scale: 1.04 },
    panTo: { x: '-2%', y: '-1%', scale: 1.12 },
  },
];

const SCENE_DURATION_MS = 5200;

export function MotionShowcaseSection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!prefersReduced);

  const hasNativeFilm = Boolean(brandVideos.campaignFilmMp4);
  const scene = reelScenes[activeIndex];
  const asset = mediaAssets[scene.imageKey];

  useEffect(() => {
    if (hasNativeFilm || !isPlaying || prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reelScenes.length);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [hasNativeFilm, isPlaying, prefersReduced]);

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + reelScenes.length) % reelScenes.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % reelScenes.length);

  return (
    <section
      aria-labelledby="motion-reel-heading"
      className="relative bg-[#0E0E13] text-[#F6F3F1] py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-14">
          <div id="motion-reel-heading">
            <SectionHeader
              theme="dark"
              accentColor="gold"
              eyebrow="Brand Film Showcase"
              lines={['WOX IN MOTION.']}
              description="Experience the Power, Protection and Performance story through our interactive animated campaign reel."
            />
          </div>
          <Button to="/products" variant="ghostLight" size="sm" className="self-start lg:self-auto">
            Explore Full Range
          </Button>
        </div>

        {/* Interactive Full-Width Cinema Stage */}
        <div className="relative overflow-hidden border border-[#F6F3F1]/14 bg-[#16161D] shadow-[0_36px_90px_-28px_rgba(0,0,0,0.85)]">
          {/* Responsive Adaptive Aspect Ratio: taller on phone for legibility, widescreen on desktop */}
          <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/9] max-h-[760px] w-full overflow-hidden bg-[#12060B]">
            {hasNativeFilm ? (
              <video
                src={brandVideos.campaignFilmMp4!}
                autoPlay
                muted
                loop
                playsInline
                controls
                poster={mediaAssets.campaignX1X2.src}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <>
                <AnimatePresence mode="sync">
                  <motion.div
                    key={scene.id}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    {/* Subtle Ambient Blurred Backdrop when displaying square campaign art */}
                    {scene.objectFit === 'contain' && (
                      <img
                        src={asset.src}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full object-cover blur-2xl scale-110 opacity-45"
                      />
                    )}
                    <motion.img
                      src={asset.src}
                      alt={asset.alt}
                      initial={
                        prefersReduced
                          ? false
                          : { x: scene.panFrom.x, y: scene.panFrom.y, scale: scene.panFrom.scale }
                      }
                      animate={
                        prefersReduced || !isPlaying
                          ? undefined
                          : { x: scene.panTo.x, y: scene.panTo.y, scale: scene.panTo.scale }
                      }
                      transition={{ duration: SCENE_DURATION_MS / 1000 + 0.6, ease: 'linear' }}
                      className={`absolute inset-0 h-full w-full ${
                        scene.objectFit === 'contain'
                          ? 'object-contain object-center'
                          : 'object-cover object-center'
                      }`}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Live Animated Oil Ribbon & Ember Canvas Layer */}
                <LiquidOilCanvas intensity="vivid" />

                {/* Legible Cinematic Scrims */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E13]/92 via-[#0E0E13]/25 to-[#0E0E13]/35"
                />

                {/* Top Status Pill */}
                <div className="absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 z-10 flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2.5 bg-[#16161D]/75 backdrop-blur-md border border-white/15 px-3.5 py-1.5">
                    <span
                      className={`h-2 w-2 rounded-full ${isPlaying && !prefersReduced ? 'animate-pulse bg-[#D91E2A]' : 'bg-[#F6F3F1]/45'}`}
                      aria-hidden="true"
                    />
                    <span className="font-descriptor text-[0.58rem] sm:text-[0.62rem] text-white/90">
                      {isPlaying && !prefersReduced ? 'Animated Reel Playing' : 'Paused'}
                    </span>
                  </div>

                  <span className="font-display text-sm sm:text-base text-white/80 bg-[#16161D]/70 backdrop-blur-md border border-white/12 px-3 py-1">
                    {scene.index} / 0{reelScenes.length}
                  </span>
                </div>

                {/* Bottom Kinetic Caption & Controls */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-8 lg:p-10">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={scene.id}
                        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="max-w-2xl"
                      >
                        <div className="flex items-center gap-3 mb-2.5">
                          <span
                            className="h-[2px] w-7"
                            style={{ backgroundColor: scene.accent }}
                            aria-hidden="true"
                          />
                          <span className="font-descriptor text-[0.62rem] sm:text-[0.66rem] text-[#E8B93A]">
                            {scene.eyebrow}
                          </span>
                        </div>
                        <h3 className="font-display text-[clamp(1.5rem,3.6vw,2.9rem)] leading-[0.96] text-white">
                          {scene.title}
                        </h3>
                        <p className="mt-2.5 text-[0.86rem] sm:text-[0.96rem] leading-[1.6] text-[#F6F3F1]/80 max-w-xl">
                          {scene.caption}
                        </p>
                      </motion.div>
                    </AnimatePresence>

                    {/* Playback Controls */}
                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Previous scene"
                        className="inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-[#16161D]/70 text-white hover:border-[#D91E2A] hover:bg-[#D91E2A] transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsPlaying((prev) => !prev)}
                        aria-label={isPlaying ? 'Pause animated reel' : 'Play animated reel'}
                        className="inline-flex h-10 px-4 items-center gap-2 border border-[#D91E2A] bg-[#D91E2A] text-white hover:bg-[#B81621] transition-colors cursor-pointer"
                      >
                        {isPlaying ? (
                          <Pause className="h-4 w-4" />
                        ) : (
                          <Play className="h-4 w-4" />
                        )}
                        <span className="font-descriptor text-[0.6rem] hidden sm:inline">
                          {isPlaying ? 'Pause' : 'Play'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Next scene"
                        className="inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-[#16161D]/70 text-white hover:border-[#D91E2A] hover:bg-[#D91E2A] transition-colors cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Interactive Chapter Scrub Rail */}
                  <div className="mt-6 grid grid-cols-5 gap-2">
                    {reelScenes.map((item, idx) => {
                      const active = idx === activeIndex;
                      const past = idx < activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`Play scene ${item.index}: ${item.title}`}
                          className="group relative h-1.5 w-full bg-white/20 overflow-hidden cursor-pointer"
                        >
                          {past && (
                            <span className="absolute inset-0 bg-[#E8B93A]" />
                          )}
                          {active && (
                            <motion.span
                              key={`${item.id}-${isPlaying ? 'play' : 'pause'}`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: isPlaying && !prefersReduced ? 1 : 0.45 }}
                              transition={{
                                duration: isPlaying && !prefersReduced ? SCENE_DURATION_MS / 1000 : 0.3,
                                ease: 'linear',
                              }}
                              className="absolute inset-0 origin-left bg-[#D91E2A]"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
