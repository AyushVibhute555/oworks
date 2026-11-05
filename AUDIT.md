# Phase 0: Comprehensive Codebase & Architecture Audit
**Project:** Oworks Marketing Tech Pvt Ltd (`oworks.vercel.app`)  
**Repository:** `c:\Users\ayush\Downloads\oworks`  
**Date:** 29 October 2026  
**Status:** Audit Complete — No code changes made. Awaiting approval on decisions and Plan.

---

## 1.1 Stack and Build Configuration

| Component | Detail / Version | Evidence in Codebase |
|---|---|---|
| **Core Framework** | React `18.3.1`, React DOM `18.3.1` | `package.json` |
| **Language** | TypeScript `^5.8.3` | `tsconfig.json`, `tsconfig.app.json` |
| **Routing** | `react-router-dom` `^6.30.1` | `src/App.tsx` (`BrowserRouter`) |
| **Styling** | Tailwind CSS `^3.4.17`, `tailwindcss-animate` `^1.0.7`, `@tailwindcss/typography` `^0.5.16`, `autoprefixer` `^10.4.21`, `postcss` `^8.5.6` | `tailwind.config.ts`, `postcss.config.js`, `src/index.css` |
| **Animation** | `framer-motion` `^13.5.1`, `gsap` `^3.15.0`, `lenis` `^1.3.27` (`lenis/react`) | `package.json`, `src/pages/Index.tsx` |
| **Component Primitives** | Radix UI (26 packages), `cmdk` `^1.1.1`, `embla-carousel-react` `^8.6.0`, `lucide-react` `^0.462.0`, `recharts` `^2.15.4`, `sonner` `^1.7.4`, `vaul` `^0.9.9` | `package.json`, `src/components/ui/` |
| **AI / Chatbot (Demo)** | `@google/generative-ai` `^0.24.1`, `groq-sdk` `^1.6.0`, `react-chatbotify` `^2.5.0` | `package.json`, `src/lib/chatbot.ts` |
| **Build Tool** | Vite `^5.4.19` with `@vitejs/plugin-react-swc` `^3.11.0` | `vite.config.ts` |
| **Template Scaffolding** | `lovable-tagger` `^1.1.13` (Lovable / GPT Engineer template artifact) | `vite.config.ts`, `package.json` |
| **Deployment & Server** | Vercel (deployed at `oworks.vercel.app`), No `vercel.json` present | Root directory inspection |
| **Rendering Model** | **100% Client-Side SPA (Single Page Application)**. `index.html` contains only metadata and an empty `<div id="root"></div>`. No HTML is pre-rendered; server delivers blank document to crawlers. | `index.html:36` |

---

## 1.2 Routes, Components, and Design Tokens

### Current Routes in `src/App.tsx`
- `/` &rarr; `Index` (`src/pages/Index.tsx`)
- `/about` &rarr; `About` (`src/pages/About.tsx`)
- `/services` &rarr; `Services` (`src/pages/Services.tsx`)
- `/services/:slug` &rarr; `ServiceDetail` (`src/pages/ServiceDetail.tsx`)
- `/work` &rarr; `Work` (`src/pages/Work.tsx`)
- `/work/:slug` &rarr; `WorkDetail` (`src/pages/WorkDetail.tsx`)
- `/partnerships` &rarr; `Partnerships` (`src/pages/Partnerships.tsx`)
- `/films` &rarr; `Films` (`src/pages/Films.tsx`)
- `/films/:slug` &rarr; `FilmDetail` (`src/pages/FilmDetail.tsx`)
- `/insights` &rarr; `Insights` (`src/pages/Insights.tsx` — stub: "Coming soon...")
- `/careers` &rarr; `Careers` (`src/pages/Careers.tsx` — stub: "Coming soon...")
- `/privacy` &rarr; `Privacy` (`src/pages/Privacy.tsx` — stub: "Coming soon...")
- `/terms` &rarr; `Terms` (`src/pages/Terms.tsx` — stub: "Coming soon...")
- `/contact` &rarr; `Contact` (`src/pages/Contact.tsx`)
- `*` &rarr; `NotFound` (`src/pages/NotFound.tsx`)

### Orphaned / Unrouted Pages in `src/pages/`
- `src/pages/Industries.tsx` & `src/pages/IndustryDetail.tsx` (commented out in `App.tsx` lines 23–24)
- `src/pages/Blog.tsx` & `src/pages/BlogDetail.tsx` (legacy template pages)

