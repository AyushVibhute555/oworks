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
| Total Transfer Weight | 27,136 KiB (25.8 MB video) | 27,215 KiB |

---

## Phases 2–10 — Implementation Summary

### Phase 2 — Crawlability & Prerendering (`vite-react-ssg`)
- **Tool chosen:** `vite-react-ssg` (`0.9.3`) with `ssgOptions: { dirStyle: "flat" }` in `vite.config.ts`.
  - Why `vite-react-ssg` over `@prerenderer/rollup-plugin`: native `react-router-dom` data route SSR without requiring headless Chromium during Vercel builds.
  - Note on hydration stability: `script: "async"` was deliberately omitted from `ssgOptions` because async module execution can race past the inline `window.__VITE_REACT_SSG_HASH__` script at the bottom of `<body>` and trigger React hydration errors (`#418`/`#423`).
- **Central route manifest:** `src/seo/routes.mjs` + `src/seo/routes.d.ts` shared across `src/routes.tsx` (`getStaticPaths`), SEO config, and build-time `sitemap.xml` generation, producing **33 prerendered HTML files** under `dist/`.
- **SSR safety & full content on first load:**
  - Guarded browser-only APIs (`window`, `document`, `gsap.registerPlugin(ScrollTrigger)`) in `ScrollToTop.tsx` and `sticky-content-wrapper.tsx` (`useIsomorphicLayoutEffect` + `gsap.context()` cleanup).
  - Dynamically loaded `react-chatbotify` in `src/App.tsx` (`ClientChatBot`) after idle on the client so chat state never bloats SSR HTML or blocks initial paint.
  - Changed `<motion.header>` in `src/components/layout/Header.tsx` to `initial={false}` so static SSR HTML never hides primary navigation or triggers `NO_LCP` on Desktop initial paint.
  - Preserved all Google Search Console verification tags (`duLZtqdUQqcmsGzWHvIXuAlBLRc81Zk0WzRsai7rgw4`) across `index.html` and all 33 prerendered files.

---

### Phase 3 — Per-Route Head / Meta, OG Image & Title/Description Options
- **Files created/updated:** `src/seo/seo.config.ts`, `src/components/seo/Seo.tsx` (using `vite-react-ssg` `Head`), `scripts/generate-og.mjs`, `public/og-image.png` (`1200×630`, `21.0 KB` self-hosted via Sharp), `index.html` (`<html lang="en-IN">`, `theme-color="#231F20"`, `author="Oworks"`).
- **Template cleanup:** Uninstalled `lovable-tagger`, removed `componentTagger` from `vite.config.ts`, removed `"Portfolio Template"`, `"Elena Vance"`, `"Lovable"`, and `gpt-engineer-file-uploads` from `index.html`, and updated internal prompt fallback email in `src/lib/chatbot.ts` from `hello@agency.com` to `connect@oworks.in`.
- **Canonical & robots rules:**
  - Every indexable page uses self-referencing canonical URLs (`https://oworks.in/...`, no trailing slash, no query/hash) and `index,follow,max-image-preview:large`.
  - Duplicate route `/healthcare` sets `noindex,follow` with `<link rel="canonical" href="https://oworks.in/partnerships">`.
  - `/films/:slug`, `/insights`, `/privacy`, `/terms`, `/404`, and `/contact` thank-you state set `noindex,follow`.

#### 3 Title & Meta Description Options Per Key Route (Strongest Applied)

