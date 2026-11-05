# Asset & Information Checklist for Oworks

**Project:** Oworks Marketing Tech Pvt Ltd  
**Document Purpose:** Consolidated checklist of all assets, factual claims, and configurations required from Oworks before public launch.  
**Rule:** Missing information will remain hidden in production rather than faked or filled with assumptions.

---

## 1. Brand Identity & Visual Assets

| Item | Description Needed | Status | Current Fallback in Code |
|---|---|---|---|
| **Logo Files** | Official vector logo (`.svg`) in light and dark variants, plus high-res favicon. | Missing | Clean typography wordmark: "OWORKS" in Instrument Sans. |
| **Brand Accent Color** | Confirmed primary accent hex code for flow lines, active states, and buttons. | Unconfirmed | Temporary token: `--accent: #C8553D`. |
| **Brand Guidelines** | Any official typography rules or color guidelines if they exist. | Missing | Instrument Sans + Noto Sans Kannada default. |

---

## 2. Case Studies & Client Permissions (3 to 6 Launch Projects)

*Healthcare publishing rules: Client names, logos, scope, and media require verified Oworks client approval before publication. Never publish patient testimonials, identifiable patient info, surgery footage, or unsupported treatment claims.*

| Item | Required Details | Status | Action |
|---|---|---|---|
| **Case Study 1** | Client name, project title, summary, year, challenge, approach, selected outputs, verified impact (if measured), Oworks' role & credits, approved photography. | Unconfirmed | Moved to draft status (`status: "draft"`). Hidden in production. |
| **Case Study 2** | Full project pack as above. | Unconfirmed | Hidden until approved. |
| **Case Study 3** | Full project pack as above. | Unconfirmed | Hidden until approved. |
| **Case Studies 4–6** | Full project packs as above (optional, up to 6). | Unconfirmed | Hidden until approved. |
| **Client Permissions** | Written client authorization to publish logos, names, and facility imagery. | Pending confirmation | No client logos displayed until approved. |

---

## 3. Video, Hero Media & Film Masters

| Item | Description Needed | Status | Current Fallback in Code |
|---|---|---|---|
| **Hero Media** | Confirmation to use the ambient footage (`/Oworks Portfolio_SV.mp4`) as the hero video. | Pending approval | 196 MB file compressed outside repo to ~2-3 MB silent loop (MP4 + WebM) with extracted poster. |
| **Film Masters / Embeds** | External hosted URLs (Mux, Vimeo Pro, Cloudflare Stream, or CDN) for documentary films. | Missing | Film block hidden on homepage and capabilities until approved video URLs exist. |
| **Film Metadata** | Title, runtime, synopsis, Oworks' role, poster image, and transcript/captions for each film. | Missing | Hidden until supplied. |

---

## 4. Leadership & Multidisciplinary Team

| Item | Description Needed | Status | Current Fallback in Code |
|---|---|---|---|
| **Founder Profile** | Siddaram S Patil confirmed portrait, current bio, and title. | Missing portrait | Biographical copy from Part B rendered without portrait until photo supplied. |
| **Team Profiles** | Names, multidisciplinary roles, and portraits for core team members. | Missing | General team introduction paragraph from Part B rendered without unapproved individual profiles. |
| **Specialist Collaborators** | Any specialist partners to be credited or acknowledged. | Missing | Omitted until supplied. |

---

## 5. Commercial, Contact & Operational Details

| Item | Description Needed | Status | Current Fallback in Code |
|---|---|---|---|
| **Enquiries Destination Email** | The verified inbox where `/contact` form submissions should be delivered (`CONTACT_FORM_RECIPIENT`). | Pending confirmation | Configured via environment variable; returns retry notice if missing. |
| **Applications Destination Email** | The verified inbox where `/careers` applications should be delivered (`CAREERS_FORM_RECIPIENT`). | Pending confirmation | Configured via environment variable; returns retry notice if missing. |
| **Resend API Key** | Transactional email API key for form dispatch (`RESEND_API_KEY`). | Pending provision | Forms validate input and require key for production dispatch. |
| **Verified Office Address** | Confirmed physical office address in Bengaluru. | Needs confirmation | `985, 13th Cross, 21st Main Rd, above Heart Care Clinic, Siddanna Layout, Banashankari 2nd Stage, Bengaluru 560070` |
| **Verified Phone Number** | Confirmed telephone contact number. | Needs confirmation | `+91 789 203 9090` |
| **Verified Email Address** | Confirmed public contact email address. | Needs confirmation | `connect@oworks.in` |
| **Approved Social Profiles** | Exact URLs for LinkedIn, Instagram, and other approved company social accounts. | Needs confirmation | Hidden from footer until verified URLs are supplied. |

---

## 6. Claims, Verifications & Special Wording

| Item | Description Needed | Status | Action |
|---|---|---|---|
| **OFFICEITUP Relationship** | Exact confirmed wording describing Oworks' relationship with OFFICEITUP for spatial/experience work. | Unconfirmed | **Completely hidden** across all pages until exact wording is supplied. |
| **Founding Year** | Formal founding year for company profile. | Unconfirmed | Removed claims like "Since 2019" until confirmed. |
| **Experience Claims** | Any historical timeframes (e.g. "Over five years"). | Unconfirmed | Removed unapproved claims until verified. |
| **Hospital Count** | Any claims regarding number of hospitals served (e.g. "11 hospitals"). | Unconfirmed | Removed until verified. |

---

## 7. Legal Copy

| Item | Description Needed | Status | Current Fallback in Code |
|---|---|---|---|
| **Privacy Notice Copy** | Full legal text for `/privacy` compliant with applicable Indian data protection laws (DPDP Act). | Missing | Placeholder stub hidden or displaying basic contact data handling commitment. |
| **Terms of Service** | Any required legal terms. | Missing | Not required by Part B; hidden from navigation. |

---

*This checklist will be maintained throughout the build. As Oworks provides approved assets, they will be incorporated and checked off.*