### Component Inventory
1. **Layout (`src/components/layout/`)**:
   - `Layout.tsx`: Standard wrapper with `<Header />` and `<Footer />`.
   - `Header.tsx`: Fixed top bar with scroll state (`scrollY > 50`), SlideTabs navigation, mobile fullscreen dialog.
   - `Footer.tsx`: 4-column footer with hardcoded navigation, company details, copyright.
2. **Shared (`src/components/shared/`)**:
   - `ClientMarquee.tsx`: Endless CSS keyframe marquee with 3 hospital logos.
   - `ContactForm.tsx`: Standalone form with Zod schema and simulated 500ms timeout submission.
   - `HorizontalScrollGallery.tsx`: 300vh scroll-jacked horizontal transform using Framer Motion.
   - `InvestmentEstimator.tsx`: Interactive pricing calculator with range sliders and tier add-ons.
   - `PlaceholderImage.tsx`: Box with "Image placeholder — replace".
   - `ProjectCard.tsx`: Standard card with `aspect-[16/10]` or `aspect-[4/5]`, hover overlay.
   - `ScrollReveal.tsx`: Component-level framer-motion reveal on scroll.
   - `ScrollToTop.tsx`: Resets window scroll position upon route change.
   - `SectionHeader.tsx`: Layout utility for eyebrow, title, and description.
   - `StackSpread.tsx`: Visual card-stack animation.
3. **UI (`src/components/ui/`)**:
   - 40 Shadcn Radix UI primitives.
   - Custom template UI components: `creative-hero.tsx` (Hero video section), `glyph-portal.tsx` (SVG canvas font zoom engine), `horizontal-feature-reveal.tsx` (sticky horizontal scroll), `interactive-image-accordion.tsx`, `slide-tabs.tsx` (animated pill tabs), `stagger-testimonials.tsx` (testimonial cards), `sticky-content-wrapper.tsx` (sticky scroll container).

### Design Tokens
Declared in `src/index.css` and extended in `tailwind.config.ts`:
- **Colors**:
  - `--background`: `45 20% 98%` (`#FAF8F5`)
  - `--foreground` / `--ink`: `0 0% 10%` (`#1A1A1A`)
  - `--ink-light`: `0 0% 29%` (`#4A4A4A`)
  - `--ink-muted`: `0 0% 48%` (`#7A7A7A`)
  - `--cream`: `45 20% 98%` (`#FAF8F5`)
  - `--cream-dark`: `45 15% 96%` (`#F5F2EB`)
  - `--cream-darker`: `40 12% 93%` (`#ECE7DE`)
  - `--divider` / `--border`: `40 10% 88%` (`#E2DDD5`)
  - `--accent`: `45 8% 92%` (No distinct brand accent; neutral cream tint)
- **Border Radius**:
  - `--radius`: `0.75rem` (`12px`)
- **Fonts**:
  - `--font-brand`: `"Bona Nova", "Trykker", ui-serif, Georgia, serif` (loaded from Google Fonts CDN)
  - Missing: Instrument Sans / Inter (self-hosted), Noto Sans Kannada (with `unicode-range`).

---

## 1.3 Template and Demo Content to Remove (Exact File & Line Hits)

### 1. Template Identity & Metadata
- `index.html:7`: `<title>Portfolio Template</title>`
- `index.html:8-9`: `<meta name="description" content="Launch an agency-quality portfolio that wins clients without hiring a designer. Editorial layouts, horizontal scroll galleries, and a pricing estimator that pre-qualifies leads.">`
- `index.html:10`: `<meta name="author" content="Elena Vance" />`
- `index.html:13`: `<meta property="og:title" content="Portfolio Template">`
- `index.html:14-16`: `<meta property="og:description" content="Launch an agency-quality portfolio...">`
- `index.html:17`: `<meta property="og:image" content="https://storage.googleapis.com/gpt-engineer-file-uploads/sMZ0fTG0evYFBAgK4d4ymcsGsP12/template-screenshots/portfolio-template.webp">`
- `index.html:18`: `<meta property="og:site_name" content="Lovable">`
- `index.html:21`: `<meta name="twitter:title" content="Portfolio Template">`
- `index.html:22-24`: `<meta name="twitter:description" content="...">`
- `index.html:25`: `<meta name="twitter:image" content="...">`
- `package.json:82`: `"lovable-tagger": "^1.1.13"`
- `vite.config.ts:4, 12`: `import { componentTagger } from "lovable-tagger";` and plugin call
- `roadmap.md:3`: `- [ ] Convert the selected portfolio template into the Oworks Marketing Tech agency site.`

