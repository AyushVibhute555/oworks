import type { Service } from "@/data/services";
import type { CaseStudy } from "@/data/work";

export const SITE_URL = "https://oworks.in";
export const SITE_NAME = "Oworks";
export const LEGAL_NAME = "Oworks Marketing Tech Pvt Ltd";
export const DEFAULT_LOCALE = "en_IN";
export const THEME_COLOR = "#231F20";

export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: "Oworks — Healthcare communication, brand, films, digital and spaces in Bengaluru, Karnataka",
};

export const ORGANIZATION_FACTS = {
  name: LEGAL_NAME,
  alternateName: SITE_NAME,
  url: `${SITE_URL}/`,
  logoUrl: `${SITE_URL}/Oworks_Black.png`,
  email: "connect@oworks.in",
  telephone: "+91-789-203-9090",
  streetAddress: "985, 13th Cross, 21st Main Rd, Banashankari 2nd Stage",
  addressLocality: "Bengaluru",
  addressRegion: "Karnataka",
  postalCode: "560070",
  addressCountry: "IN",
  areaServed: ["Bengaluru", "Karnataka", "India"],
  founder: "Siddaram S Patil",
  description:
    "Oworks Marketing Tech Pvt Ltd is a Bengaluru-based healthcare-first communication, branding, films, digital systems, signage and physical experience studio.",
};

export const INDEXABLE_ROBOTS = "index,follow,max-image-preview:large";
export const NOINDEX_ROBOTS = "noindex,follow";

export interface RouteSeoMeta {
  title: string;
  description: string;
  path: string;
  canonicalPath?: string;
  robots?: string;
  ogType?: "website" | "article";
  imageUrl?: string;
  imageAlt?: string;
}

