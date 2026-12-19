# WOX Lubricants — Corporate Website

**Tagline:** Performance for Every Ride  
**Brand Pillars:** Power · Protection · Performance

Production-ready React corporate website for **WOX Lubricants**, built across Phases 1–3 with a cohesive editorial design system anchored in the official WOX Brand Identity Portfolio.

---

## Technologies Used

- **React 19** + **TypeScript 7**
- **Vite 8** (with route-level `React.lazy` code splitting)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM v7**
- **Framer Motion** (`MotionConfig reducedMotion="user"`)
- **Lucide React**
- **@fontsource/montserrat** (locally bundled weights `400`, `500`, `600`, `700`, `700-italic`, `800`, `800-italic`)

---

## Folder Structure

```text
├── public/
│   ├── _redirects                 # Netlify / Cloudflare Pages SPA routing fallback
│   ├── favicon.svg                # Minimal brand-token favicon (replace with approved icon)
│   ├── robots.txt                 # Search crawler directives
│   └── sitemap.xml                # Public route sitemap (update domain before launch)
├── src/
│   ├── assets/
│   │   ├── index.ts               # Centralized media & official logo registry
│   │   ├── images/                # 12 compressed temporary JPG assets (replace here)
│   │   └── logo/README.md         # Drop-in guide for official light & dark WOX logos
│   ├── components/
│   │   ├── forms/
│   │   │   └── EnquiryStatusBanner.tsx   # Loading / validation / submitted / error / unconfigured states
│   │   ├── layout/
│   │   │   ├── Footer.tsx                # Shared corporate footer
│   │   │   ├── Navbar.tsx                # Shared header w/ dropdowns & mobile drawer
│   │   │   └── ScrollToTop.tsx           # Route scroll reset & hash scrolling
│   │   ├── sections/
│   │   │   ├── BrandIntroSection.tsx     # Sticky scroll-synced pillar storytelling
│   │   │   ├── BrandMarquee.tsx          # Kinetic maroon brand ticker
│   │   │   ├── BusinessSolutionsSection.tsx # Interactive capability index + preview stage
│   │   │   ├── CompanyJourneySection.tsx # Scroll-drawn horizontal/vertical timeline
│   │   │   ├── DistributorCtaSection.tsx # Diagonal Maroon × Red CTA band
│   │   │   ├── GlobalPresenceSection.tsx # UAE, India & African Markets export presence
│   │   │   ├── HeroSection.tsx           # Full-bleed cinematic hero w/ parallax
│   │   │   ├── ProductShowcaseSection.tsx# Full-bleed 50/50 X1 Maroon × X2 Blue stage
│   │   │   └── WhyWoxSection.tsx         # Editorial values showcase
│   │   └── ui/
│   │       ├── BrandLogo.tsx             # Strict logo artwork slot (never redrawn)
│   │       ├── Button.tsx                # Unified Link / anchor / button CTAs
│   │       ├── CustomCursor.tsx          # Subtle desktop-only pointer enhancer
│   │       ├── ErrorBoundary.tsx         # Runtime fallback UI
│   │       ├── MediaFrame.tsx            # Aspect-ratio-locked asset wrapper
│   │       ├── PageHero.tsx              # Reusable internal-page hero + breadcrumbs
│   │       ├── PageTransition.tsx        # Smooth route entrance/exit motion
│   │       ├── Reveal.tsx                # Reduced-motion-safe scroll reveals
│   │       ├── ScrollProgress.tsx        # Fixed top reading rail
│   │       └── SectionHeader.tsx         # Eyebrow + ExtraBold Italic heading block
│   ├── data/
│   │   ├── companyPagesData.ts    # Editable copy for Vision/Mission/2030, Journey, Tech, Apps, PL
│   │   ├── productsData.ts        # Centralized product catalog source of truth
│   │   └── siteContent.ts         # Core brand info, homepage pillars & business solutions
│   ├── hooks/
│   │   └── usePageMeta.ts         # Dynamic title, description, canonical, OG & Twitter tags
│   ├── lib/
│   │   └── enquiryHandlers.ts     # Shared validation, honeypot spam check & API service
│   ├── pages/
│   │   ├── AboutPage.tsx
│   │   ├── ApplicationsPage.tsx
│   │   ├── ContactPage.tsx
│   │   ├── DistributorPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── JourneyPage.tsx
│   │   ├── NotFoundPage.tsx
│   │   ├── PrivateLabelPage.tsx
│   │   ├── ProductDetailPage.tsx
│   │   ├── ProductsPage.tsx
│   │   ├── TechnologyPage.tsx
│   │   └── VisionMissionPage.tsx
│   ├── App.tsx                    # Router, lazy routes, AnimatePresence, ErrorBoundary
│   ├── index.css                  # Tailwind v4 @theme palette & typography classes
│   └── main.tsx                   # Bundled Montserrat font imports & React root
├── .env.example                   # Environment variable template (no secrets)
├── index.html                     # SEO defaults + verified JSON-LD Organization/WebSite
├── vercel.json                    # Vercel SPA rewrite configuration
└── vite.config.ts
```