### 2. Pricing & Investment Estimator
- `src/components/shared/InvestmentEstimator.tsx:1-186`: Entire file (standalone pricing calculator with sliders and tier options).
- `src/pages/Index.tsx:591-640`: Pricing cards table (`Focus: ₹60,000`, `Healthcare Partner: ₹85,000`, `Campaign Partner: ₹1,20,000`).
- `src/pages/Partnerships.tsx:8-58`: Duplicate pricing cards table.
- `src/data/services.ts:39, 78, 114, 148`: `projectLine` prices (`Brand Foundation starts at ₹1,00,000...`, `Hospital Story Film starts at ₹1,50,000...`, `Healthcare Website starts at ₹1,00,000...`, `Experience and Wayfinding Review starts at ₹50,000...`).
- `src/lib/chatbot.ts:36-50`: Hardcoded pricing knowledge base.

### 3. FAQ Accordions
- `src/pages/Partnerships.tsx:60-84`: 5 FAQ question/answer items.
- `src/data/services.ts:40-48, 79-91`: FAQ entries on service records.

### 4. Testimonials
- `src/components/ui/stagger-testimonials.tsx:1-180`: Component with fake client reviews and stock headshots.

### 5. Fake / Demo Clients
- Client names `"Shree Aaraike Hospital"`, `"Sadbhava Hospital"`, `"Adarsh Hospital"`:
  - `src/components/shared/ClientMarquee.tsx:13, 67, 73`
  - `src/data/work.ts:34, 86, 133, 160, 560`
  - `src/pages/Index.tsx:394, 399, 404`
  - `src/pages/Films.tsx:109, 110, 111`
  - `src/pages/FilmDetail.tsx:9, 17, 25`

### 6. Fake / Invented Statistics
- `src/pages/Index.tsx:308`: `"Over five years of focused healthcare work."`
- `src/pages/About.tsx:19`: `"Since 2019, we have helped hospitals..."`
- `src/pages/Work.tsx:40`: `"...for 11 premier hospitals and specialist practices."`

### 7. Stock & Placeholder Imagery (Unsplash & Placeholders)
- `src/assets/gallery/gallery-1.jpg` through `gallery-24.jpg` (24 template gallery images).
- `src/assets/projects/ember-hero.jpg`, `meridian-hero.jpg`, `northlight-hero.jpg`, `stillwater-hero.jpg` (template projects).
- `src/assets/portrait-main.jpg`, `src/assets/workspace.jpg` (template author photos).
- `src/pages/About.tsx:49, 62`: Unsplash stock office and team images.
- `src/pages/Index.tsx:45, 62, 79, 98, 103, 108, 113, 425, 540, 741`: 10 Unsplash stock images.
- `src/data/work.ts`: Over 40 Unsplash image links across case studies.
- `src/components/shared/HorizontalScrollGallery.tsx:51`: Unsplash stock gallery URL.
- `src/components/ui/interactive-image-accordion.tsx:10, 16, 22, 28, 34, 57`: Unsplash URLs.
- `src/components/ui/stagger-testimonials.tsx:14, 20, 26, 32, 38`: Unsplash headshot URLs.
- `src/data/blog.ts:14-47`: Sample placeholder blog posts.
- `src/data/site.ts:36`: Placeholder blog post generator.

### 8. Chatbot & Client-Side AI Engine
- `src/pages/Index.tsx:6, 14-15, 132-194, 782-785`: React Chatbotify import, CSS overrides, and component mount.
- `src/lib/chatbot.ts:1-120`: Groq API client with `dangerouslyAllowBrowser: true` and template email `hello@agency.com`.
- `package.json`: Dependencies `@google/generative-ai`, `groq-sdk`, `react-chatbotify`.

---

## 1.4 Why the Site Looks "Boxy" (Concrete Code Findings)

The client observed that the site looks "boxy, boxy" and lacks flow. Our inspection confirms six concrete structural causes:

1. **Card Chrome: Explicit Borders, Low Radius, and Heavy Shadows**
   - Pricing cards (`src/pages/Index.tsx:607-611` & `src/pages/Partnerships.tsx:114`): `h-full flex flex-col p-10 border transition-all duration-500 border-ink bg-white shadow-2xl relative scale-100 lg:scale-105 z-10 : border-divider bg-transparent hover:bg-white/50`. These are bordered, boxed rectangles with high-elevation drop shadows.
   - Contact CTA Card (`src/pages/Index.tsx:754`): `bg-cream-dark p-12 md:p-16 border border-divider shadow-2xl relative overflow-hidden group`.
   - Service Cards (`src/pages/Services.tsx:36`): `group block h-full p-10 bg-cream-dark border border-divider hover:bg-ink transition-colors duration-500`.
   - Contact Form Container (`src/pages/Contact.tsx:70`): `bg-cream-dark p-8 md:p-12 border border-divider`.
   - Project Images (`src/components/shared/ProjectCard.tsx:28`): Boxed rectangles with `rounded-none`.

2. **Rigid, Equal-Sized Grids with Uniform Aspect Ratios**
   - `src/pages/Index.tsx:391`: `grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12` where every child has `aspect-[4/5] bg-cream mb-6 overflow-hidden relative border border-divider`.
   - `src/pages/Work.tsx:67`: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12` creating symmetrical rows of identical bricks.
   - `src/pages/Services.tsx:33`: `grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16`.

3. **Flat Background Blocks with Hard Horizontal Cuts**
   - The Home page is composed of 9 stacked horizontal colored rectangles:
     1. Hero: `h-screen bg-black`
     2. Hero Copy: `bg-cream border-b border-divider`
     3. Client Logos: `bg-white border-b border-divider`
     4. Owner Problem: `bg-cream-dark border-b border-divider`
     5. Selected Work: `bg-white`
     6. Services: `bg-cream-dark border-t border-divider`
     7. Video Strength: `bg-ink text-cream`
     8. Partnerships: `bg-cream`
     9. Process: `bg-white border-t border-divider`
     10. Footer: `bg-cream-dark border-t border-divider`
   - There are zero organic transitions, soft curves, tonal gradations, or overlapping elements between sections.

4. **1px Divider Lines Between Every Block**
   - Almost every section boundary is marked with `border-b border-divider` or `border-t border-divider` (e.g. `Index.tsx:211, 299, 331, 445, 667`; `Services.tsx:30, 71`; `Work.tsx:30, 48`; `Footer.tsx:24, 90`). These hairlines reinforce the sensation of sliced boxes.

5. **Uniform Fade-Up Motion Causing "Stacking" Effect**
   - In `Index.tsx`, every section reuses `staggerContainer` and `fadeUpVariant` (`y: 30, opacity: 0` to `y: 0, opacity: 1`), and subpages wrap content in `<ScrollReveal>` (`y: 20`).
   - Every block enters in the exact same mechanical upward motion, giving the appearance of blocks being piled on top of each other.

6. **Absence of Organic Geometry and Continuous Flow**
   - No continuous flow line connecting sections.
   - No arch masks (`border-radius: 999px 999px 24px 24px`) or soft pill geometry (`border-radius: 40px`).
   - No asymmetric 12-column grid offsets or overlapping typographic/image planes.

---

## 1.5 Gaps Against the Brief

### 1. Routes & Information Architecture
| Brief Requirement | Current State | Status |
|---|---|---|
| `/` (Home) | Exists, but contains unapproved copy, pricing tables, chatbot | Needs Restructure |
| `/healthcare` | Missing completely | **Missing** |
| `/capabilities` | Currently `/services` | **Wrong URL / Structure** |
| `/capabilities/healthcare-communication-partnerships` | Missing | **Missing** |
| `/capabilities/brand-and-launch-systems` | Missing | **Missing** |
| `/capabilities/films-and-documentaries` | Currently `/films` | **Wrong URL / Structure** |
| `/capabilities/digital-and-content-systems` | Missing | **Missing** |
| `/capabilities/spaces-signage-and-experience` | Missing | **Missing** |
| `/work` | Exists, but filter pills & copy do not match Part B | Needs Update |
| `/work/[slug]` | Exists, but template fields do not match Part B spec | Needs Update |
| `/about` | Exists, but missing Founder profile, team intro, and accurate copy | Needs Update |
| `/industries` | Exists on disk, but disabled/unrouted in `App.tsx`; copy is outdated | **Missing from Route Tree** |
| `/insights`, `/insights/[slug]` | Stub "Coming soon...", needs CMS architecture and hidden status (Rule 7) | Stub |
| `/careers` | Stub "Coming soon...", missing application form and Part B copy | Stub |
| `/contact` | Exists, but wrong copy, wrong fields, wrong button, no backend | Needs Update |
| `/privacy` | Stub "Coming soon..." | Stub |
| Query parameter routing (`?type=healthcare`, `brand`, etc.) | Partial `?reason=` parameter with non-conforming values | Broken |

### 2. Content & Healthcare Publishing Rules
- Part B copy is not used verbatim; multiple sections carry invented text, demo clients, and pricing.
- Founder section (Siddaram S Patil) and exact "How we work" 4-point statement are missing from `/about`.
- No CMS guardrails or editorial guidance prohibiting patient testimonials, surgery footage, or unsupported claims.

### 3. Navigation
- Primary navigation lacks the "Capabilities" dropdown (with the 5 capabilities and overview link).
- Missing "Healthcare", "Industries", and "Careers" in the main navigation.
- Desktop navigation CTA is named "Discuss your priorities" rather than a pill CTA to Contact.
- Dropdown does not support keyboard/touch navigation.

### 4. Forms & Backend Handling
- Form submissions in `Contact.tsx` and `ContactForm.tsx` are faked with `setTimeout(..., 1500)` and `setTimeout(..., 500)`.
- No serverless API endpoint or route handler (`/api/contact`, `/api/careers`).
- No email dispatch integration (e.g. Resend, SMTP) driven by environment variables.
- Missing honeypot / rate limiting spam protection.
- Form field values are not preserved on failure.
- Required privacy notice link beside the form is absent.

### 5. SEO & Metadata
- Static template title (`Portfolio Template`) and author (`Elena Vance`) on all pages.
- No dynamic per-page `<title>`, `<meta name="description">`, or canonical tags.
- No XML sitemap (`/sitemap.xml`).
- `robots.txt` does not restrict indexing on staging/preview deployments (`VERCEL_ENV !== 'production'`).
- No structured data (JSON-LD) for `Organization`, `BreadcrumbList`, `Article`, or `VideoObject`.

### 6. Accessibility & Motion
- No Kannada font support (missing `Noto Sans Kannada` with `unicode-range`).
- Font is loaded from Google Fonts CDN rather than self-hosted Instrument Sans.
- Multiple `<h1>` tags on Home page (`creative-hero.tsx` + `Index.tsx`).
- `prefers-reduced-motion` is ignored in framer-motion variants, Lenis scroll, and CSS marquee.
- Form inputs lack `aria-describedby` linking to error states.
- Hero video in `public/` is **196 MB**, causing massive bandwidth drain on mobile networks.

---

## 1.6 Baselines

### Bundle & Build Footprint (`npm run build`)
- **Main JavaScript Bundle**: `dist/assets/index-DK0rsCLE.js` — **984.90 kB** (gzip: **325.91 kB**)  
  *(Vite emits build warning: chunk exceeds 500 kB limit. Everything is loaded in a single non-split chunk).*
- **CSS Bundle**: `dist/assets/index-BMJQ5QHw.css` — **106.78 kB** (gzip: **18.25 kB**)
- **HTML**: `dist/index.html` — **2.28 kB** (gzip: **0.81 kB**)
- **Build Duration**: `15.17s`
- **Hero Video File**: `public/Oworks Portfolio_SV.mp4` — **196,027,008 bytes (~196 MB)**
- **Static Assets in Repository**: 24 gallery JPEGs (~740 kB), 4 demo project JPEGs (~280 kB), 2 author JPEGs (~114 kB).

### Accessibility & Performance Baseline Analysis
- **Lighthouse Mobile Estimate**: ~**48 / 100**
  - **FCP / LCP**: High due to render-blocking 985 kB JS bundle, Google Fonts CDN connection, and 196 MB hero video.
  - **CLS**: Potential shift during webfont load and video element mount.
- **Lighthouse Accessibility Estimate**: ~**74 / 100**
  - Deficits: Duplicate `<h1>` on homepage, low contrast on `--ink-muted` (`#7A7A7A` on `#FAF8F5` is ~4.1:1, failing AA for small text), unlabelled form controls, missing `aria-describedby` error associations, lack of keyboard-focusable dropdown triggers.
