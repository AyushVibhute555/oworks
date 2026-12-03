# Client Case Studies Integration Report — Oworks (`https://oworks.in`)

**Branch:** `client-case-studies`  
**Audit Date:** 2026-12-03  
**Base Commit:** `7d825ee` (`main`, with `seo-optimization` already merged)

---

## Phase 1 — Codebase Audit

### 1. Work / Clients Components, Routes & Demo Data
- **Work Index Route & Component:** `/work` $\rightarrow$ `src/pages/Work.tsx`
- **Client Detail URL Pattern & Component:** `/work/:slug` $\rightarrow$ `src/pages/WorkDetail.tsx` (URL pattern `/work` and `/work/<slug>` preserved)
- **Routing & Prerender Registry:**
  - `src/routes.tsx` (`path: "work"` and `path: "work/:slug"` using `getStaticPaths`)
  - `src/seo/routes.mjs` (`WORK_SLUGS` + `ROUTE_ENTRIES`) & `scripts/generate-sitemap.mjs`
- **Structured Data & SEO Head:**
  - `src/seo/seo.config.ts` (`STATIC_PAGE_SEO["/"]`, `STATIC_PAGE_SEO["/work"]`, `getWorkSeo`)
  - `src/seo/schema.ts` (`getWorkDetailSchema`, `getInnerPageSchema`)
  - `src/components/seo/Seo.tsx`
- **Existing Demo Data File:** `src/data/work.ts` (`CASE_STUDIES` containing 11 synthetic/demo case study objects with unverified claims, fabricated years, placeholder `/placeholder.jpg` URLs, a synthetic quote on `shree-aaraike`, wrong locations on Bilva Hospital / Janani Hospital / Kamareddy Hospital, and a metric claim `boosting maternity package bookings by over 40%` on Janani Hospital).
- **Other Files Referencing Clients/Work:**
  - `src/pages/Index.tsx` (Section 4 "Work built close to the organisation", 3 featured work cards linking to `/work/shree-aaraike`, `/work/sadbhava`, `/work/adarsh-hospital` with `/placeholder.jpg`)
  - `src/components/shared/ClientMarquee.tsx` (11 logos linking to `/work/<slug>`, including non-portfolio `bilva-wellness` and old slugs)
  - `src/pages/Partnerships.tsx` (imports `CASE_STUDIES.slice(0, 3)` for "Selected healthcare work")

### 2. Match Existing Entries Against PART 2 (14 Healthcare Clients)

| # | PART 2 Slug | PART 2 Client Name | Location | Existing Status (`src/data/work.ts`) | Action |
| --- | --- | --- | --- | --- | --- |
| 01 | `shree-aaraike-hospital` | Shree Aaraike Hospital | Kalaburagi, Karnataka | Exists under old slug `shree-aaraike` | Migrate to `shree-aaraike-hospital` + 301 redirect in `vercel.json` |
| 02 | `adarsh-hospital` | Adarsh Hospital | Kalaburagi, Karnataka | Exists (`adarsh-hospital`) with synthetic copy & location `Karnataka` | Replace with PART 2 copy |
| 03 | `sadbhava-hospital` | Sadbhava Hospital | Kalaburagi, Karnataka | Exists under old slug `sadbhava` | Migrate to `sadbhava-hospital` + 301 redirect in `vercel.json` |
| 04 | `bilva-hospital` | Bilva Hospital | Kalaburagi, Karnataka | Exists (`bilva-hospital`) with wrong location (`Bengaluru`) | Replace with PART 2 copy |
| 05 | `brain-and-minds-hospital` | Brain and Minds Hospital | Kalaburagi, Karnataka | Exists as `Brain & Mind Hospital` under old slug `brain-and-mind` | Migrate to `brain-and-minds-hospital` + 301 redirect in `vercel.json` |
| 06 | `brainix` | Brainix | Kalaburagi, Karnataka | Exists (`brainix`) with wrong location (`Bengaluru`) | Replace with PART 2 copy |
| 07 | `kamareddy-hospital` | Kamareddy Hospital | Kalaburagi, Karnataka | Exists (`kamareddy-hospital`) with wrong location (`Telangana / Karnataka`) | Replace with PART 2 copy |
| 08 | `arka-diagnostic-and-scanning-centre` | Arka Diagnostic and Scanning Centre | Kalaburagi, Karnataka | **Missing** | Create from PART 2 |
| 09 | `gurusharan-arthritis-and-rheumatology-clinic` | Gurusharan Arthritis and Rheumatology Clinic | Kalaburagi, Karnataka | **Missing** | Create from PART 2 |
| 10 | `basaveshwar-hospital` | Basaveshwar Hospital | Kalaburagi, Karnataka | Exists (`basaveshwar-hospital`) with synthetic copy | Replace with PART 2 copy |
| 11 | `heartcare-clinic` | Heartcare Clinic | Bengaluru, Karnataka | **Missing** | Create from PART 2 |
| 12 | `janani-hospital` | Janani Hospital | Sindhanur, Karnataka | Exists (`janani-hospital`) with wrong location & unverified `40%` claim | Replace with PART 2 copy |
| 13 | `shankars-eye-hospital` | Shankar's Eye Hospital | Kerala | **Missing** | Create from PART 2 |
| 14 | `atharva-chest-hospital` | Atharva Chest Hospital | Kalaburagi, Karnataka | Exists (`atharva-chest-hospital`) with synthetic copy | Replace with PART 2 copy |
| — | `bilva-wellness` *(demo-only)* | Bilva Wellness | Bengaluru, Karnataka *(demo)* | Exists in `work.ts` & `ClientMarquee.tsx`, **not in PART 2** | Mark `draft: true`, `noindex`, exclude from prerender & sitemap |