---

## Website Routes

| Route | Page |
| :--- | :--- |
| `/` | Home |
| `/about` | About WOX |
| `/journey` | Our Journey (verified milestones: 2012, 2020, 2022, Expansion) |
| `/vision-mission` | Vision, Mission & proposed Mission 2030 (editable) |
| `/products` | Product Catalog (Category tabs, Verified Grade filter, Search, Clear) |
| `/products/:slug` | Reusable Product Detail template |
| `/technology` | Technology & Quality (5 accessible chapters) |
| `/applications` | Applications (Motorcycle, Automotive, Industrial) |
| `/private-label` | Private Label Solutions + dedicated enquiry form |
| `/distributors` | Become a Distributor + 9-field validated enquiry form |
| `/contact` | Contact Us + validated contact form + placeholders |
| `*` | Branded 404 fallback |

---

## Product Data Management

All catalog entries live in `src/data/productsData.ts`. To add or update a product without touching page components:

1. Add or edit an entry inside `productsCatalog` (with a unique `slug`, `category`, `isPlaceholder: false`, verified `viscosity`, `productType`, `packSize`, `imageKey`, `verifiedSpecs`, `highlights`, and `disclaimer`).
2. Add the official product photo to `src/assets/images/` and register it in `src/assets/index.ts`.
3. The `/products` filters, verified viscosity dropdown, search, `/products/:slug` detail view, related entries, and footer links update automatically.

Currently confirmed packaging examples:
- **WOX X1 4T** — `10W-30`, `Synthetic Blend`, `800 mL`, Maroon packaging identity (`#43101F`).
- **WOX X2 4T** — `20W-40`, `Synthetic Blend`, `1 L`, Ride Blue packaging identity (`#1B4FA8`).

Automotive and Industrial catalog entries remain clearly labelled sample placeholders until confirmed SKUs are supplied.

---

## Asset Replacement Guide

Every visual is registered in `src/assets/index.ts`. Replace the file inside `src/assets/` keeping the same key to update all pages simultaneously.

### 1. Official Brand Assets
- **`src/assets/logo/`** — Currently **pending**. Export the official transparent **WOX Lubricants** logos (light for dark/maroon backgrounds, dark for light Mist backgrounds) into this folder and uncomment the imports in `src/assets/index.ts`. **Never redraw, retype, stretch, rotate, or recolor the official logo.** Maintain clear space `X` (height of the letter `O`) and minimum digital width `90px`.

### 2. Temporary Product Mockups *(replace with official studio photography)*
| Asset Key | File | Current Size | Replace With |
| :--- | :--- | :--- | :--- |
| `productX1` | `src/assets/images/product-x1-bottle.jpg` | 864×1152 (66 KB) | Official WOX X1 4T 10W-30 maroon bottle photo |
| `productX2` | `src/assets/images/product-x2-bottle.jpg` | 864×1152 (69 KB) | Official WOX X2 4T 20W-40 blue bottle photo |

### 3. Temporary Sample Photography *(replace with approved brand campaign photos)*
| Asset Key | File | Current Size | Usage |
| :--- | :--- | :--- | :--- |
| `heroMotorcycle` | `src/assets/images/hero-motorcycle.jpg` | 1344×756 (118 KB) | Homepage hero & Motorcycle application |
| `pillarPower` | `src/assets/images/pillar-power.jpg` | 1152×864 (157 KB) | Power pillar & Technology |
| `pillarProtection` | `src/assets/images/pillar-protection.jpg` | 1152×864 (152 KB) | Protection pillar, About & Technology |
| `pillarPerformance` | `src/assets/images/pillar-performance.jpg` | 1152×864 (120 KB) | Performance pillar, Vision & Journey |
| `whyWoxEditorial` | `src/assets/images/why-wox-editorial.jpg` | 864×1152 (144 KB) | Why WOX, About & Journey |

