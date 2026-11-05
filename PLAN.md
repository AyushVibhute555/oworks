# Implementation Plan: Oworks Website Rebuild
**Project:** Oworks Marketing Tech Pvt Ltd (`oworks.vercel.app`)  
**Target Branch:** `redesign/next` (isolated from `main` to preserve the deployed demo)  
**Date:** 29 October 2026  
**Status:** Awaiting User Approval before Phase 2 Execution

---

## 1. Executive Summary & Architecture Strategy

### 1.1 Goal
Transform the current "boxy" portfolio template into the official website for **Oworks Marketing Tech Pvt Ltd** (Bengaluru). The build will strictly implement the verbatim agency brief copy from Part B, eliminate all demo/template artifacts, replace rigid boxed containers with a continuous, flowing design system, and establish an accessible, high-performance static foundation.

### 1.2 Architectural Decisions Summary
1. **Framework & Rendering**: Migrate to **Next.js 14+ (App Router)** with Static Site Generation (`output: "export"` or statically generated routes with serverless API route handlers on Vercel). Branch: `redesign/next`.
2. **CMS**: **Keystatic** paired with a typed local Zod content layer. Content stored as Git-backed Markdown/JSON in `content/`. Every entry carries `status: "draft" | "published"`. Only `published` entries render in production.
3. **Forms**: Native Next.js Route Handlers (`app/api/contact/route.ts` and `app/api/careers/route.ts`) powered by **Resend** and validated with Zod. Driven strictly by environment variables: `RESEND_API_KEY`, `CONTACT_FORM_RECIPIENT`, and `CAREERS_FORM_RECIPIENT`.
4. **Styling & Motion**: Tailwind CSS with custom editorial flow utilities, CSS variables, and **Framer Motion** for restrained scroll reveals and flow-line drawing. Remove `lenis` and `gsap`.
5. **Typography**: Self-hosted **Instrument Sans** (primary brand variable font) + **Noto Sans Kannada** (regional language fallback with `unicode-range: U+0C80-0CFF`).
6. **Security Alert & Remediation**: Disclosed API key (`VITE_GROQ_API_KEY`) found in `.env.local` and inlined into `dist/assets/index-DK0rsCLE.js`. Chatbot and associated dependencies (`@google/generative-ai`, `groq-sdk`, `react-chatbotify`) will be completely deleted. The key should be revoked immediately in the Groq console.

---

## 2. Baseline Metrics (Measured vs. Targets)

Lighthouse mobile audit measured on the current live deployment (`https://oworks.vercel.app`) using Chrome Headless:

| Metric | Measured Baseline (Current Live) | Phase 7 Target |
|---|---|---|
| **Lighthouse Performance (Mobile)** | **53 / 100** (Measured) | **≥ 95 / 100** |
| **First Contentful Paint (FCP)** | **4.2 s** (Measured) | **≤ 1.2 s** |
| **Largest Contentful Paint (LCP)** | **5.0 s** (Measured) | **≤ 2.0 s** |
| **Total Blocking Time (TBT)** | **690 ms** (Measured) | **≤ 50 ms** |
| **Cumulative Layout Shift (CLS)** | **0.00** (Measured) | **0.00** |
| **Speed Index** | **5.1 s** (Measured) | **≤ 1.8 s** |
| **Accessibility Score** | **95 / 100** (Measured) | **100 / 100** |
| **Best Practices Score** | **96 / 100** (Measured) | **100 / 100** |
| **SEO Score** | **100 / 100** (Measured on homepage; deep pages lack meta) | **100 / 100** (Across all routes) |
| **Main JS Bundle Size** | **984.90 kB** uncompressed / **325.91 kB** gzip | **< 120 kB** initial load |
| **Hero Media Size** | **196 MB** in `public/` (Uncompressed MP4) | **< 3 MB** (Silent MP4 + WebM + Poster) |

---

## 3. Design System: "Flowing, Not Boxy"

The client's central visual directive is that the current site looks "boxy, boxy" and must feel continuous and organic. The flow will be created through layout geometry, transitions, and rhythm:

