# Technical SEO & Performance Audit Report — Oworks (`https://oworks.in`)

**Branch:** `seo-optimization`  
**Audit Date:** 2026-12-02  
**Canonical Domain:** `https://oworks.in` (HTTPS, non-`www`)  
**Confirmed Business Entity:** Oworks Marketing Tech Pvt Ltd (`oworks`), Bengaluru, Karnataka, India

---

## Phase 1 — Codebase & Baseline Audit

### 1. Stack & Build Configuration
- **Framework:** React `18.3.1`, TypeScript `5.8.3`, Vite `6.4.6` (`@vitejs/plugin-react-swc` `3.11.0`)
- **Routing:** `react-router-dom` `6.30.6` (`<BrowserRouter>` in `src/App.tsx`)
- **Styling & UI:** Tailwind CSS `3.4.17` (`tailwindcss-animate`, `@tailwindcss/typography`), Radix UI primitives (`src/components/ui/`), `lucide-react` `0.462.0`, `sonner` `1.7.4`, `react-chatbotify` `2.5.0`
- **Animation & Scroll:** `framer-motion` `13.5.1`, `motion` `14.9.1` (duplicate Framer Motion runtime in `stacking-card.tsx`), `gsap` `3.15.0` (with `ScrollTrigger` in `sticky-content-wrapper.tsx`), `lenis` `1.3.27` (`lenis/react` in `Index.tsx`). No `three.js` present.
- **Hosting Config:** No `vercel.json` present at baseline; `public/.htaccess` present (Apache SPA fallback + security headers).
- **Build Command & Output:** `npm run build` (`vite build`) &rarr; `dist/`
- **Template Tooling Leftover:** `lovable-tagger` (`^1.1.13`) in `package.json` & `vite.config.ts` (`componentTagger`)

---

### 2. Route Inventory (`src/App.tsx`)
| Route | Page Component | Indexability Intent | Notes |
| --- | --- | --- | --- |
| `/` | `Index` | Indexable | Home page with showreel video & 8 editorial sections |
| `/about` | `About` | Indexable | Practice overview, principles, founder Siddaram S Patil |
| `/services` | `Services` | Indexable | 5 connected capabilities listing |
| `/services/:slug` | `ServiceDetail` | Indexable (5 slugs) | `healthcare-communication-partnerships`, `brand-and-launch-systems`, `films-and-documentaries`, `digital-and-content-systems`, `spaces-signage-and-experience` |
| `/work` | `Work` | Indexable | Portfolio grid across 11 healthcare case studies |
| `/work/:slug` | `WorkDetail` | Indexable (11 slugs) | `shree-aaraike`, `sadbhava`, `adarsh-hospital`, `atharva-chest-hospital`, `basaveshwar-hospital`, `bilva-hospital`, `bilva-wellness`, `brain-and-mind`, `brainix`, `janani-hospital`, `kamareddy-hospital` |
| `/partnerships` | `Partnerships` | Indexable | Healthcare practice page |
| `/healthcare` | `Partnerships` | Duplicate alias | Renders identical `Partnerships` component (`Header.tsx` links `/healthcare`; `Index.tsx`, `Footer.tsx`, `Industries.tsx` link `/partnerships`) |
| `/films` | `Films` | Indexable | Institutional & documentary film production (links to 3 film slugs that do not match `FilmDetail.tsx` `mockFilms` keys) |
| `/films/:slug` | `FilmDetail` | Placeholder/Demo (`noindex`) | Uses `mockFilms` (`hospital-process-story`, `doctor-education`, `launch-film`) with `/placeholder.jpg` |
| `/industries` | `Industries` | Indexable | Healthcare, Technology, Education, Corporate, Built environment |
| `/insights` | `Insights` | Placeholder/Demo (`noindex`) | Renders hardcoded `sampleArticles` with `/placeholder.jpg` and no article links |
| `/careers` | `Careers` | Indexable | Careers overview + expression of interest form (simulated submission) |
| `/privacy` | `Privacy` | Stub (`noindex`) | `"Coming soon..."` stub |
| `/terms` | `Terms` | Stub (`noindex`) | `"Coming soon..."` stub |
| `/contact` | `Contact` | Indexable | Structured enquiry form + Bengaluru address, email, phone |
| `*` | `NotFound` | `noindex` | 404 page |

*(Unrouted legacy/demo pages in `src/pages/`: `Blog.tsx`, `BlogDetail.tsx`, `IndustryDetail.tsx` — not mounted in `App.tsx`.)*