### 4. Illustrative Business Visuals *(not official retail products)*
| Asset Key | File | Current Size | Usage |
| :--- | :--- | :--- | :--- |
| `bizAutomotive` | `src/assets/images/biz-automotive.jpg` | 1152×864 (179 KB) | Automotive lubricants & Applications |
| `bizIndustrial` | `src/assets/images/biz-industrial.jpg` | 1152×864 (181 KB) | Industrial lubricants & Technology |
| `bizPrivateLabel` | `src/assets/images/biz-private-label.jpg` | 1152×864 (162 KB) | Private-label manufacturing line |
| `bizPackaging` | `src/assets/images/biz-packaging.jpg` | 1152×864 (90 KB) | Illustrative custom packaging mockups |
| `bizDistribution` | `src/assets/images/biz-distribution.jpg` | 1152×864 (200 KB) | International port/logistics & Global Presence |

---

## Enquiry Forms & Backend Integration

All three forms (**Distributor**, **Private Label**, **Contact**) share `src/lib/enquiryHandlers.ts`:

- Client-side validation for required fields, email format, phone format, and minimum message length.
- Hidden `website` honeypot spam-protection field.
- Accessible labels, `aria-invalid`, `role="alert"`, and `role="status"` feedback via `EnquiryStatusBanner.tsx`.
- **No fake delivery confirmations:** Until `VITE_ENQUIRY_API_ENDPOINT` is configured, valid submissions display an honest *endpoint not configured* status.

When connecting an API, email worker, CRM webhook, or Supabase Edge Function, point `VITE_ENQUIRY_API_ENDPOINT` at an HTTPS endpoint accepting:

```json
{
  "kind": "distributor | private_label | contact",
  "submittedAt": "2026-12-19T12:00:00.000Z",
  "data": { "...validated form fields..." }
}
```

Return HTTP `2xx` (optionally `{ "reference": "WOX-1234" }`) to trigger the success banner.

---

## Environment Variables

Copy `.env.example` to `.env`:

```env
VITE_SITE_URL=                # e.g. https://www.woxlubricants.com (for canonical & og:url)
VITE_ENQUIRY_API_ENDPOINT=    # HTTPS POST endpoint for enquiry forms
```

Never place secret API keys or private credentials in `VITE_*` variables.

---

## Commands

```bash
npm install         # Install dependencies
npm run dev         # Start development server (HMR)
npm run lint        # Run oxlint across the repository
npm run build       # Type-check (tsc -b) and build production bundle to dist/
npm run preview     # Preview production build locally
```

*(On Windows PowerShell where script execution policy restricts `npm.ps1`, use `npm.cmd`.)*

---

## Deployment Preparation Notes

- **Build command:** `npm run build` · **Output directory:** `dist`
- **SPA Routing Fallbacks included:**
  - Netlify / Cloudflare Pages: `public/_redirects`
  - Vercel: `vercel.json`
- Before launch:
  1. Set `VITE_SITE_URL` and `VITE_ENQUIRY_API_ENDPOINT` in your host dashboard.
  2. Replace `https://YOUR-PRODUCTION-DOMAIN` in `public/sitemap.xml` and uncomment the sitemap line in `public/robots.txt`.
  3. Update JSON-LD `url`, `sameAs`, and `contactPoint` in `index.html` once verified.

---

## Checklist of Information & Assets Still Required from WOX

- [ ] Official transparent light & dark WOX logo files (`.svg` or high-res `.png`) placed in `src/assets/logo/`
- [ ] Official studio product photos for **WOX X1 4T** and **WOX X2 4T** (plus technical data sheets if publishing)
- [ ] Official Automotive & Industrial product names, grades, pack sizes, and photos
- [ ] Final approved campaign, workshop, manufacturing, and packaging photography
- [ ] Stakeholder review/approval of proposed **Vision, Mission & Mission 2030** copy (`src/data/companyPagesData.ts`)
- [ ] Official UAE, Kerala, and Bengaluru street addresses, email addresses, phone numbers, and social media URLs
- [ ] Production domain name (for canonical URLs, `sitemap.xml`, `robots.txt`, and JSON-LD)
- [ ] Live enquiry backend endpoint (`VITE_ENQUIRY_API_ENDPOINT`) — Email API, CRM, or Supabase Edge Function