export function normalizeCanonicalUrl(path: string): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean.replace(/\/+$/, "")}`;
}

export function fitDescription(text: string, cta = "Explore our work."): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length >= 140 && clean.length <= 160) return clean;
  if (clean.length > 160) {
    const sliced = clean.slice(0, 157).replace(/\s+\S*$/, "");
    return `${sliced}...`;
  }
  const combined = `${clean} ${cta}`.replace(/\s+/g, " ").trim();
  if (combined.length >= 140 && combined.length <= 160) return combined;
  if (combined.length > 160) {
    const room = 160 - cta.length - 4;
    const sliced = clean.slice(0, Math.max(80, room)).replace(/\s+\S*$/, "");
    return `${sliced}... ${cta}`;
  }
  return combined;
}

export const STATIC_PAGE_SEO: Record<string, RouteSeoMeta> = {
  "/": {
    title: "Oworks - Healthcare Communication Studio in Bengaluru",
    description:
      "Oworks works with hospitals and organisations in Bengaluru across monthly content, brand systems, films, websites and spaces. Start a project with our team.",
    path: "/",
    robots: INDEXABLE_ROBOTS,
  },
  "/about": {
    title: "About Oworks Marketing Tech Bengaluru | Oworks",
    description:
      "Meet Oworks Marketing Tech Pvt Ltd in Bengaluru, led by Siddaram S Patil across healthcare communication, brand, films, digital and spaces. Speak with us.",
    path: "/about",
    robots: INDEXABLE_ROBOTS,
  },
  "/services": {
    title: "Capabilities & Services | Oworks",
    description:
      "Explore five connected capabilities at Oworks: healthcare communication, brand systems, documentary films, digital platforms and signage. Discuss your scope.",
    path: "/services",
    robots: INDEXABLE_ROBOTS,
  },
  "/work": {
    title: "Selected Healthcare Work & Case Studies | Oworks",
    description:
      "View selected hospital branding, monthly communication, clinical film and wayfinding case studies across Karnataka by Oworks Bengaluru. Explore our projects.",
    path: "/work",
    robots: INDEXABLE_ROBOTS,
  },
  "/partnerships": {
    title: "Healthcare Communication Practice | Oworks",
    description:
      "Discover how Oworks helps hospitals manage monthly content, doctor-led education, regional campaigns, websites and signage with clinical review. Contact us.",
    path: "/partnerships",
    robots: INDEXABLE_ROBOTS,
  },
  "/healthcare": {
    title: "Healthcare Communication Practice | Oworks",
    description:
      "Discover how Oworks helps hospitals manage monthly content, doctor-led education, regional campaigns, websites and signage with clinical review. Contact us.",
    path: "/healthcare",
    canonicalPath: "/partnerships",
    robots: NOINDEX_ROBOTS,
  },
  "/films": {
    title: "Institutional Films & Documentaries | Oworks",
    description:
      "Oworks produces research-led institutional, founder, healthcare and industrial documentary films from discovery to final delivery. Commission a film today.",
    path: "/films",
    robots: INDEXABLE_ROBOTS,
  },
  "/industries": {
    title: "Industries & Sectors We Serve | Oworks",
    description:
      "Deep practice in healthcare alongside selected work in technology, education, corporate industry and the built environment in India. Discuss your priorities.",
    path: "/industries",
    robots: INDEXABLE_ROBOTS,
  },
  "/insights": {
    title: "Perspectives & Insights | Oworks",
    description:
      "Sample editorial perspectives on healthcare communication, hospital branding, documentary storytelling, digital systems and hospital wayfinding by Oworks.",
    path: "/insights",
    robots: NOINDEX_ROBOTS,
  },
  "/careers": {
    title: "Careers in Bengaluru | Oworks",
    description:
      "Explore careers at Oworks in Bengaluru across design, motion, film production, healthcare communication and technology. Share your portfolio with our team.",
    path: "/careers",
    robots: INDEXABLE_ROBOTS,
  },
  "/privacy": {
    title: "Privacy Notice | Oworks",
    description:
      "Privacy notice page for Oworks Marketing Tech Pvt Ltd in Bengaluru, Karnataka. Full policy details are being finalised and published shortly.",
    path: "/privacy",
    robots: NOINDEX_ROBOTS,
  },
  "/terms": {
    title: "Terms of Service | Oworks",
    description:
      "Terms of service page for Oworks Marketing Tech Pvt Ltd in Bengaluru, Karnataka. Full legal terms are being finalised and published shortly.",
    path: "/terms",
    robots: NOINDEX_ROBOTS,
  },
  "/contact": {
    title: "Contact Oworks Bengaluru | Oworks",
    description:
      "Contact Oworks Marketing Tech in Banashankari, Bengaluru for hospital communication, brand systems, films, websites or signage. Send your project enquiry.",
    path: "/contact",
    robots: INDEXABLE_ROBOTS,
  },
  "/404": {
    title: "Page Not Found (404) | Oworks",
    description:
      "The requested page could not be found on Oworks. Return to the homepage to explore our healthcare communication, branding, films and digital services.",
    path: "/404",
    robots: NOINDEX_ROBOTS,
  },
};

export const SERVICE_SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  "healthcare-communication-partnerships": {
    title: "Healthcare Communication Partnerships | Oworks",
    description:
      "Managed monthly hospital communication in Bengaluru & Karnataka: clinical calendars, doctor education, reels, regional adaptation and reporting. Contact us.",
  },
  "brand-and-launch-systems": {
    title: "Brand and Launch Systems | Oworks",
    description:
      "Brand research, positioning, naming, visual identity and launch systems connecting digital platforms, doctor profiles and hospital touchpoints. Plan a launch.",
  },
  "films-and-documentaries": {
    title: "Films and Documentaries | Oworks",
    description:
      "Research-led institutional, founder, healthcare and industrial documentaries crafted from discovery and scripting to post-production. Commission a film.",
  },
  "digital-and-content-systems": {
    title: "Digital and Content Systems | Oworks",
    description:
      "Performance-focused websites, healthcare service architecture, doctor profiles and search foundations that make expertise clear. Discuss your digital project.",
  },
  "spaces-signage-and-experience": {
    title: "Spaces, Signage & Experience | Oworks",
    description:
      "Hospital wayfinding, environmental graphics, reception information and commercial interior brand planning uniting screen and physical space. Get in touch.",
  },
};

export function getServiceSeo(service: Service): RouteSeoMeta {
  const override = SERVICE_SEO_OVERRIDES[service.slug];
  return {
    title: override?.title ?? `${service.name} | Oworks`.slice(0, 60),
    description: override?.description ?? fitDescription(service.intro, "Discuss your project."),
    path: `/services/${service.slug}`,
    robots: INDEXABLE_ROBOTS,
  };
}

export function getWorkSeo(study: CaseStudy): RouteSeoMeta {
  const shortClient = study.client.length > 36 ? study.client.replace(/\s+Hospital$/i, "") : study.client;
  const candidateTitle = `${shortClient} Case Study | Oworks`;
  const title = candidateTitle.length <= 60 ? candidateTitle : `${shortClient} | Oworks`.slice(0, 60);

  const baseDesc = `${study.client} (${study.location}): ${study.summary}`;
  const description = fitDescription(baseDesc, "View case study.");

  return {
    title,
    description,
    path: `/work/${study.slug}`,
    robots: INDEXABLE_ROBOTS,
  };
}