---

### 3. Home Page Sections (`src/pages/Index.tsx`)
1. **Hero Video (`CreativeHero`)**: Full-viewport `Oworks Portfolio_SV.mp4` showreel with bottom-left sound toggle button
2. **Section 1 — Hero Copy**: `h1` *"Healthcare communication, beyond the feed."*, intro copy, `/work` & `/contact` CTAs
3. **Section 2 — Introduction & Confidence**: `h2` *"Important work deserves to be understood."*, `<ClientMarquee />` (11 hospital logos)
4. **Section 3 — Healthcare Partnership**: `h2` *"Communication that works month after month."*, `/partnerships` CTA, `<StackingCards />` (3 cards, `h3`)
5. **Section 4 — Selected Work**: `h2` *"Work built close to the organisation."*, `/work` CTA, 3 featured hospital cards (`Shree Aaraike`, `Sadbhava`, `Adarsh`)
6. **Section 5 — Capabilities (Sticky Scroll)**: `h2` *"Connected capabilities. Clear communication."*, GSAP ScrollTrigger `<StickyContentWrapper />` (5 capabilities, `h3`), `/services` CTA
7. **Section 6 — Films and Documentaries**: `h2` *"Some stories need time, attention and truth."*, `/films` & `/contact` CTAs, film preview card
8. **Section 7 — Ongoing Healthcare Partnerships**: `h2` *"How the monthly partnership works."*, 6 numbered steps (currently `h4`, skipping `h3`), `/partnerships` CTA
9. **Section 8 — Process and Closing**: `h2` *"A plan you can follow. A team you can reach."*, 4 numbered steps (currently `h4`, skipping `h3`), sticky closing CTA card (`h3`, `/contact`)

---

### 4. Links, Media, Fonts & Third-Party Scripts Inventory
- **Internal Links Issues Found:**
  - `Index.tsx:370` links `"Adarsh"` to `/work/adarsh` instead of `/work/adarsh-hospital` (`getCaseStudy()` resolves it, so it works, though canonical URL is `/work/adarsh-hospital`).
  - `Films.tsx:143` generates `/films/institutional-process-story`, `/films/doctor-led-specialty-film`, `/films/hospital-launch-documentary`, whereas `FilmDetail.tsx:6-31` keys are `hospital-process-story`, `doctor-education`, `launch-film` (falls back to `hospital-process-story`).
  - `stacking-card.tsx:143` and `sticky-content-wrapper.tsx:100` render `<a href>` instead of `<Link to>` for internal links.
  - `Header.tsx:177, 185, 193` mobile menu footer social links point to `href="#"`.
- **External Links (`Footer.tsx`):** `https://linkedin.com`, `https://instagram.com`, `https://youtube.com` (generic root URLs; real company handles unconfirmed), `mailto:connect@oworks.in`, `tel:+917892039090`.
- **Images:**
  - `public/Oworks_Black.png` (11.7 KB), `public/Oworks_Black_Logo.png` (8.2 KB), `public/Oworks_White.png` (11.2 KB)
  - `public/placeholder.jpg` (100.4 KB — used across Home sections 3–6 & 8, `Work.tsx`, `WorkDetail.tsx`, `Films.tsx`, `FilmDetail.tsx`, `Insights.tsx`)
  - `public/logos/*` (11 hospital logos: notably large PNGs `Adarsh Hospital.png` 546 KB, `Shree Aaraike Hospital logo.png` 423 KB, `Basaveshwar hospital logo.png` 309 KB, `Sadbhava Hospital logo.png` 140 KB, `Kamareddy Hospital logo.png` 121 KB, `brainix logo.png` 112 KB)
  - `src/assets/chatbot_header.gif` (248 KB); unused template assets exist in `src/assets/gallery/` and `src/assets/projects/`
- **Videos:** `public/Oworks Portfolio_SV.mp4` (`1920×1080`, 91.66 s, `17.1 Mbps`, **196 MB** — 25.8 MB fetched during baseline Lighthouse load; no `poster`, no WebM source)
- **Fonts:** Google Fonts `"Bona Nova"` (`400, 700, 400 italic`) via `fonts.googleapis.com` & `fonts.gstatic.com`
- **Third-Party Scripts:** `https://www.googletagmanager.com/gtm.js?id=GTM-KVXK57G5` (present in `index.html`; `VITE_GA_MEASUREMENT_ID` not yet wired)

---