| Route | Option 1 (**Applied**) | Option 2 | Option 3 |
| --- | --- | --- | --- |
| `/` | **T:** `Oworks - Healthcare Communication Studio in Bengaluru` (53)<br>**D:** `Oworks works with hospitals and organisations in Bengaluru across monthly content, brand systems, films, websites and spaces. Start a project with our team.` (156) | **T:** `Oworks Marketing Tech — Healthcare Communication Bengaluru`<br>**D:** `Partner with Oworks in Bengaluru for monthly hospital communication, brand launch systems, documentary films, websites and signage. Discuss your goals.` | **T:** `Hospital Branding, Content & Films in Bengaluru \| Oworks`<br>**D:** `Connected healthcare communication in Bengaluru and Karnataka: strategy, reels, doctor-led films, websites and spaces built by Oworks. Plan your brief.` |
| `/about` | **T:** `About Oworks Marketing Tech Bengaluru \| Oworks` (46)<br>**D:** `Meet Oworks Marketing Tech Pvt Ltd in Bengaluru, led by Siddaram S Patil across healthcare communication, brand, films, digital and spaces. Speak with us.` (154) | **T:** `Our Practice & Principles in Bengaluru \| Oworks`<br>**D:** `Learn how Oworks combines strategic clarity and connected execution for hospitals and organisations across Karnataka and India. Start a conversation today.` | **T:** `About Oworks — Healthcare Communication Practice \| Oworks`<br>**D:** `Founded by Siddaram S Patil in Bengaluru, Oworks unites brand strategy, film, digital and physical signage for hospitals and institutions. Meet the studio.` |
| `/services` | **T:** `Capabilities & Services \| Oworks` (36)<br>**D:** `Explore five connected capabilities at Oworks: healthcare communication, brand systems, documentary films, digital platforms and signage. Discuss your scope.` (157) | **T:** `Healthcare Brand, Film & Digital Services \| Oworks`<br>**D:** `Discover Oworks capabilities across monthly hospital communication, brand launch systems, research films, websites and hospital wayfinding. Get in touch.` | **T:** `Five Connected Communication Capabilities \| Oworks`<br>**D:** `From clinical calendars and doctor education to brand identity, institutional documentaries, digital systems and interior signage in India. Plan a project.` |
| `/services/healthcare-communication-partnerships` | **T:** `Healthcare Communication Partnerships \| Oworks` (46)<br>**D:** `Managed monthly hospital communication in Bengaluru & Karnataka: clinical calendars, doctor education, reels, regional adaptation and reporting. Contact us.` (160) | **T:** `Monthly Hospital Communication Partner \| Oworks`<br>**D:** `Ongoing hospital communication retainers covering doctor scripts, regional adaptation in Kannada, Hindi and English, photography and reporting. Book a call.` | **T:** `Managed Healthcare Content & Retainers \| Oworks`<br>**D:** `A structured monthly communication function for specialty hospitals across Bengaluru and Karnataka with clinical review and approvals. Discuss your scope.` |
| `/services/brand-and-launch-systems` | **T:** `Brand and Launch Systems \| Oworks` (33)<br>**D:** `Brand research, positioning, naming, visual identity and launch systems connecting digital platforms, doctor profiles and hospital touchpoints. Plan a launch.` (158) | **T:** `Hospital & Enterprise Brand Identity \| Oworks`<br>**D:** `Build clear positioning, visual identity and launch campaigns for new hospitals, specialties and growing organisations across India. Speak with our team.` | **T:** `Strategic Branding & Launch Systems \| Oworks`<br>**D:** `Coherent brand architecture, naming, collateral and launch toolkits that carry consistently from websites into clinical spaces. Start a launch brief.` |
| `/services/films-and-documentaries` | **T:** `Films and Documentaries \| Oworks` (32)<br>**D:** `Research-led institutional, founder, healthcare and industrial documentaries crafted from discovery and scripting to post-production. Commission a film.` (152) | **T:** `Healthcare & Institutional Film Production \| Oworks`<br>**D:** `End-to-end documentary production for hospitals, clinical procedures, founders and industrial stories across India. Discuss a film production brief.` | **T:** `Documentary & Process Filmmaking Studio \| Oworks`<br>**D:** `Story-led documentary and process films engineered with clinical sensitivity and full in-house discovery, filming and post-production. Plan your film.` |
| `/services/digital-and-content-systems` | **T:** `Digital and Content Systems \| Oworks` (36)<br>**D:** `Performance-focused websites, healthcare service architecture, doctor profiles and search foundations that make expertise clear. Discuss your digital project.` (158) | **T:** `Hospital Websites & Digital Platforms \| Oworks`<br>**D:** `Design and build structured websites, specialty pathways, doctor directories and editorial content systems tailored for Indian healthcare. Get in touch.` | **T:** `Websites, Search Foundations & UX \| Oworks`<br>**D:** `Custom web experiences and searchable content architectures connecting patients smoothly to clinicians, procedures and locations. Explore our capabilities.` |
| `/services/spaces-signage-and-experience` | **T:** `Spaces, Signage & Experience \| Oworks` (41)<br>**D:** `Hospital wayfinding, environmental graphics, reception information and commercial interior brand planning uniting screen and physical space. Get in touch.` (154) | **T:** `Hospital Wayfinding & Environmental Design \| Oworks`<br>**D:** `Clear patient navigation, department signage, exterior branding and physical experience systems built for busy hospitals and campuses. Speak with our team.` | **T:** `Physical Wayfinding & Branded Spaces \| Oworks`<br>**D:** `Bridge digital identity and physical premises with cohesive hospital signage, reception visuals and interior communication. Discuss your facility project.` |
| `/work` | **T:** `Selected Healthcare Work & Case Studies \| Oworks` (52)<br>**D:** `View selected hospital branding, monthly communication, clinical film and wayfinding case studies across Karnataka by Oworks Bengaluru. Explore our projects.` (157) | **T:** `Healthcare Case Studies & Portfolio \| Oworks`<br>**D:** `Explore 11 hospital and specialty healthcare engagements across Bengaluru, Kalaburagi, Bidar, Ballari and Kamareddy by Oworks. Review our portfolio.` | **T:** `Hospital Branding & Film Portfolio \| Oworks`<br>**D:** `See how Oworks builds coherent healthcare communication across brand launch systems, patient films, digital architecture and signage. Start a brief.` |
| `/partnerships` | **T:** `Healthcare Communication Practice \| Oworks` (42)<br>**D:** `Discover how Oworks helps hospitals manage monthly content, doctor-led education, regional campaigns, websites and signage with clinical review. Contact us.` (156) | **T:** `Dedicated Healthcare Practice in India \| Oworks`<br>**D:** `Long-term hospital communication built around clinical review, patient dignity and sustained regional outreach across Karnataka. Discuss your hospital.` | **T:** `Hospital Marketing & Clinical Communication \| Oworks`<br>**D:** `Integrated content, film, digital and physical experience workflows shaped for specialty hospitals and care centres in India. Speak with our team today.` |
| `/films` | **T:** `Institutional Films & Documentaries \| Oworks` (48)<br>**D:** `Oworks produces research-led institutional, founder, healthcare and industrial documentary films from discovery to final delivery. Commission a film today.` (155) | **T:** `Healthcare & Documentary Films Studio \| Oworks`<br>**D:** `From clinical process films to founder portraits and hospital documentaries managed end to end by Oworks in Bengaluru. Discuss a film project.` | **T:** `Research-Led Institutional Filmmaking \| Oworks`<br>**D:** `Thoughtful documentary storytelling built with respect for subjects, accuracy and clear visual craft across healthcare and industry. Get in touch.` |
| `/industries` | **T:** `Industries & Sectors We Serve \| Oworks` (42)<br>**D:** `Deep practice in healthcare alongside selected work in technology, education, corporate industry and the built environment in India. Discuss your priorities.` (157) | **T:** `Healthcare, Technology & Campus Sectors \| Oworks`<br>**D:** `Domain-grounded communication across specialty healthcare networks, B2B technology, education institutions and physical spaces. Explore sectors we serve.` | **T:** `Sectors & Domain Experience \| Oworks`<br>**D:** `Learn how Oworks adapts clear brand, film and digital communication across healthcare and complex institutional organisations. Start a conversation.` |
| `/careers` | **T:** `Careers in Bengaluru \| Oworks` (29)<br>**D:** `Explore careers at Oworks in Bengaluru across design, motion, film production, healthcare communication and technology. Share your portfolio with our team.` (155) | **T:** `Join Oworks Marketing Tech Bengaluru \| Oworks`<br>**D:** `Work alongside strategists, designers, filmmakers and developers serving leading hospitals across India from Banashankari, Bengaluru. Apply with us.` | **T:** `Design, Film & Communication Roles \| Oworks`<br>**D:** `Open roles and expression of interest for multidisciplinary storytellers, strategists and technologists at Oworks Bengaluru. Send us your work.` |
| `/contact` | **T:** `Contact Oworks Bengaluru \| Oworks` (33)<br>**D:** `Contact Oworks Marketing Tech in Banashankari, Bengaluru for hospital communication, brand systems, films, websites or signage. Send your project enquiry.` (154) | **T:** `Start a Project Enquiry \| Oworks Bengaluru`<br>**D:** `Reach Oworks Marketing Tech Pvt Ltd in Bengaluru at connect@oworks.in or +91 789 203 9090 for healthcare communication and brand projects. Write to us.` | **T:** `Get in Touch With Oworks Marketing Tech \| Oworks`<br>**D:** `Share your brief with Oworks in Bengaluru for monthly hospital communication, branding, films, websites or physical wayfinding. Request a conversation.` |