### 3. Business Details Check (`Footer.tsx` & `Contact.tsx`)
Portfolio business details: `Oworks Marketing Tech Pvt. Ltd., 985, 13th, 21st Main Rd, above Heart Care Clinic, Siddanna Layout, Banashankari Stage II, Banashankari, Bengaluru, Karnataka 560070; +91 78920 39090; connect@oworks.in; www.oworks.in`.
- `src/components/layout/Footer.tsx` currently displays `Oworks Marketing Tech Pvt Ltd`, `985, 13th Cross, 21st Main Rd, Banashankari 2nd Stage, Bengaluru, Karnataka 560070`, `connect@oworks.in`, and `+91 789 203 9090` (omits `"above Heart Care Clinic, Siddanna Layout"`, `"Banashankari Stage II"`, `"Pvt. Ltd."` punctuation, and `www.oworks.in`; phone formatted with spaces). Left unchanged per instructions.
- `src/pages/Contact.tsx` displays `Oworks Marketing Tech Pvt Ltd`, `985, 13th Cross, 21st Main Rd, above Heart Care Clinic, Siddanna Layout, Banashankari 2nd Stage, Bengaluru, Karnataka 560070`, `connect@oworks.in`, and `+91 789 203 9090`. Left unchanged per instructions.

### 4. Existing Demo Images & Assets Inventory (Retained, Never Deleted)
- `public/placeholder.jpg`, `public/placeholder.webp`
- `public/logos/bilva wellness logo.png`, `public/logos/bilva wellness logo.webp`, `public/logos/bilva wellness logo.avif`, `public/logos/originals/bilva wellness logo.avif`
- `src/assets/portrait-main.jpg`, `src/assets/workspace.jpg`
- `src/assets/gallery/gallery-1.jpg` through `gallery-24.jpg`
- `src/assets/projects/ember-hero.jpg`, `meridian-hero.jpg`, `northlight-hero.jpg`, `stillwater-hero.jpg`

---

## Phases 2–8 — Implementation Summary

### 1. Files Added & Changed (`7d825ee..HEAD` on `client-case-studies`)

