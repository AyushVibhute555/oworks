# Security Changelog

Chronological log of dependency remediation and minimal application hardening carried out on `fix/security-deps` and applied onto `main` (from baseline commit `a5792e1`).

## Summary Metrics

- **Dependency Vulnerabilities (`npm audit`)**: Reduced from **24 vulnerable package entries** (`1` Critical, `17` High, `6` Moderate, `0` Low — **70** leaf advisories) to **2 Moderate entries** (`0` Critical, `0` High, `0` Low — **2** `react-router` / `react-router-dom` advisories requiring a breaking v7 migration).
- **Application Security Hardening**: **6** code/config/hosting findings (`APP-SEC-01`..`06`) resolved with minimal targeted changes.

## Changes Applied

### 1. Baseline & Rollback Preservation (Commit `a5792e1` -> Branch `fix/security-deps`)
- Created branch `fix/security-deps` from `a5792e1` before modifying dependencies or code.
- Archived rollback copies of baseline `package.json` and `package-lock.json`.

### 2. Batch 1 — Critical & Direct Patch / Override Remediation (Commit `8fda449` / `ae0f1ad`)
- Upgraded `react-router-dom` (`^6.30.1` -> `^6.30.6`), resolving `react-router` (`6.30.6`), `@remix-run/router` (`1.23.0` -> `1.23.4`), `GHSA-2w69-qvjg-hvjx` (High), `GHSA-9jcx-v3wj-wh4m`, and `GHSA-2j2x-hqr9-3h42`.
- Upgraded `postcss` (`^8.5.6` -> `^8.5.34`), resolving transitive `nanoid` (`3.3.11` -> `3.3.20`) and `source-map-js` (`1.2.1` -> `1.3.0`).
- Upgraded `eslint` & `@eslint/js` (`^9.32.0` -> `^9.39.5`), resolving `js-yaml` (`4.1.0` -> `4.3.2`), `ajv` (`6.12.6` -> `6.15.0`), and `minimatch` `3.x` (`3.1.2` -> `3.1.5`) / `brace-expansion` `1.x` (`1.1.12` -> `1.1.22`).
- Upgraded `typescript-eslint` (`^8.38.0` -> `^8.74.0`) to update ESTree globbing dependencies cleanly.
- Added scoped npm `overrides` in [package.json](file:///c:/Users/ayush/Downloads/oworks/package.json):
  - `cross-spawn@^7.0.6`: `7.1.2` (Critical command injection fix)
  - `flatted@^3.2.9`: `3.5.0`
  - `browserslist@^4.24.4`: `4.29.6`
  - `lodash@^4.17.21`: `4.18.1`
  - `picomatch@^2.0.0`: `2.3.2`
  - `@humanfs/node@^0.16.6`: `0.16.8`
  - `postcss-selector-parser`: `6.1.6` (unifies `6.0.10` and `6.1.2`)
  - `yaml@^2.3.4`: `2.9.1`

### 3. Batch 2 — Compatible Major Upgrades (`vite` 6, `zod` 4, `glob` 14) (Commit `8fda449` / `ae0f1ad`)
- Upgraded `vite` (`^5.4.19` -> `^6.4.6`) alongside `engines.node` (`>=20.19.0`), resolving all Vite advisories plus `rollup` (`4.24.0` -> `4.69.2`) and `esbuild` (`0.21.5` -> `0.25.12`) with zero breaking config changes in [vite.config.ts](file:///c:/Users/ayush/Downloads/oworks/vite.config.ts).
- Upgraded `zod` (`^3.25.76` -> `^4.6.7`), fixing `GHSA-mrhx-c7xc-m3w5` and maintaining compatibility with `@hookform/resolvers@3.10.0`.
- Added scoped override `glob@^10.3.10`: `14.0.7`, moving nested `minimatch@9.0.5` -> `11.0.10` and `brace-expansion@2.0.2` -> `5.1.2`.
- Regenerated clean lockfile (`package-lock.json`) and verified zero regressions on `npm ci`, `npm run build`, and all routes.

### 4. Phase 6 — Minimal Application & Secret Hardening
- **[src/lib/chatbot.ts](file:///c:/Users/ayush/Downloads/oworks/src/lib/chatbot.ts)**: Eliminated client-side `VITE_GROQ_API_KEY` / `groq-sdk` (`dangerouslyAllowBrowser: true`) usage so `.env.local` secrets are never embedded into `dist/` JS chunks; introduced safe protocol-checked optional `VITE_CHAT_API_ENDPOINT` support, `MAX_CHAT_INPUT_LENGTH = 1000`, strict typing, redacted error logs, and Contact fallback text.
- **[.gitignore](file:///c:/Users/ayush/Downloads/oworks/.gitignore)**: Excluded `.env` and `.env.*` (with `!.env.example`) in addition to `*.local`.
- **[index.html](file:///c:/Users/ayush/Downloads/oworks/index.html)**: Added `<meta name="referrer" content="strict-origin-when-cross-origin" />`.
- **[src/components/ui/chart.tsx](file:///c:/Users/ayush/Downloads/oworks/src/components/ui/chart.tsx)**: Added CSS identifier/value allowlist validation and blocked `url(` in `ChartStyle`.
- **[src/components/ui/sticky-content-wrapper.tsx](file:///c:/Users/ayush/Downloads/oworks/src/components/ui/sticky-content-wrapper.tsx)**: Added URL protocol allowlisting (`/`, `#`, `http:`, `https:`, `mailto:`, `tel:`) and defaulted `rel` to `"noopener noreferrer"` on `target="_blank"`.
- **[src/pages/Contact.tsx](file:///c:/Users/ayush/Downloads/oworks/src/pages/Contact.tsx)**: Added `https:` scheme enforcement for `VITE_ENQUIRY_ENDPOINT`, `zod` schema validation & `maxLength` bounds, silent honeypot short-circuiting prior to `fetch`, sanitized `pageUrl` (`origin + pathname`), and non-leaky error logs.
- **[src/pages/Careers.tsx](file:///c:/Users/ayush/Downloads/oworks/src/pages/Careers.tsx)**: Added `maxLength` field limits and strict `http:`/`https:` scheme validation for portfolio URLs with accessible `role="alert"` error messages.
- **[public/.htaccess](file:///c:/Users/ayush/Downloads/oworks/public/.htaccess)**: Added Apache `mod_rewrite` SPA fallback and `mod_headers` HTTP security headers (`Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`).

### 5. Deliverables & Audit Documentation
- Added [security-audit-before.json](file:///c:/Users/ayush/Downloads/oworks/security-audit-before.json)
- Added [security-audit-after.json](file:///c:/Users/ayush/Downloads/oworks/security-audit-after.json)
- Added [SECURITY_REMEDIATION_REPORT.md](file:///c:/Users/ayush/Downloads/oworks/SECURITY_REMEDIATION_REPORT.md)
- Added [SECURITY_CHANGELOG.md](file:///c:/Users/ayush/Downloads/oworks/SECURITY_CHANGELOG.md)