```
[ Hero Section (Dark / Ambient) ]
        │  (Soft outward curve mask / tonal melt)
        ▼
[ Introduction (Warm Paper) ] ◄── Continuous 1.5px Flow Line begins
        │  (Asymmetric 12-col staggered placement)
        ▼
[ Healthcare Partnership (Arch Mask on imagery) ]
        │  (Overlapping text/image plane, negative margin)
        ▼
[ Selected Work (Horizontal snap showreel with progress line) ]
        │  (Seamless background flow)
        ▼
[ Capabilities & Featured Film (Staggered flowing rows + Video on demand) ]
        │  (Gentle curved boundary into dark tone)
        ▼
[ Closing CTA (Near Black) ]
```

### 3.1 Design Tokens (`src/styles/tokens.css`)
```css
:root {
  --ink: #0F0F0E;          /* Near black */
  --ink-soft: #1B1A18;
  --paper: #F6F2EA;        /* Warm white */
  --paper-deep: #EDE7DB;
  --muted: #5E5A52;        /* WCAG AA compliant: contrast 5.1:1 on --paper (replaces failing 4.02:1) */
  --accent: #C8553D;       /* Temporary accent; 1-line update once Oworks confirms */
  --line: color-mix(in srgb, var(--ink) 12%, transparent);
  --radius-arch: 999px 999px 24px 24px;
  --radius-soft: 40px;
  --radius-pill: 9999px;
  --ease-flow: cubic-bezier(0.22, 1, 0.36, 1);
}
```

### 3.2 Concrete De-Boxification Rules
1. **Eliminate Card Chrome**: Strip all `border border-divider`, `rounded-none`, and `shadow-2xl` from content cards. Group content with generous whitespace, typographic hierarchy, and soft tonal backgrounds.
2. **Signature Organic Geometry**: Apply `--radius-arch` to portrait imagery and `--radius-soft` (40px) to landscape imagery. Buttons, tags, and category filters are always pills (`rounded-full`).
3. **Continuous Flow Line**: A single 1.5px SVG stroke with `--accent` color tracing down the long editorial pages. Progressive drawing driven by scroll via Framer Motion `pathLength`. Fully static when `prefers-reduced-motion: reduce` is active.
4. **Connected Sequence Paths**: Replace the boxed 6-step pricing cards and process boxes with continuous curved paths/timelines for:
   - "How the month works" (6 steps on Healthcare Communication)
   - "Process" (5 steps on Films and Documentaries)
   - "How we work" (4 statements on About)
5. **Seamless Section Transitions**: Replace all 1px divider lines (`border-b border-divider`) with soft tonal melts (`bg-gradient-to-b from-paper to-paper-deep`), negative-margin image overlaps, or gentle SVG curved boundaries.
6. **Asymmetric 12-Column Grid**: Offset headings and media across alternating columns (e.g. text cols 1–6, image cols 6–12 with 10% overlap). Avoid identical 3-column rows.

---

## 4. CMS & Content Architecture (Keystatic)

### 4.1 Content Model
Located in `content/` with strict Zod schemas:
- `projects/` (Case Studies):
  - Fields: `title`, `summary`, `client`, `year`, `category` (All, Healthcare, Communication, Brand, Film, Digital, Experience), `challenge`, `approach`, `selectedOutputs` (list), `verifiedImpact` (optional), `roleAndCredits`, `coverImage`, `gallery` (images with alt), `status` (`draft` | `published`).
- `films/`:
  - Fields: `title`, `runtime`, `synopsis`, `role`, `posterImage`, `videoUrl` (external URL: Mux/Cloudflare/Vimeo/S3), `captionsUrl` (optional), `status` (`draft` | `published`).
- `capabilities/`:
  - 5 defined capabilities with verbatim Part B descriptions and detail sections.
- `team/`:
  - Fields: `name`, `role`, `bio`, `portraitImage`, `specialist` (boolean), `status` (`draft` | `published`).
- `insights/` (Hidden until launch articles exist):
  - Fields: `title`, `summary`, `topic`, `author`, `publishedDate`, `body` (MDX), `status` (`draft` | `published`).
- `pageSeo/`:
  - Per-page `title`, `description`, `ogImage`, `canonicalUrl`.