| Status | Path | Purpose |
| --- | --- | --- |
| Modified | `.gitignore` | Ignore raw source image drops under `assets-raw/clients/*/*` while tracking `README.md`. |
| Added | `CLIENT_CONTENT_REPORT.md` | Audit findings, changed files, image checklists, verification items, and QA table. |
| Added | `assets-raw/clients/README.md` | Portfolio slide crop instructions & raw filename convention (`--hero`, `--<category>--<nn>`). |
| Modified | `package.json` | Added `"images:clients": "node scripts/process-client-images.mjs"`. |
| Added | `scripts/process-client-images.mjs` | Sharp pipeline: 600/1200/1600px `<250 KB` WebP generation, metadata stripping, colour sampling from logos, `1200x630` `og.jpg` generation. |
| Added | `scripts/check-seo-lengths.mjs` | Automated build QA verifying title `<= 60`, description `<= 160`, single `<h1>`, no `<meta name="keywords">`, canonicals, JSON-LD, `sitemap.xml`, `og.jpg`, and zero demo/placeholder text in `dist/work*.html`. |
| Added | `src/data/clients.ts` | Typed 14-client dataset (`CLIENTS`), drafted `bilva-wellness` (`DRAFT_CLIENTS`), `SERVICE_TAG_TAXONOMY`, `GALLERY_CATEGORY_LABELS`, `WORK_INDEX_SEO`, `clientRoutes`, `getClient`, `getRelated`. |
| Added | `src/data/client-image-alts.json` | Alt-text override map (currently empty `{}`). |
| Added | `src/data/client-images.generated.json` | Generated manifest (`hero`, `ogImage`, `dominantColours`, `gallery`). |
| Modified | `src/data/work.ts` | Replaced 567 lines of synthetic case-study copy with clean compatibility re-exports over `CLIENTS`. |
| Added | `src/components/shared/ClientCardThumbnail.tsx` | Responsive `<img srcSet sizes width height>` when hero image exists, or brand-colour fallback card with client name. |
| Modified | `src/components/shared/ClientMarquee.tsx` | Removed `bilva-wellness`; mapped 10 PART 2 logos to canonical `/work/<slug>` routes. |
| Modified | `src/components/seo/Seo.tsx` | Added `preloadHero` support for `<link rel="preload" as="image" fetchpriority="high">`. |
| Modified | `src/pages/Work.tsx` | Work index page wired to `CLIENTS`, 9 taxonomy filter pills, real `/work/<slug>` links, and `CollectionPage`/`ItemList` JSON-LD. |
| Modified | `src/pages/WorkDetail.tsx` | Detail template implementing exact `h1` + `h2` sequence, conditional optional blocks (`logo`, `brandColours`, `heroImage`, `Results`, `Selected work`), Prev/Next links, `More healthcare work`, `NOINDEX_ROBOTS` for `draft`. |
| Modified | `src/pages/Index.tsx` | Section 4 wired to `CLIENTS.slice(0, 3)` with `<ClientCardThumbnail />` and real `<Link to="/work/<slug>">` anchors. |
| Modified | `src/pages/Partnerships.tsx` | Selected healthcare work cards wired to `CLIENTS.slice(0, 3)` + `<ClientCardThumbnail />`. |
| Modified | `src/seo/routes.mjs` | `WORK_SLUGS` updated to the 14 PART 2 slugs; excludes draft `bilva-wellness`. |
| Modified | `src/seo/seo.config.ts` | Updated Home & Work index metadata (adding healthcare agency keywords in config), added `getWorkSeo(client)`. |
| Modified | `src/seo/schema.ts` | Added `getWorkIndexSchema` (`CollectionPage` + `ItemList`) and `getWorkDetailSchema` (`BreadcrumbList` + `CreativeWork` with conditional `inLanguage: ["en", "kn"]`). |
| Modified | `vercel.json` | Added 3 permanent `301` redirects from old slugs (`/work/shree-aaraike`, `/work/sadbhava`, `/work/brain-and-mind`). |
| Modified | `public/sitemap.xml` | Regenerated cleanly with 28 indexable URLs (Home, Work index, 14 client pages, plus non-client pages). |
| Added | `public/images/clients/<slug>/og.jpg` | 14 brand `1200x630` JPG OpenGraph images generated for each PART 2 client. |