### 5. Confirmed SEO & Technical Problems at Baseline
- [x] **Client-side only rendering:** `dist/index.html` contains only `<div id="root"></div>` + JS bundle (`1,202 KB` uncompressed / `393 KB` gzip). Crawlers without JS execution receive empty content; all 17 routes return identical HTML.
- [x] **Template `<title>`:** `"Portfolio Template"` across all routes.
- [x] **Template descriptions:** `"Launch an agency-quality portfolio that wins clients without hiring a designer..."` in `description`, `og:description`, `twitter:description`.
- [x] **Template author / site_name:** `meta[name="author"]` = `"Elena Vance"`; `og:site_name` = `"Lovable"`.
- [x] **Template OG / Twitter images:** Pointing to `https://storage.googleapis.com/gpt-engineer-file-uploads/.../portfolio-template.webp`.
- [x] **Missing technical SEO files & metadata:** No `sitemap.xml`, no `site.webmanifest`, no favicons (`favicon.ico`, `icon.svg`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`), no `<link rel="canonical">`, no `meta[name="robots"]`, no `theme-color`, no JSON-LD structured data, `<html lang="en">` instead of `en-IN`.
- [x] **`robots.txt`:** Missing `Sitemap: https://oworks.in/sitemap.xml`.
- [x] **Duplicate / missing hosting protections:** No `vercel.json`; no `X-Robots-Tag: noindex, nofollow` for `oworks.vercel.app` or preview deployments; `/healthcare` vs `/partnerships` duplicate routes; 404 returns SPA shell without `noindex`.
- [x] **Accessibility issues flagged by Lighthouse:** `heading-order` (`h4` skipping `h3` in `Index.tsx` Sections 7–8 and `Footer.tsx`), `label-content-name-mismatch` (`react-chatbotify` toggle button), `color-contrast` (decorative numbers `01`–`03` and `text-ink-muted` footer text).

---

### 6. Repo & Build Output Grep for Template Leftovers
- **Head tags / config (to clean up in code):**
  - `index.html`: `"Portfolio Template"`, `"Elena Vance"`, `"Lovable"`, `gpt-engineer-file-uploads/.../portfolio-template.webp`
  - `package.json:86` & `vite.config.ts:4,12`: `lovable-tagger` / `componentTagger`
  - `src/lib/chatbot.ts:58`: `hello@agency.com` (internal system prompt string)
- **Visible UI / placeholder items (NOT edited per Rule 1 — review by owner):**
  - `src/pages/Careers.tsx:126`: input placeholder `placeholder="name@example.com"`
  - `public/placeholder.jpg` & `WorkDetail.tsx:106,273`: `"Placeholder image — ready for project photograph"`, `"Placeholder photo — easily replaceable"` (used on Home, Work, WorkDetail, Films, FilmDetail, Insights)
  - `src/pages/Privacy.tsx` & `src/pages/Terms.tsx`: `"Coming soon..."` stubs
  - `src/pages/Films.tsx` & `src/pages/FilmDetail.tsx`: mock/placeholder film entries & mismatched film slugs
  - `src/pages/Insights.tsx`: `sampleArticles` placeholder cards
  - `src/data/blog.ts` & `src/data/site.ts:36`: sample/placeholder WordPress migration posts (`"Sample Blog Post 1..5"`)
  - `src/components/layout/Header.tsx:177-193`: `href="#"` social links in mobile menu
  - `src/components/layout/Footer.tsx:19-23`: generic root URLs `https://linkedin.com`, `https://instagram.com`, `https://youtube.com`

---

### 7. Baseline Capture (Before Any Code Changes)
- **Screenshots:** 51 screenshots captured (`17 routes × [1440px, 768px, 390px]`), `0` console errors across all 51 renders.
- **Baseline Lighthouse (`http://127.0.0.1:4173/`, production preview):**

| Metric | Mobile Baseline | Desktop Baseline |
| --- | --- | --- |
| **Performance** | **58** | **92** |
| **Accessibility** | **95** | **95** |
| **Best Practices** | **96** | **96** |
| **SEO** | **100** | **100** |
| FCP | 3.3 s | 0.7 s |
| LCP | 6.9 s | 1.7 s |
| TBT | 300 ms | 30 ms |
| CLS | 0 | 0 |
| Speed Index | 6.2 s | 1.5 s |
| Main JS Bundle | 1,202.13 kB (392.73 kB gzip) | — |
| Total Transfer Weight | 27,136 KiB (25.8 MB video) | — |