### 4.2 Editorial Login Workflow
1. **Local Development**: Accessible at `http://localhost:3000/keystatic` with direct local filesystem read/write. No login credentials needed.
2. **Production Deployment (`oworks.vercel.app/keystatic`)**:
   - **Option A (Recommended for Oworks Editors): Keystatic Cloud**: Editors log in via email magic link or Google SSO. No GitHub account required for editors. Saves commits directly to GitHub via secure integration. Free tier supports up to 3 users.
   - **Option B: GitHub OAuth App**: Editors log in using GitHub accounts with repository collaborator permissions.

### 4.3 Build-Time Integrity Guard
A custom build script (`scripts/validate-content.ts`) that runs prior to `next build`:
- Ensures **zero** `draft` items are included in production SSG routes.
- Fails the production build immediately if any item contains placeholder marks ("DEV PLACEHOLDER", "lorem", "Elena Vance", or unconfirmed hospital names).
- Enforces healthcare publishing guidelines (fails if any case study contains patient testimonials, before/after claims, or surgery footage).

---

## 5. Forms, Integrations & Security

### 5.1 Route Handlers
- `app/api/contact/route.ts`:
  - Required fields: `name`, `email`, `organisation`, `enquiryType` (mapped from query parameters), `description`.
  - Optional fields: `phone`, `location`, `role`, `timing`, `investment`, `referral`.
  - Honeypot check: `_hp_company` must be empty.
  - Rate limiting: max 5 requests per IP per 10 minutes.
  - Server validation via Zod.
  - Email dispatch via Resend SDK to `process.env.CONTACT_FORM_RECIPIENT`.
  - If env vars missing: returns HTTP 500 with descriptive error; **never fakes success**.
  - Client preserves user input upon failure with clear retry toast.
- `app/api/careers/route.ts`:
  - Fields: `name`, `email`, `areaOfInterest`, `portfolioLink`, `introduction`.
  - Dispatches to `process.env.CAREERS_FORM_RECIPIENT`.

### 5.2 Query Parameter Routing
Enquiry type in `/contact` will automatically preselect via URL query parameters:
- `?type=healthcare` &rarr; "Healthcare communication partnership"
- `?type=brand` &rarr; "Brand or launch project"
- `?type=film` &rarr; "Documentary or institutional film"
- `?type=digital` &rarr; "Website or digital system"
- `?type=experience` &rarr; "Interiors, signage or experience"

---

## 6. Information Architecture & Navigation

### 6.1 Route Table
| Route | Page / Status | Copy Source |
|---|---|---|
| `/` | Home | Part B verbatim |
| `/healthcare` | Healthcare | Part B verbatim |
| `/capabilities` | Capabilities overview & dropdown landing | Part B verbatim |
| `/capabilities/healthcare-communication-partnerships` | Detail page with 6-step month path | Part B verbatim |
| `/capabilities/brand-and-launch-systems` | Detail page | Part B verbatim |
| `/capabilities/films-and-documentaries` | Detail page with 5-step process path | Part B verbatim |
| `/capabilities/digital-and-content-systems` | Detail page | Part B verbatim |
| `/capabilities/spaces-signage-and-experience` | Detail page (OFFICEITUP hidden) | Part B verbatim |
| `/work` | Work archive with 7 pill filters | Part B verbatim |
| `/work/[slug]` | Case study template | Part B verbatim |
| `/about` | About (Founder, Team, How We Work) | Part B verbatim |
| `/industries` | Industries (Healthcare, Tech, Edu, Corp, Built) | Part B verbatim |
| `/careers` | Careers with application form | Part B verbatim |
| `/contact` | Contact with 6 enquiry types | Part B verbatim |
| `/privacy` | Privacy Notice | Text supplied by Oworks |
| `/insights`, `/insights/[slug]` | Hidden from nav, sitemap, and search | Keystatic ready |

### 6.2 Redirects (`next.config.js`)
Permanent 301 redirects to preserve SEO from existing demo URLs:
- `/services` &rarr; `/capabilities`
- `/services/:slug` &rarr; `/capabilities`
- `/partnerships` &rarr; `/capabilities/healthcare-communication-partnerships`
- `/films` &rarr; `/capabilities/films-and-documentaries`
- `/films/:slug` &rarr; `/capabilities/films-and-documentaries`
- No redirects pointing to `/insights` while hidden.