---

### Phase 4 & 5 — Technical Files & Hosting (`vercel.json` / `.htaccess`)
- **`public/robots.txt`:** Configured `User-agent: *`, `Allow: /`, and `Sitemap: https://oworks.in/sitemap.xml`.
  - **AI Crawler Decision Note:** Standard `Allow: /` permits AI search/indexing bots (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`) by default so Oworks appears in AI-assisted vendor discovery in India. If you ever prefer restricting AI model training crawlers, explicit `Disallow` blocks can be added without affecting Google Search.
- **Sitemap (`scripts/generate-sitemap.mjs` -> `public/sitemap.xml`):** Automatically runs before every `vite-react-ssg build`, outputting **25 canonical indexable URLs** (`priority` & `changefreq` omitted; accurate git-derived ISO 8601 `<lastmod>` dates included; zero hash/noindex URLs).
- **Favicons & Manifest (`scripts/generate-favicons.mjs`):** Generated `public/favicon.ico`, `public/icon.svg`, `public/apple-touch-icon.png` (180×180), `public/icon-192.png`, `public/icon-512.png`, and `public/site.webmanifest`; wired `<link>` tags in `index.html`. Also added `public/llms.txt`.
- **404 Strategy & Vercel (`vercel.json`):**
  - `cleanUrls: true`, `trailingSlash: false`, permanent `301` redirects from `/index.html` -> `/` and `/blog*` -> `/insights`.
  - **Duplicate-host protection:** `X-Robots-Tag: noindex, nofollow` applied via `has` host rules matching `oworks.vercel.app` and `^.*\.vercel\.app$` (NOT blocked in `robots.txt` so crawlers still see `noindex`).
  - **Real 404 choice:** Because all 33 indexable and non-indexable routes are statically prerendered in `dist/`, the catch-all SPA rewrite was deliberately omitted from `vercel.json` so Vercel serves `dist/404.html` (`noindex,follow`) with an HTTP `404` status code on unknown URLs. (`public/.htaccess` was also cleaned up and its restrictive inline-blocking CSP removed.)

---

### Phase 6 & 7 — Structured Data (JSON-LD) & Semantic Accessibility
- **Schema (`src/seo/schema.ts`):**
  - Home (`/`): Single `@graph` combining `Organization` + `ProfessionalService` (`https://oworks.in/#organization`, logo `icon-512.png` 512×512, verified Banashankari Bengaluru address, `+91-789-203-9090`, `connect@oworks.in`, founder `Siddaram S Patil`, areas `Bengaluru`, `Karnataka`, `India`, languages `English`, `Kannada`, `Hindi`) and `WebSite` (`https://oworks.in/#website`, `inLanguage: en-IN`).
  - Inner pages: `BreadcrumbList` across all indexable inner pages, `ContactPage` on `/contact`, `Service` items on `/services` & `/services/:slug`, and `CreativeWork` on `/work/:slug`.
  - All unconfirmed fields (`sameAs`, `twitter:site`, `foundingDate`, `aggregateRating`, `priceRange`) were strictly omitted per policy.
- **Accessibility & Internal Links:**
  - Fixed heading hierarchy skipping in `Index.tsx` Sections 7–8 (`h4` -> `h3`), `Work.tsx` (`h3` -> `h2`), `WorkDetail.tsx` (`h4` -> `h3`), `Partnerships.tsx` (`h4` -> `h3`), `Films.tsx` (`h4` -> `h3`), and `Footer.tsx` (`h4` -> `p.eyebrow`).
  - Added `aria-hidden="true"` on decorative numbering (`01`..`06`), `<nav aria-label="...">` landmarks in `Header.tsx` & `Footer.tsx`, explicit `<label htmlFor>` bindings on all inputs in `Contact.tsx` & `Careers.tsx`, converted internal `<a href>` links to `<Link>` in `stacking-card.tsx` and `sticky-content-wrapper.tsx`, fixed `"Adarsh"` slug (`/work/adarsh-hospital`) and 3 film slugs in `Films.tsx`.
  - **Untouched UI Accessibility Notes (Rule 1 preservation):**
    - `label-content-name-mismatch` on `react-chatbotify`'s floating toggle button (`aria-label="open chat"` paired with visible `"1"` unread badge) was left unchanged so the chat launcher badge remains identical.
    - `Footer.tsx` `text-ink-muted` contrast (`#7a7a7a` on light cream) was left unchanged to keep the visual palette identical.

---

### Phase 8 & 9 — Core Web Vitals Optimization & Gated GA4 Analytics
- **Media Optimization:**
  - Compressed the 196 MB `Oworks Portfolio_SV.mp4` into `public/oworks-showreel.webm` (**13.6 MB** / `14,295,520 B`), `public/oworks-showreel.mp4` (**12.8 MB** / `13,463,587 B`), and `public/hero-poster.webp` (**13.4 KB** / `13,692 B`, preloaded on `/`), with `preload="metadata"` in `CreativeHero.tsx`. Removed the raw 196 MB file.
  - Created `scripts/optimize-images.mjs` to generate resized WebP assets across all 11 hospital logos (`~1.77 MB` PNG/large sources -> `~206 KB` total WebP), `Oworks_Black.webp` (`5.6 KB`), `Oworks_Black_Logo.webp` (`4.1 KB`), and `placeholder.webp` (`4.8 KB`).
  - Created `src/components/shared/OptimizedImage.tsx` rendering `<picture className="contents">` WebP + fallback sources with explicit intrinsic `width`/`height`, `decoding="async"`, and `loading="lazy"` (below the fold) / `loading="eager"` + `decoding="sync"` (header mark).
- **Fonts, Smooth Scroll & Bundle Splitting:**
  - Self-hosted the 3 Latin `Bona Nova` `.woff2` subsets in `public/fonts/` (`26.9 KB`, `26.6 KB`, `33.5 KB`) via `@font-face { font-display: swap }` in `src/index.css` and preloaded 400/700 weights in `index.html`, eliminating render-blocking Google Fonts roundtrips.
  - Synchronized `<ReactLenis autoRaf={false}>` inside `Index.tsx` onto GSAP's shared `gsap.ticker` rAF loop + `ScrollTrigger.update` cleanup.
  - Removed duplicate `motion` (`motion/react` -> `framer-motion`) and pruned 19 unused UI/shared files along with 13 unused npm packages (`recharts`, `@google/generative-ai`, `groq-sdk`, `cmdk`, `vaul`, `date-fns`, `embla-carousel-react`, etc.).
  - Added client-only `manualChunks` (`react-vendor`, `motion`, `gsap`) + `rollup-plugin-visualizer` (`bundle-stats.html`) in `vite.config.ts`.
  - Deferred `GTM-KVXK57G5` injection until after `window.load` + `requestIdleCallback` in `index.html`.
- **Gated GA4 (`src/lib/analytics.ts`, `.env.example`):**
  - Reads `import.meta.env.VITE_GA_MEASUREMENT_ID`; does nothing for GA4 when unset and defers `gtag/js` injection until after `window.load` + idle when set, using `send_page_view: false`.
  - Tracks SPA `page_view` on route transitions in `RootLayout` (`src/App.tsx`), non-PII `generate_lead` on valid form submission in `Contact.tsx`, and passive delegated tracking for `click_email`, `click_phone`, `click_whatsapp`, `cta_click`, and `social_click`.

---

## Phase 10 — Final Verification & Before/After Metrics

### Before vs After Lighthouse (`/` on `vite preview`)

| Metric | Mobile Baseline | Mobile Final | Desktop Baseline | Desktop Final |
| --- | --- | --- | --- | --- |
| **Performance** | 58 | **86** (+28) | 92 | **100** (+8) |
| **Accessibility** | 95 | **96** | 95 | **96** |
| **Best Practices** | 96 | **96** | 96 | **96** |
| **SEO** | 100 | **100** | 100 | **100** |
| **FCP** | 3.3 s | **2.8 s** | 0.7 s | **0.6 s** |
| **LCP** | 6.9 s | **3.4 s** (-50.7%) | 1.7 s | **0.6 s** (-64.7%) |
| **TBT** | 300 ms | **130 ms** (-56.7%) | 30 ms | **10 ms** |
| **CLS** | 0 | **0** | 0 | **0** |
| **Speed Index** | 6.2 s | **2.8 s** (-54.8%) | 1.5 s | **0.6 s** (-60.0%) |
| **TTI** | 8.8 s | **5.4 s** | 1.8 s | **1.0 s** |
| **Transfer Weight** | 27,136 KiB | **3,699 KiB** (-86.4%) | 27,215 KiB | **3,931 KiB** (-85.6%) |

### QA Pass / Fail Checklist
- **TypeScript (`npx tsc --noEmit`):** PASS (0 errors).
- **ESLint:** PASS (`0` errors and `0` warnings across all modified/added source directories; note `npm run lint` across the entire repo still reports 1 pre-existing error in untouched, unimported `src/components/ui/textarea.tsx` and 7 pre-existing `react-refresh/only-export-components` warnings).
- **Build & Prerendering (`npm run build`):** PASS (all 33 static `.html` files generated; `public/sitemap.xml` built with 25 indexable URLs).
- **Meta, Headings & JSON-LD Audit (`verify-meta.mjs`):** PASS (`TOTAL HTML FILES: 33 ISSUES: 0` — unique titles <= 60 chars, 140–160 char descriptions, canonical/robots rules, 1 `<h1>` per page, valid JSON-LD graphs).
- **Google Search Console Tag Check:** PASS (`33/33` `dist/**/*.html` files contain `<meta name="google-site-verification" content="duLZtqdUQqcmsGzWHvIXuAlBLRc81Zk0WzRsai7rgw4">`).
- **SSR Hydration & Console Errors (`verify-hydration.mjs` & `/404.html`):** PASS (`0` runtime/hydration errors across `/`, `/about`, `/services`, `/work`, `/work/shree-aaraike`, `/contact`, and `/404.html`). *(Note: hitting an arbitrary `/does-not-exist-404` URL under local `vite preview` returns `dist/index.html` because `vite preview` defaults to SPA fallback; in production on Vercel, `vercel.json` serves `dist/404.html` cleanly with HTTP 404 status.)*
- **Template Leftover Scan:** PASS (`0` code/head hits for Lovable/gptengineer/Portfolio Template/Elena Vance/lorem/hello@agency.com; only visible form placeholder `placeholder="name@example.com"` in `src/pages/Careers.tsx` intentionally kept intact per Rule 1).
- **Technical Endpoints (`verify-technical.mjs`):** PASS (HTTP 200 for `/robots.txt`, `/sitemap.xml`, `/site.webmanifest`, `/favicon.ico`, `/icon.svg`, `/apple-touch-icon.png`, `/icon-192.png`, `/icon-512.png`, `/og-image.png`, `/llms.txt`).
- **Visual Parity (`51` screenshots across `1440px`, `768px`, `390px`):** PASS (verified visually against baseline screenshots across Desktop, Tablet, and Mobile with zero layout, typography, or animation regression).

---

## Phase 11 — Content & Local Growth Roadmap (Recommendations Only — No Copy Altered)

1. **Replace `/placeholder.jpg` With Real Hospital Case-Study & Documentary Assets:**
   - Upload authentic photography for `Shree Aaraike`, `Sadbhava`, `Adarsh`, and the 8 remaining hospitals (`work.ts`), plus real film stills on `/films` and `/insights` so rich visual snippets, `ImageObject` previews, and engagement metrics reflect finished hospital work.
2. **Primary Keyword Clusters to Target Across Core Pages (India & Karnataka):**
   - *Home / `/partnerships`:* `"healthcare communication studio Bengaluru"`, `"hospital branding agency India"`, `"monthly hospital content retainer Karnataka"`, `"medical content strategy Bengaluru"`
   - *`/services/films-and-documentaries` & `/films`:* `"hospital documentary film production India"`, `"doctor education video production Bengaluru"`, `"healthcare process film agency"`
   - *`/services/spaces-signage-and-experience`:* `"hospital wayfinding signage design Bengaluru"`, `"clinic environmental graphics India"`
   - *`/work`:* Pair city-specific specialty pages (`"gastro hospital branding Bengaluru"`, `"chest hospital communication Kalaburagi"`, etc.) with measurable outcome narratives where permitted by hospital partners.
3. **Complete Stub & Placeholder Pages Before Un-`noindex`-ing:**
   - Author full legal policies for `/privacy` and `/terms`, replace `mockFilms` in `/films/:slug` with real documentary reels + structured `VideoObject` JSON-LD (once real thumbnail, duration, uploadDate, and stream URLs exist), and replace sample articles in `/insights` with authored articles before removing `noindex` and adding them to `INDEXABLE_PATHS`.
4. **Local Entity & Authority Building:**
   - Claim/update Google Business Profile for **Oworks Marketing Tech Pvt Ltd** (`985, 13th Cross, 21st Main Rd, Banashankari 2nd Stage, Bengaluru 560070`), matching exact NAP formatting (`+91 789 203 9090`) and adding category `Marketing agency` / `Advertising agency` + `Video production service`.

---

## `TODO_CONFIRM` & Post-Deploy Checklist

### Items Requiring Owner Confirmation (`TODO_CONFIRM`)
1. **Official Social Media Handles (`sameAs` & `twitter:site`):** `Footer.tsx` links generic roots (`linkedin.com`, `instagram.com`, `youtube.com`) and `Header.tsx` mobile drawer links `#`. Confirm exact company handles to add into `Footer.tsx`, `Header.tsx`, `src/seo/seo.config.ts`, and `src/seo/schema.ts`.
2. **Unconfirmed Schema Metadata (Omitted Until Verified):** `foundingDate`, `priceRange`, `openingHoursSpecification`, and verified review/rating citations.
3. **Legal & Editorial Content:** Full Privacy Notice (`/privacy`), Terms of Service (`/terms`), authentic Insights articles (`/insights`), and replacement imagery for `/placeholder.jpg`.
4. **Careers Email Placeholder:** `src/pages/Careers.tsx` uses `placeholder="name@example.com"` inside an email input (`Rule 1` preserved it as visible UI).

### Manual Hosting & Analytics Steps After Merge/Deploy
1. **Domain Redirect (`www` -> apex):** In your Vercel Dashboard &rarr; Project &rarr; **Settings &rarr; Domains**, set `www.oworks.in` to permanently redirect (`301`) to `https://oworks.in`.
2. **Supply Environment Variables in Hosting Dashboard:** Add `VITE_GA_MEASUREMENT_ID` (your live GA4 `G-...` ID), `VITE_ENQUIRY_ENDPOINT`, and `VITE_CHAT_API_ENDPOINT` in Vercel Environment Variables (documented in `.env.example`), then trigger a fresh production deploy so the build embeds them.
3. **Submit Sitemap & Inspect URLs in Google Search Console:** Submit `https://oworks.in/sitemap.xml`, run **URL Inspection** on `https://oworks.in/` and key `/services/*` & `/work/*` pages, and confirm `oworks.vercel.app` returns `X-Robots-Tag: noindex, nofollow`.