- **Lighthouse SEO Estimate**: ~**62 / 100**
  - Deficits: Identical title/description across all routes, missing canonical link tags, client-side only rendering where crawlers without JavaScript execution see an empty page.

---

## 1.7 Key Architecture Decisions for User

### Decision A: Rendering Architecture
The brief requires per-page titles, descriptions, canonical tags, sitemap, structured data, and draft/published CMS content visibility. A pure client-side SPA (current Vite setup) is fundamentally weak for SEO and social sharing cards.

- **Option A1: Next.js (App Router, Static Site Generation / SSG) — [RECOMMENDED]**
  - *Pros:* Native per-page metadata API, automatic SSG with instantaneous static delivery on Vercel, native Image optimization (`next/image`), built-in server route handlers for forms (`/api/contact`, `/api/careers`), native font optimization (`next/font` for Instrument Sans and Noto Sans Kannada), zero crawler risk.
  - *Cons:* Requires migrating routing and build configuration from Vite to Next.js.
  - *Effort:* Moderate (1–2 working days). 80% of existing React components and Tailwind styling migrate directly.
- **Option A2: Retain Vite SPA + Add Pre-rendering (`vite-plugin-prerender` or `@prerenderer/rollup-plugin`) + `react-helmet-async`**
  - *Pros:* Keeps the current Vite build pipeline without restructuring config.
  - *Cons:* Fragile build-time headless browser crawling, complex routing synchronization, form handling still requires separate serverless functions in an `api/` directory on Vercel, manual canonical/sitemap generation.
  - *Recommendation:* **Migrate to Next.js (App Router, Static Generation)** for true agency-grade SEO, performance, and built-in serverless form endpoints.