---

## 7. Build Phases & Execution Roadmap

```
Phase 1: Plan & Asset Checklist  [WE ARE HERE]
    │  Wait for User Approval
    ▼
Phase 2: Foundation (Branch redesign/next)
    │  Next.js setup, token system, fonts, header/footer, remove demo artifacts
    ▼
Phase 3: Flowing Design System
    │  Organic masks, continuous flow line, section blending, pill filters, forms
    ▼
Phase 4: Page Build (Part B Verbatim)
    │  Home, Healthcare, Capabilities (5), Work, About, Industries, Careers, Contact
    ▼
Phase 5: Keystatic CMS & Content Layer
    │  Zod schemas, drafts guard, dev-placeholder build barrier
    ▼
Phase 6: SEO, Staging Protection & Redirects
    │  Per-page metadata, XML sitemap, robots.txt, JSON-LD, 301 redirects
    ▼
Phase 7: Performance, Accessibility & Final QA
    │  Lighthouse mobile verification, keyboard audit, final report
```

### Detailed Phase Tasks

#### Phase 1: Planning & Checklist (Current Step)
- Deliver `PLAN.md` and `ASSET_CHECKLIST.md`.
- Wait for user approval before modifying or creating project code.

#### Phase 2: Foundation (`redesign/next` Branch)
1. Initialize git branch `redesign/next`.
2. Set up Next.js 14 App Router project structure with TypeScript and Tailwind CSS.
3. Download and self-host `Instrument Sans` and `Noto Sans Kannada` in `public/fonts/`.
4. Configure CSS variables in `src/styles/tokens.css` with WCAG AA compliant `--muted: #5E5A52` (contrast ratio 5.1:1 on `--paper`).
5. Build the borderless Header (desktop SlideTabs + mobile flowing panel) and organic Footer with dynamic current copyright year.
6. Delete deprecated template files:
   - `src/components/ui/glyph-portal.tsx`
   - `src/components/shared/StackSpread.tsx`
   - `src/components/ui/stagger-testimonials.tsx`
   - `src/components/ui/interactive-image-accordion.tsx`
   - `src/components/shared/InvestmentEstimator.tsx`
   - `src/lib/chatbot.ts`
   - `src/pages/Blog.tsx` and `src/pages/BlogDetail.tsx`
   - `src/assets/gallery/` (24 template images)
   - `src/assets/projects/` (4 template images)
7. Uninstall deprecated packages: `lenis`, `gsap`, `lovable-tagger`, `@google/generative-ai`, `groq-sdk`, `react-chatbotify`.
8. Compress `public/Oworks Portfolio_SV.mp4` outside repo to lightweight silent WebM/MP4 (~2–3 MB), generate poster image, and remove the 196 MB file from git tracking.

#### Phase 3: Flowing Design System
1. Build reusable section transition primitives:
   - `<TonalBlend />`: Soft vertical background color gradations.
   - `<CurvedBoundary />`: Organic SVG edge dividers.
   - `<FlowLine />`: Progressive SVG scroll path with Framer Motion and `prefers-reduced-motion` static bypass.
2. Build signature image masks:
   - `<ArchImage />`: Portrait images with `--radius-arch`.
   - `<PillImage />`: Landscape images with `--radius-soft`.
3. Build the non-boxed `<ProjectCard />` (accessible single-link card without borders or drop shadows).
4. Build accessible pill-toggle `<FilterGroup />` synced with `?filter=` and keyboard navigation.
5. Build accessible `<FormInput />` and `<FormTextarea />` with underline/pill styling, visible floating labels, and `aria-describedby` error bindings.

