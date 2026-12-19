# Optional Brand Video Assets

The homepage hero (`HeroSection.tsx`) and campaign showcase (`MotionShowcaseSection.tsx`) currently run **GPU-accelerated animated motion reels** paired with the **LiquidOilCanvas** particle layer so every device receives smooth 60fps cinema-grade motion immediately with zero broken media.

To swap in native MP4/WebM brand films later:
1. Add compressed H.264 `.mp4` files here (recommended: 1080p, muted, < 6 MB for fast mobile loading):
   - `wox-hero-loop.mp4`
   - `wox-campaign-film.mp4`
2. Open `src/assets/index.ts`, import the files, and assign them to `brandVideos.heroLoopMp4` and `brandVideos.campaignFilmMp4`.