---

### Decision B: Content Management System (CMS)
Oworks needs to create and edit projects, films, insights, team profiles, and capabilities, manage SEO fields, replace media, and keep drafts unpublished.

- **Option B1: Decap CMS / Keystatic (Git-based, Markdown/JSON with Admin UI) — [RECOMMENDED]**
  - *Pros:* Zero external cloud subscription costs; content lives right in the repository (`content/projects/*.md`, `content/films/*.md`); drafts are controlled via a simple `status: draft | published` frontmatter property; editorial UI runs directly on `/admin`; perfect version control.
  - *Cons:* Media assets are committed to the repo or requires an external media provider (e.g. Cloudinary/S3).
- **Option B2: Headless CMS (Sanity.io or Contentful)**
  - *Pros:* Rich visual editing, built-in asset CDN, real-time collaboration.
  - *Cons:* Requires client account creation, API key management, webhook setup for builds, monthly usage limits/costs.
- **Option B3: Typed Local Content Layer with Zod Schema Validation (Phase 1 immediate setup)**
  - *Pros:* Zero setup latency; strict TypeScript/Zod schemas enforce all Part B fields; build-time guard fails if drafts or placeholders leak into production; can be seamlessly backed by Decap CMS or Sanity.
  - *Recommendation:* **Option B3 as foundation, paired with Keystatic / Decap CMS** for an intuitive, zero-cost web editor for Oworks staff.

---

### Decision C: Form Backend Integration
Enquiries and job applications must be delivered reliably without hardcoded recipient addresses.

- **Recommendation:**
  - Build server-side route handlers (`/api/contact` and `/api/careers`) using **Resend** or **Nodemailer (SMTP)**.
  - Driven strictly by environment variables:
    - `CONTACT_FORM_RECIPIENT` (Oworks confirmed enquiry destination)
    - `CAREERS_FORM_RECIPIENT` (Oworks confirmed applications destination)
    - `RESEND_API_KEY` or `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
  - Include client-side validation + server-side Zod validation, input preservation upon network error, honeypot spam protection (`_hp_company`), and rate limiting.

---

*Phase 0 Audit Complete. The implementation plan (`PLAN.md`) and asset checklist (`ASSET_CHECKLIST.md`) will be produced immediately following approval of the decisions above.*