#### Phase 4: Page Build (Part B Verbatim Copy)
1. **Home (`/`)**:
   - Single `<h1>` fix.
   - Hero: Eyebrow, Headline, two paragraphs, two pill buttons, proof line, lightweight video loop.
   - Introduction: Typographic statement without images.
   - Healthcare Partnership: Overlapping arch-masked photography and button to `/healthcare`.
   - Selected Work: Native horizontal scroller with `scroll-snap`, progress bar, and touch/keyboard controls (3–6 approved case studies or hidden if none approved).
   - Capabilities & Films: 5 flowing rows with numerals, featured documentary block with on-demand video player.
   - Closing: Curved boundary into dark tone with CTA to Contact.
2. **Healthcare (`/healthcare`)**:
   - Hero (button to Contact with `?type=healthcare`), Introduction, 5 "What we help with" alternating blocks, verbatim review process paragraph, selected case studies, closing.
3. **Capabilities Overview (`/capabilities`) & 5 Detail Pages**:
   - Overview: 5 capabilities linking to detail pages.
   - Healthcare Communication: 6-step "How the month works" connected flow path.
   - Films and Documentaries: 5-step process flow path + video on demand.
   - Digital and Content Systems: Desktop and mobile viewport previews.
   - Spaces Signage and Experience: Real photography, OFFICEITUP hidden.
   - Brand and Launch Systems: Verbatim Part B copy.
4. **Work Archive (`/work`) & Case Study Template (`/work/[slug]`)**:
   - 7 pill filters (`All`, `Healthcare`, `Communication`, `Brand`, `Film`, `Digital`, `Experience`).
   - Staggered asymmetrical layout.
   - Case study template following Part B fields (challenge, approach, outputs, impact when verified, role & credits).
5. **About (`/about`)**:
   - "How we work" 4-statement sequence.
   - Founder profile block (Siddaram S Patil).
   - Team multidisciplinary introduction (approved profiles only).
6. **Industries (`/industries`)**:
   - Healthcare, Technology, Education, Corporate, Built Environment.
7. **Careers (`/careers`)**:
   - Application form with Resend backend. Expression of interest without implying vacancies.
8. **Contact (`/contact`)**:
   - 6 enquiry types with query parameter preselection, Resend backend, error preservation, honeypot.
9. **Privacy (`/privacy`)**:
   - Clean editorial text layout.
10. **Insights (`/insights`)**:
    - Complete template built, but hidden from navigation, sitemap, and search.

#### Phase 5: Keystatic CMS & Content Guard
1. Configure `keystatic.config.ts` with collections matching all content models.
2. Add `status: "draft" | "published"` to every schema.
3. Create `scripts/validate-content.ts` in `package.json` pre-build script.
4. Move unconfirmed hospital clients (`Shree Aaraike`, `Sadbhava`, `Adarsh`) to `status: "draft"`.

#### Phase 6: SEO, Staging Protection & Redirects
1. Implement Next.js `generateMetadata()` for dynamic page title, description, and Open Graph tags.
2. Generate dynamic `app/sitemap.ts` and `app/robots.ts` (blocking non-production environments with `noindex`).
3. Inject JSON-LD structured data (`Organization`, `BreadcrumbList`, `Article`, `VideoObject`).
4. Configure 301 redirects in `next.config.js`.

#### Phase 7: Performance, Accessibility & Final QA
1. Run mobile and desktop Lighthouse audits on the production build and verify targets (Performance ≥ 95, Accessibility = 100).
2. Keyboard-only navigation run-through (Tab, Enter, Space, Escape, Arrow keys).
3. Verify `prefers-reduced-motion` displays all content statically.
4. Test responsive layout at 360px, 768px, 1024px, and 1440px.
5. Provide final QA verification report.

---

## 8. Definition of Done Checklist
- [ ] Every page matches Part B word-for-word with zero invented copy or internal notes visible.
- [ ] Zero demo artifacts remain (`Elena Vance`, `Lovable`, `Portfolio Template`, lorem, stock headshots, fake statistics).
- [ ] No hard rectangular section edges, bordered cards, or identical tile rows.
- [ ] Measured mobile Lighthouse Performance is ≥ 95 on production build.
- [ ] No serious or critical accessibility issues; color contrast passes WCAG AA everywhere.
- [ ] Build fails if any placeholder content or draft item is published.
- [ ] Staging environments are protected with `noindex`.
- [ ] Production demo on `main` branch remains uninterrupted.

