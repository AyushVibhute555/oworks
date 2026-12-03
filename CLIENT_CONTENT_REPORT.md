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