### 2. Demo Content Removed, Migrated, or Drafted
- **Drafted (`draft: true`):** `bilva-wellness` (`Bilva Wellness`) is excluded from `CLIENTS`, `WORK_SLUGS`, prerender output (`dist/work/bilva-wellness.html` omitted), `public/sitemap.xml`, `Work` index, and `ClientMarquee`. Visiting `/work/bilva-wellness` sets `robots: "noindex,follow"`.
- **Migrated slugs (with `301` redirects in `vercel.json`):** `shree-aaraike` -> `shree-aaraike-hospital`, `sadbhava` -> `sadbhava-hospital`, `brain-and-mind` -> `brain-and-minds-hospital`.
- **Removed synthetic demo copy:** Deleted fabricated project years (`"2024"`, `"2023"`), unverified metric (`"boosting maternity package bookings by over 40%"`), synthetic director testimonial quote, fake Bengaluru/Telangana locations on Bilva/Janani/Kamareddy, and `/placeholder.jpg` bindings from Work components, `Index.tsx` Section 4, `Partnerships.tsx`, and `work.ts`.
- **Existing `public/logos/*` note:** Ten PART 2 clients already map to files in `public/logos/`. Two unmapped files (`public/logos/Arka Hospital logo.png` and `public/logos/Gurusharan Arthritis & Rheumatology Clinic.png`) remain on disk pending verification against cropped portfolio logos. All demo files listed in Phase 1 Section 4 remain on disk cleanly.
- **Work Index `<title>` trim:** The PART 2 string `"Our Work: Hospital and Healthcare Branding Portfolio | Oworks"` rendered `61` characters (`> 60` max in Phase 9 Check 2); shortened `and` -> `&` (`"Our Work: Hospital & Healthcare Branding Portfolio | Oworks"`, `59` characters).

### 3. Future Architecture Recommendation (Phase 6)
- **Service-tag landing pages:** The 9 `SERVICE_TAG_TAXONOMY` chips on `/work` currently filter `/work` interactively and render as non-link text chips on detail pages (no service landing pages created per Phase 6 rules). Recommended follow-up: create dedicated SEO landing pages (e.g. `/services/hospital-branding`, `/services/hospital-hoardings`, `/services/ambulance-branding`, etc.) matching the 9 service tags and cross-link chips once those pages exist.

---

## Per-Client Image Checklist (Cropped Artwork Needed from Portfolio PDF)

Crop each 16:9 slide to artwork only (skip Contents pages), drop PNG/JPG files into `assets-raw/clients/<slug>/`, then run `npm run images:clients` to generate responsive `600/1200/1600px` WebP files + update `og.jpg` and `src/data/client-images.generated.json`.

| # | Client Slug | Brand Colours Status | Files Needed (`assets-raw/clients/<slug>/`) | PDF Pages | Suggested Count |
| --- | --- | --- | --- | --- | --- |
| 01 | `shree-aaraike-hospital` | `#941D1E`, `#EFBB89` (set) | `--hero`, `--logo--01`, `--internal--01..02`, `--hoarding--01`, `--flyer--01`, `--stationery--01..03`, `--ambulance--01`, `--social--01` | p12, p4, p7/p9, p11, p14, p16/p18/p19, p21, p23 | **11** |
| 02 | `adarsh-hospital` | `#CE2E29`, `#433E3D` (set) | `--hero`, `--logo--01`, `--file-design--01..02`, `--hoarding--01..02`, `--poster--01`, `--invitation--01`, `--social--01` | p33, p26, p28/p29, p31/p32, p35, p37, p39 | **9** |
| 03 | `sadbhava-hospital` | `#0080C6`, `#00B9AD` (set) | `--hero`, `--logo--01`, `--building-branding--01..05`, `--hoarding--01..02`, `--brochure--01`, `--social--01`, `--stationery--01` | p49, p42, p44–p48, p51/p52, p54, p56, p58 | **12** |
| 04 | `bilva-hospital` | `#3AA9C8`, `#5BBD72` (set) | `--hero`, `--logo--01`, `--file-design--01`, `--packaging--01`, `--flyer--01` | p67, p61, p63, p65, p69 | **5** |
| 05 | `brain-and-minds-hospital` | `#1D813E`, `#D54D27` (sampled from logo) | `--hero`, `--brand-kit--01`, `--stationery--01`, `--file-design--01`, `--poster--01` | p74, p72, p75, p77, p79 | **5** |
| 06 | `brainix` | `#4B4B4C`, `#F72D55` (sampled from logo) | `--hero`, `--logo--01`, `--poster--01` | p84, p80, p82 | **3** |
| 07 | `kamareddy-hospital` | `#A85531`, `#49693D` (sampled from logo) | `--hero`, `--brand-kit--01`, `--internal--01`, `--hoarding--01..02`, `--packaging--01`, `--poster--01` | p92, p87, p89, p91/p94, p96, p98 | **7** |
| 08 | `arka-diagnostic-and-scanning-centre` | `#57AFE2`, `#B14198`, `#7764AB` (set) | `--hero`, `--logo--01`, `--social--01..02`, `--internal--01..02` | p105, p101, p103/p107, p108/p109 | **6** |
| 09 | `gurusharan-arthritis-and-rheumatology-clinic` | **Needs logo/hero sample** (`[]`) | `--hero`, `--logo--01`, `--carousel--01` *(or `--01..nn` per slide)* | p112, p110, p114 | **3+** |
| 10 | `basaveshwar-hospital` | `#458ECC`, `#ACD252` (sampled from logo) | `--hero`, `--logo--01`, `--social--01`, `--standee--01`, `--internal--01`, `--hoarding--01` | p123, p115, p117, p119, p121, p125 | **6** |
| 11 | `heartcare-clinic` | **Needs logo/hero sample** (`[]`) | `--hero`, `--logo--01`, `--banner--01..02` | p128, p126, p130/p131 | **4** |
| 12 | `janani-hospital` | `#0496D8`, `#A9CF3A` (sampled from logo) | `--hero`, `--logo--01` | p134, p132 | **2** |
| 13 | `shankars-eye-hospital` | **Needs logo/hero sample** (`[]`) | `--hero`, `--logo--01`, `--internal--01..03` | p137, p135, p138–p140 | **5** |
| 14 | `atharva-chest-hospital` | `#14B3AB`, `#4584B5` (sampled from logo) | `--hero`, `--logo--01`, `--poster--01..02` | p143, p141, p145/p146 | **4** |

