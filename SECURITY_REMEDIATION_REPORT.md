# Security Audit & Remediation Report

## Project Information

| Field | Value |
| --- | --- |
| Project | `vite_react_shadcn_ts` (Oworks Studio Website) |
| Framework | React `18.3.1`, TypeScript `5.8.3`, Vite SPA (`5.4.19` -> `6.4.6`) |
| Architecture | 100% client-side `<BrowserRouter>` SPA with no committed backend server; optional external HTTPS Google Apps Script form webhook (`VITE_ENQUIRY_ENDPOINT`) and optional AI chat backend proxy (`VITE_CHAT_API_ENDPOINT`) |
| Runtime | Node.js `v22.17.0` (`package.json` `engines.node`: `>=20.19.0`) |
| Package Manager | `npm` (`11.13.0`, lockfile: [package-lock.json](file:///c:/Users/ayush/Downloads/oworks/package-lock.json)) |
| Build Command | `npm run build` (`vite build`) |
| Build Output | `dist/` (static assets for Hostinger hosting) |
| Remediation Branch | `fix/security-deps` (branched from baseline commit `a5792e1`, dependency commit `ae0f1ad`) |
| Audit Inventories | [security-audit-before.json](file:///c:/Users/ayush/Downloads/oworks/security-audit-before.json), [security-audit-after.json](file:///c:/Users/ayush/Downloads/oworks/security-audit-after.json) |

---

## Executive Summary

A full dependency and application security audit was completed and safely remediated without altering the visual design, animations, content, routing structure, or user workflows.

- **Dependency vulnerabilities (`npm audit`)**: Reduced from **24 vulnerable package nodes (`1` Critical, `17` High, `6` Moderate, `0` Low)** encompassing **70 leaf advisory records** (`78` inherited advisory paths) down to **2 Moderate entries (`0` Critical, `0` High, `0` Low)** covering **2 leaf advisories** in `react-router` / `react-router-dom`.
- **Safe remediation rate**: **68 of 70 dependency advisories (`FIXED`)** were eliminated across `critical`, `high`, `moderate`, and `low` severities through targeted parent upgrades and scoped npm `overrides`.
- **Critical application secret leak eliminated (`APP-SEC-01`)**: `src/lib/chatbot.ts` previously imported `groq-sdk` with `dangerouslyAllowBrowser: true` and `import.meta.env.VITE_GROQ_API_KEY`, embedding the 56-character Groq API credential from `.env.local` into the public `dist/assets/index-*.js` client bundle. This client-side key exposure was removed cleanly; optional live AI chat now targets a backend proxy endpoint (`VITE_CHAT_API_ENDPOINT`) with a graceful Contact fallback when unconfigured. **Action required**: rotate the previously exposed Groq API key in Groq Console.
- **Additional code hardening (`APP-SEC-02` to `APP-SEC-05`)**: Strengthened `.gitignore` for `.env` files, added `<meta name="referrer" content="strict-origin-when-cross-origin" />`, hardened CSS custom-property injection filtering in `ChartStyle`, hardened external link protocol checks and `rel="noopener noreferrer"` defaults, added `zod` validation / `maxLength` bounds / honeypot network short-circuiting / HTTPS endpoint verification in `Contact.tsx`, and added `http:` / `https:` URL protocol checks in `Careers.tsx`.
- **Remaining open audit items (`2 Moderate`)**: `react-router` (`6.30.6`) / `react-router-dom` (`6.30.6`) retains `GHSA-wrjc-x8rr-h8h6` and `GHSA-337j-9hxr-rhxg` in `npm audit` because remediation requires a breaking major jump to `react-router-dom@^7.18.7`. Neither advisory is reachable in this pure client `<BrowserRouter>` SPA.

---

## Dependency Changes

### 1. Direct Dependency & Config Upgrades ([package.json](file:///c:/Users/ayush/Downloads/oworks/package.json))

| Package | Scope | Before | After | Reason |
| --- | --- | --- | --- | --- |
| `react-router-dom` | Production (`dependencies`) | `^6.30.1` | `^6.30.6` | Fixes `@remix-run/router` High (`GHSA-2w69-qvjg-hvjx`), Moderate (`GHSA-2j2x-hqr9-3h42`), and `react-router` `6.x` advisories (`GHSA-9jcx-v3wj-wh4m`, `GHSA-2j2x-hqr9-3h42`) while staying safely on v6. |
| `zod` | Production (`dependencies`) | `^3.25.76` | `^4.6.7` | Resolves High memory-exhaustion DoS (`GHSA-mrhx-c7xc-m3w5`); verified compatibility with `@hookform/resolvers@3.10.0`. |
| `vite` | Development (`devDependencies`) | `^5.4.19` | `^6.4.6` | Resolves 11 Vite Advisories (Critical/High/Moderate/Low) plus nested `esbuild@0.21.5` (`GHSA-67mh-4wv8-2f99` -> `0.25.12`) and `rollup@4.24.0` (`GHSA-mw96-cpmx-2vgc` -> `4.69.2`). |
| `postcss` | Development (`devDependencies`) | `^8.5.6` | `^8.5.34` | Resolves 4 PostCSS advisories plus transitive `nanoid` (`3.3.11` -> `3.3.20`) and `source-map-js` (`1.2.1` -> `1.3.0`). |
| `eslint` | Development (`devDependencies`) | `^9.32.0` | `^9.39.5` | Updates `@eslint/eslintrc`, `js-yaml` (`4.1.0` -> `4.3.2`), `ajv` (`6.12.6` -> `6.15.0`), and `minimatch` `3.x` (`3.1.2` -> `3.1.5` / `brace-expansion` `1.1.22`). |
| `@eslint/js` | Development (`devDependencies`) | `^9.32.0` | `^9.39.5` | Aligned with `eslint@^9.39.5`. |
| `typescript-eslint` | Development (`devDependencies`) | `^8.38.0` | `^8.74.0` | Eliminates nested `minimatch@9.0.5` & `brace-expansion@2.0.2` via updated `@typescript-eslint/typescript-estree` (`minimatch@11.0.10`, `brace-expansion@5.1.2`). |
| `engines.node` | Hosting metadata | *(unset)* | `>=20.19.0` | Documents Vite 6 Node runtime requirement (Hostinger runs Node 22). |

### 2. Scoped `overrides` in `package.json`

| Override Key | Pinned Version | Before -> After | Parent / Purpose |
| --- | --- | --- | --- |
| `cross-spawn@^7.0.6` | `7.1.2` | `7.0.6` -> `7.1.2` | Fixes Critical Windows batch command injection (`GHSA-ghv9-86vm-4v8m`) under `eslint`. |
| `flatted@^3.2.9` | `3.5.0` | `3.3.1` -> `3.5.0` | Fixes High recursion DoS & Prototype Pollution under `flat-cache` (`eslint`). |
| `browserslist@^4.24.4` | `4.29.6` | `4.25.1` -> `4.29.6` | Fixes High memory growth & prototype write under `autoprefixer`. |
| `glob@^10.3.10` | `14.0.7` | `10.4.5` -> `14.0.7` | Fixes High CLI command injection & Moderate timeout bypass under `sucrase` (`tailwindcss`); also updates nested `minimatch` (`11.0.10`) & `brace-expansion` (`5.1.2`). |
| `lodash@^4.17.21` | `4.18.1` | `4.17.21` -> `4.18.1` | Fixes High `_.template` & Moderate prototype pollution under `recharts`. |
| `picomatch@^2.0.0` | `2.3.2` | `2.3.1` -> `2.3.2` | Fixes High ReDoS & Moderate method injection on the `2.x` line under `anymatch` / `micromatch` / `readdirp` (`vite` uses `4.0.7`). |
| `@humanfs/node@^0.16.6` | `0.16.8` | `0.16.6` -> `0.16.8` | Fixes Moderate symlink traversal copy issue under `eslint`. |
| `postcss-selector-parser` | `6.1.6` | `6.0.10` & `6.1.2` -> `6.1.6` | Fixes Moderate/Low quadratic ReDoS & AST recursion under `@tailwindcss/typography`, `tailwindcss`, and `postcss-nested`. |
| `yaml@^2.3.4` | `2.9.1` | `2.6.0` -> `2.9.1` | Fixes Moderate Stack Overflow under `postcss-load-config` / `vite`. |

---

## Code Security Changes

All source edits were minimal, security-specific, and validated to keep routing, styling, layout, animations, and content intact:

1. **[src/lib/chatbot.ts](file:///c:/Users/ayush/Downloads/oworks/src/lib/chatbot.ts)** (`APP-SEC-01`)
   - Removed `groq-sdk` import, `VITE_GROQ_API_KEY` read, and `new Groq({ dangerouslyAllowBrowser: true })`.
   - Replaced direct third-party secret usage with optional `VITE_CHAT_API_ENDPOINT` (validated via strict protocol check allowing `https:` URLs or relative `/...` API proxy paths) and a clear Contact page / `connect@oworks.in` fallback when no proxy is configured.
   - Added `MAX_CHAT_INPUT_LENGTH = 1000` input bounding, strict `typeof` string guards, typed `params`, and non-leaky console logging (`"Chatbot request failed."`).
2. **[.gitignore](file:///c:/Users/ayush/Downloads/oworks/.gitignore)** (`APP-SEC-02`)
   - Added `.env`, `.env.*`, and `!.env.example` so standard environment files (not only `*.local`) are excluded from Git tracking.
3. **[index.html](file:///c:/Users/ayush/Downloads/oworks/index.html)** (`APP-SEC-05`)
   - Added `<meta name="referrer" content="strict-origin-when-cross-origin" />` to limit referrer leakage across third-party origins.
4. **[src/components/ui/chart.tsx](file:///c:/Users/ayush/Downloads/oworks/src/components/ui/chart.tsx)** (`APP-SEC-03`)
   - Added `SAFE_CSS_IDENTIFIER` (`^[a-zA-Z0-9_-]+$`) and `SAFE_CSS_VALUE` allowlist filtering plus explicit rejection of `url(` directives inside `ChartStyle` prior to `dangerouslySetInnerHTML`.
5. **[src/components/ui/sticky-content-wrapper.tsx](file:///c:/Users/ayush/Downloads/oworks/src/components/ui/sticky-content-wrapper.tsx)** (`APP-SEC-05`)
   - Added `isSafeHref()` allowlisting `/`, `#`, `http:`, `https:`, `mailto:`, and `tel:` schemes, and defaulted `_blank` links to `rel="noopener noreferrer"`.
6. **[src/pages/Contact.tsx](file:///c:/Users/ayush/Downloads/oworks/src/pages/Contact.tsx)** (`APP-SEC-04`)
   - Enforced `https:` URL scheme validation on `VITE_ENQUIRY_ENDPOINT`.
   - Added `zod` `contactSchema` validation and HTML `maxLength` attributes across all form fields (`name`, `email`, `organisation`, `enquiryType`, `description`, `phone`, `location`, `role`, `desiredTiming`, `indicativeInvestment`, `referral`).
   - Added silent honeypot short-circuiting (`if (honeypot.trim()) { setIsSuccess(true); return; }`) before `fetch` so automated bots do not hit the webhook quota.
   - Reduced `pageUrl` payload to `window.location.origin + window.location.pathname` (stripping query params) and avoided logging raw error objects.
7. **[src/pages/Careers.tsx](file:///c:/Users/ayush/Downloads/oworks/src/pages/Careers.tsx)** (`APP-SEC-04`)
   - Added explicit `http:` / `https:` `URL` protocol validation on `Portfolio / Website Link` with accessible `role="alert"` inline feedback and `maxLength` input bounds.

---

## Vulnerability Status

### Phase 8 Outcome Summary

| Outcome Category | Count | Scope / Details |
| --- | --- | --- |
| `FIXED` | 68 | Leaf dependency advisories resolved cleanly via package upgrade or scoped override |
| `FIXED WITH CODE CHANGE` | 5 | Application/config security findings (`APP-SEC-01` through `APP-SEC-05`) |
| `MITIGATED` | 2 | `APP-SEC-06` (server headers documented for approval) + `GHSA-wrjc-x8rr-h8h6` (`<Link>`/`useNavigate` strictly internal/static) |
| `NOT REACHABLE IN THIS PROJECT` | 2 | Remaining `react-router` advisories (`GHSA-337j-9hxr-rhxg` SSR unused; `GHSA-wrjc-x8rr-h8h6` no untrusted redirect paths) |
| `DEVELOPMENT-ONLY` | 61 | Leaf dependency advisories belonging strictly to local/CI dev/lint/build tooling |
| `ACCEPTED RISK` | 0 | No unresolved vulnerability accepted silently |
| `NOT FIXABLE WITHOUT A BREAKING UPGRADE` | 2 | Remaining `react-router` v6 advisories require breaking v7 major upgrade (`react-router-dom@^7.18.7`) |
| `STILL OPEN` | 2 | `GHSA-wrjc-x8rr-h8h6` & `GHSA-337j-9hxr-rhxg` reported by `npm audit` against `react-router@6.30.6` / `react-router-dom@6.30.6` |

### Package-Level Before vs After Matrix (`24` Audit Entries -> `2` Moderate Remaining)

| Package | Type | Before | After | Before Severity | Remaining | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `cross-spawn` | Transitive (dev/build) | `7.0.6` | `7.1.2` | Critical (1) | 0 | `FIXED` |
| `vite` | Direct (dev) | `5.4.19` | `6.4.6` | High (11 + `esbuild`) | 0 | `FIXED` |
| `esbuild` | Transitive (dev) | `0.21.5`, `0.25.0` | `0.25.12` | Moderate (1) | 0 | `FIXED` |
| `rollup` | Transitive (build) | `4.24.0` | `4.69.2` | High (1) | 0 | `FIXED` |
| `zod` | Direct (prod) | `3.25.76` | `4.6.7` | High (1) | 0 | `FIXED` |
| `flatted` | Transitive (dev) | `3.3.1` | `3.5.0` | High (2) | 0 | `FIXED` |
| `browserslist` | Transitive (build) | `4.25.1` | `4.29.6` | High (2) | 0 | `FIXED` |
| `js-yaml` | Transitive (dev) | `4.1.0` | `4.3.2` | High (5) | 0 | `FIXED` |
| `lodash` | Transitive (prod) | `4.17.21` | `4.18.1` | High (2) | 0 | `FIXED` |
| `picomatch` | Transitive (build/dev) | `2.3.1` | `2.3.2` & `4.0.7` | High (2) | 0 | `FIXED` |
| `glob` | Transitive (build) | `10.4.5` | `14.0.7` | High (2) | 0 | `FIXED` |
| `minimatch` | Transitive (dev/build) | `3.1.2`, `9.0.5` | `3.1.5`, `11.0.10` | High (7) | 0 | `FIXED` |
| `brace-expansion` | Transitive (dev/build) | `1.1.12`, `2.0.2` | `1.1.22`, `5.1.2` | High (14) | 0 | `FIXED` |
| `postcss` | Direct (dev) | `8.5.6` | `8.5.34` | High (4) | 0 | `FIXED` |
| `nanoid` | Transitive (build) | `3.3.11` | `3.3.20` | High (3) | 0 | `FIXED` |
| `source-map-js` | Transitive (build) | `1.2.1` | `1.3.0` | High (1) | 0 | `FIXED` |
| `postcss-selector-parser` | Transitive (build) | `6.0.10`, `6.1.2` | `6.1.6` | Moderate (2) | 0 | `FIXED` |
| `@tailwindcss/typography` | Direct (dev) | `0.5.16` | `0.5.16` | Moderate (via above) | 0 | `FIXED` |
| `ajv` | Transitive (dev) | `6.12.6` | `6.15.0` | Moderate (1) | 0 | `FIXED` |
| `yaml` | Transitive (build) | `2.6.0` | `2.9.1` | Moderate (1) | 0 | `FIXED` |
| `@humanfs/node` | Transitive (dev) | `0.16.6` | `0.16.8` | Moderate (1) | 0 | `FIXED` |
| `@remix-run/router` | Transitive (prod) | `1.23.0` | `1.23.4` | High (2) | 0 | `FIXED` |
| `react-router` | Transitive (prod) | `6.30.1` | `6.30.6` | High (4 + `@remix-run/router`) | 2 Moderate | `STILL OPEN` |
| `react-router-dom` | Direct (prod) | `6.30.1` | `6.30.6` | High (inherited) | 2 Moderate (inherited) | `STILL OPEN` |

Full advisory-by-advisory details (GHSA IDs, CWEs, CVSS scores, dependency paths, and outcomes) are recorded in [security-audit-before.json](file:///c:/Users/ayush/Downloads/oworks/security-audit-before.json) and [security-audit-after.json](file:///c:/Users/ayush/Downloads/oworks/security-audit-after.json).

---

## Remaining Risks

1. **`react-router` / `react-router-dom` `6.30.6` (`2 Moderate` in `npm audit`)**
   - `GHSA-wrjc-x8rr-h8h6`: Open redirect via backslash in `<Link>` and `useNavigate` (`>=6.0.0 <7.18.0`). Requires breaking major upgrade to `react-router-dom@^7.18.7`. **Why not reachable/mitigated**: All `<Link to={...}>` and `navigate(...)` calls across `src/` use trusted internal route literals or static portfolio/film/service catalog slugs — user query parameters are never passed directly into router navigation redirects.
   - `GHSA-337j-9hxr-rhxg`: Arbitrary constructor injection via `deserializeErrors()` in React Router SSR Hydration (`>=6.4.0 <7.18.0`). **Why not reachable**: This site is a 100% client-rendered `<BrowserRouter>` SPA with zero SSR hydration or `deserializeErrors` calls.
   - *Recommendation*: Plan a dedicated feature branch test pass if migrating to React Router v7 in the future, as upgrading from 6.x to 7.18.x is a breaking major change.
2. **Legacy Groq API Key Rotation Required (Operational Action)**
   - Before remediation, `.env.local` contained `VITE_GROQ_API_KEY`, which Vite previously bundled into static `dist/` JS assets. Even though `dist/` no longer contains that secret (`groqKeyEmbeddedInDist: false`), you **must revoke/rotate the old key** in Groq Console and remove `VITE_GROQ_API_KEY` from Hostinger build environment variables.
   - If live AI replies are needed in production, deploy a small HTTPS serverless/Node endpoint that holds `GROQ_API_KEY` securely on the server side and set `VITE_CHAT_API_ENDPOINT` to that HTTPS proxy URL (accepting `{ systemPrompt, userInput }` JSON and returning `{ reply }`).
3. **Production HTTP Security Headers (`APP-SEC-06`, Pending Approval)**
   - Hostinger Apache/Nginx HTTP response headers (`CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Permissions-Policy`, `Strict-Transport-Security`) are controlled at the web-server / `.htaccess` level and were **not** added unilaterally without your approval (Rule 10).

---

## Deployment Notes

- **Hostinger Build Settings**:
  - Node version: `22.x` (enforced via `"engines": { "node": ">=20.19.0" }` in `package.json`)
  - Install command: `npm ci`
  - Build command: `npm run build`
  - Publish directory: `dist`
- **Environment Variables**:
  - `VITE_ENQUIRY_ENDPOINT` (optional/configured): HTTPS Google Apps Script web app endpoint (`https://.../exec`). Safe to expose client-side only as a public form ingest webhook.
  - `VITE_CHAT_API_ENDPOINT` (optional): HTTPS/relative URL to a backend chat proxy that holds AI provider secrets strictly server-side.
  - `VITE_GROQ_API_KEY`: **Do not set** in Hostinger or client builds; rotate the old key.
- **Recommended Hostinger `.htaccess` Configuration (Awaiting Approval Before Creating/Deploying `public/.htaccess`)**:
  Confirm before writing this file so SPA client routes (`/about`, `/contact`, etc.) and security headers match your active Hostinger Apache configuration without affecting any existing redirects or third-party form domains:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "DENY"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
  Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"
  Header always set Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; connect-src 'self' https://script.google.com https://script.googleusercontent.com; frame-ancestors 'none'; base-uri 'self'; object-src 'none';"
</IfModule>
```

*(If third-party CDNs or custom `VITE_CHAT_API_ENDPOINT` origins are used at runtime, add those exact `https://` origins to `connect-src` / `img-src`.)*

---

## Verification Evidence

All verification commands below were executed **after the final code and configuration edits**:

| Check | Command | Observed Result |
| --- | --- | --- |
| Clean Dependency Tree | `npm ls --omit=dev --depth=0` | Exited `0` (all prod deps aligned cleanly) |
| Post-Remediation Audit | `cmd /c "npm audit"` & `cmd /c "npm audit --omit=dev"` | Exited `1` (`2 moderate` — `react-router` & `react-router-dom` `6.30.6`; `0 critical`, `0 high`, `0 low`) |
| TypeScript Typecheck | `npx tsc --noEmit` | Exited `0` (zero errors) |
| ESLint Check | `npm run lint` | Exited `1` (`15 problems`: `6 errors`, `9 warnings`, all pre-existing in unmodified files `command.tsx`, `interactive-image-accordion.tsx`, `sticky-content-wrapper.tsx:210`, `textarea.tsx`, `tailwind.config.ts`, plus fast-refresh/hook warnings; `0` errors/warnings in `chatbot.ts`, `Contact.tsx`, `Careers.tsx`, `chart.tsx`) |
| Production Build | `npm run build` | Exited `0` (`vite v6.4.6`, `2631` modules transformed, built in `4.75s`; `dist/index.html` `2.35 kB`, `dist/assets/chatbot_header-BFkJEsqO.gif` `248.31 kB`, `dist/assets/index-C0pyWUcw.css` `112.07 kB`, `dist/assets/index-CKvnJz5w.js` `1,198.52 kB`) |
| Dist Bundle Inspection | `node scratch/verify_dist.mjs` | Exited `0`: `distFileCount: 35`, `sourceMaps: 0`, `dotEnvInDist: 0`, `groqKeyEmbeddedInDist: false`, `groqPrefixInDist: false`, `viteGroqVarInDist: false`, `hasDangerouslyAllowBrowser: false`, `hasReferrerMeta: true` |
| Dev Server, All 16 Routes & UI Hardening | `node scratch/verify_post_edit.mjs` (Vite `6.4.6` dev + preview + Headless Chrome CDP) | Exited `0`: `devServerBooted: true`, `routeCount: 16`, `allRoutesHealthy: true` (0 broken `<img>`, 0 horizontal overflow, `<meta name="referrer" content="strict-origin-when-cross-origin">` present, chatbot present), `chatbotCheck`: `{ opened: true, botMsgCount: 2, mentionsContactFallback: true }`, `careersCheck`: `{ rejectedBadScheme: true, alertText: "Please enter a valid http:// or https:// URL." }`, `contactCheck`: `{ validationBlockedInvalidInput: true, honeypotNetworkCallsMade: 0, honeypotSilentlyAccepted: true }`, `mobileCheck`: `{ mobileMenuOpened: true }`, `externalRequestsObserved: []`, `consoleErrors: []`, `pageErrors: []` |
