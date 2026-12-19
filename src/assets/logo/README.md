# Official WOX Lubricants Logo Slot

No official WOX logo files were present in the project workspace during Phase 1 setup.

Per the brand guidelines, the logo has **not** been redrawn, recreated, or stylized as a fake emblem. Instead, `src/components/ui/BrandLogo.tsx` renders a temporary, plain typographic wordmark placeholder until the approved assets are added here.

## How to install the official logo

1. Add the approved files to this directory:
   - `wox-logo-light.svg` (or `.png`) — for dark Carbon and Maroon backgrounds.
   - `wox-logo-dark.svg` (or `.png`) — for light Mist backgrounds.
2. Open `src/assets/index.ts`.
3. Uncomment the logo imports and assign them to `brandLogos.onDark` and `brandLogos.onLight`.

Do not stretch, rotate, alter colors, or remove required clear space around the official logo assets.