**Total expected source images:** 82+ cropped slides across all 14 clients. *(Note: Currently `gurusharan-arthritis-and-rheumatology-clinic`, `heartcare-clinic`, and `shankars-eye-hospital` have empty `dominantColours: []` in `client-images.generated.json` until their logo/hero raw drops are processed.)*

---

## Claims & Business Details for Owner Verification

All copy below comes strictly from PART 2 inputs (no invented claims were added), and is flagged for final owner/compliance sign-off:

1. **Regional "First" Claim (`adarsh-hospital`):** `"announced as a first for Kalyana Karnataka"` in `brief` — confirm documented client approval for this historical launch claim.
2. **Patient-Facing Campaign Headline (`adarsh-hospital`):** `"Walk again, without pain"` in `outcome` and institutional title `"Institute for Robotic Surgery"` in `whatWeDid` — verify quoted creative wording matches hospital-approved campaign sign-off.
3. **Diagnostic Accuracy Copy (`arka-diagnostic-and-scanning-centre`):** `"banners promoting accurate, precise diagnostics"` in `whatWeDid` — confirm banner copy matches accredited laboratory scope when artwork is published.
4. **24/7 Service Claims (`shree-aaraike-hospital`, `kamareddy-hospital`):** `"24/7 ambulance"` (`shree-aaraike-hospital`) and `"24x7 trauma care"` (`kamareddy-hospital`) — confirm 24-hour emergency availability remains active.
5. **Facility Slogan (`sadbhava-hospital`):** Entrance panel copy `"Transformation Begins Here"` and `"recovery-themed messages"` — confirm exact wording against final signage installation photos.
6. **Outreach Camp Copy (`basaveshwar-hospital`, `bilva-hospital`):** `"free health check-up for school students"` (`basaveshwar-hospital`) and `"cardiac screening camp"` (`bilva-hospital`) — confirm past campaign context clearly stays framed as delivered communication work.
7. **Logo Mapping Verification:** Confirm whether existing `public/logos/Arka Hospital logo.png` and `public/logos/Gurusharan Arthritis & Rheumatology Clinic.png` match the portfolio PDF logos before wiring them into `clients.ts`.
8. **Heartcare Clinic Palette (`heartcare-clinic`):** Copy states `"orange and magenta palette"`; supply exact hex values or logo (`p126`) so `dominantColours` samples accurately.
9. **Footer / Contact Business Details (Untouched):** Portfolio details list `Oworks Marketing Tech Pvt. Ltd., 985, 13th, 21st Main Rd, above Heart Care Clinic, Siddanna Layout, Banashankari Stage II, Banashankari, Bengaluru, Karnataka 560070; +91 78920 39090; connect@oworks.in; www.oworks.in`. Confirm whether to align `Footer.tsx` & `Contact.tsx` phrasing in a separate commit.

---

## Results Metrics Still to Collect (`results: []`)

Currently `results` is empty (`[]`) across all 14 clients so the `"Results"` section stays cleanly hidden until client-approved, factual figures are gathered:

- **Launch & Outdoor Campaigns (`shree-aaraike-hospital`, `adarsh-hospital`, `kamareddy-hospital`, `basaveshwar-hospital`, `bilva-hospital`):** Approved launch footfall/OPD enquiry counts, screening camp turnout (`bilva-hospital`, `basaveshwar-hospital`), outdoor/transit hoarding display periods & station/airport placement specs.
- **Social Media Retainers (`gurusharan-arthritis-and-rheumatology-clinic`, `janani-hospital`, `arka-diagnostic-and-scanning-centre` + multi-channel retainers):** Verified 90-day / 6-month impressions, carousel saves/shares (`gurusharan`), awareness-day reach (`janani-hospital`), and website/appointment enquiry click volume.
- **Print, Stationery, Packaging & Building Signage (`sadbhava-hospital`, `brain-and-minds-hospital`, `brainix`, `heartcare-clinic`, `shankars-eye-hospital`, `atharva-chest-hospital`):** Scope counts (total signboards/rooms branded at Sadbhava Building, print quantities distributed, bilingual Kannada/English asset adoption metrics).

---

## Phase 9 — QA Verification Results

| # | Check | Status | Verified Details & Metrics |
| --- | --- | --- | --- |
| 1 | Build & static HTML completeness | **PASS** | `npx tsc --noEmit`, `npx eslint src/pages src/components/shared src/data src/seo`, and `npm run build` exited `0`. Prerendered 36 HTML pages (Home, Work index, all 14 client pages with H1, canonical, JSON-LD, and full visible copy in static HTML). |
| 2 | `scripts/check-seo-lengths.mjs` | **PASS** | Passed with **0 failures** across all 36 `dist/**/*.html` files (`title <= 60`, `description <= 160`, single `<h1>`, `0` `<meta name="keywords">`, valid self-canonicals, valid `CollectionPage`/`BreadcrumbList`/`CreativeWork` JSON-LD). |
| 3 | Sitemap completeness | **PASS** | `public/sitemap.xml` generated cleanly with `28` indexable URLs (including `/`, `/work`, and all 14 `/work/<slug>` routes; drafted `bilva-wellness` excluded). |
| 4 | Zero placeholder / empty optional blocks | **PASS** | `0` occurrences of `placeholder`, `TODO`, or `lorem` across `dist/work.html` & `dist/work/*.html`. Checked live rendered DOM: `heroImage: null`, `results: []`, and `gallery: []` hide `"Results"` and `"Selected work"` sections cleanly; card thumbnails render crisp brand-colour blocks with client names. |
| 5 | Multi-viewport visual parity (`390`, `768`, `1440`) | **PASS** | Captured before/after screenshots across `390px`, `768px`, and `1440px`. Non-client sections (`Home` Hero, `Services`, Header/Footer) remain pixel-identical; `Home` Section 4 & `/work` & `/work/<slug>` render with consistent typography, spacing, and fallback cards. |
| 6 | Runtime, hydration, nav & Mobile Lighthouse | **PASS** | All 20 checked routes returned HTTP `200`; Chrome CDP sweep across 17 prerendered routes recorded `0` runtime errors, `0` console errors, `0` broken images, working `/work` taxonomy filters (`14 -> 2 -> 14`), working Prev/Next links, and `robots="noindex,follow"` on `/work/bilva-wellness`. Mobile Lighthouse on `/`: **84 Performance, 96 Accessibility, 96 Best Practices, 100 SEO, LCP 3.3s, CLS 0, TBT 190ms** (baseline pre-SEO: `58 / 6.9s LCP`; post-SEO `main` baseline: `86 / 3.4s LCP / 130ms TBT`). Mobile Lighthouse on `/work`: **56 Performance, 96 Accessibility, 96 Best Practices, 100 SEO, LCP 5.6s, CLS 0, TBT 910ms** (`motion` + `react-vendor` parse cost on headless emulation); on `/work/shree-aaraike-hospital`: **63 Performance, 96 Accessibility, 96 Best Practices, 100 SEO, LCP 5.5s, CLS 0, TBT 510ms**. |

