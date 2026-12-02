export const SERVICE_SLUGS = [
  "healthcare-communication-partnerships",
  "brand-and-launch-systems",
  "films-and-documentaries",
  "digital-and-content-systems",
  "spaces-signage-and-experience",
];

export const WORK_SLUGS = [
  "shree-aaraike",
  "sadbhava",
  "adarsh-hospital",
  "atharva-chest-hospital",
  "basaveshwar-hospital",
  "bilva-hospital",
  "bilva-wellness",
  "brain-and-mind",
  "brainix",
  "janani-hospital",
  "kamareddy-hospital",
];

export const FILM_SLUGS = [
  "hospital-process-story",
  "doctor-education",
  "launch-film",
];

/**
 * Canonical route registry shared by vite-react-ssg prerendering, SEO head config,
 * and build-time sitemap generation.
 */
export const ROUTE_ENTRIES = [
  { path: "/", indexable: true, sourceFile: "src/pages/Index.tsx" },
  { path: "/about", indexable: true, sourceFile: "src/pages/About.tsx" },
  { path: "/services", indexable: true, sourceFile: "src/pages/Services.tsx" },
  ...SERVICE_SLUGS.map((slug) => ({
    path: `/services/${slug}`,
    indexable: true,
    sourceFile: "src/data/services.ts",
  })),
  { path: "/work", indexable: true, sourceFile: "src/pages/Work.tsx" },
  ...WORK_SLUGS.map((slug) => ({
    path: `/work/${slug}`,
    indexable: true,
    sourceFile: "src/data/work.ts",
  })),
  { path: "/partnerships", indexable: true, sourceFile: "src/pages/Partnerships.tsx" },
  { path: "/healthcare", indexable: false, sourceFile: "src/pages/Partnerships.tsx" },
  { path: "/films", indexable: true, sourceFile: "src/pages/Films.tsx" },
  ...FILM_SLUGS.map((slug) => ({
    path: `/films/${slug}`,
    indexable: false,
    sourceFile: "src/pages/FilmDetail.tsx",
  })),
  { path: "/industries", indexable: true, sourceFile: "src/pages/Industries.tsx" },
  { path: "/insights", indexable: false, sourceFile: "src/pages/Insights.tsx" },
  { path: "/careers", indexable: true, sourceFile: "src/pages/Careers.tsx" },
  { path: "/privacy", indexable: false, sourceFile: "src/pages/Privacy.tsx" },
  { path: "/terms", indexable: false, sourceFile: "src/pages/Terms.tsx" },
  { path: "/contact", indexable: true, sourceFile: "src/pages/Contact.tsx" },
  { path: "/404", indexable: false, sourceFile: "src/pages/NotFound.tsx" },
];

export const INDEXABLE_PATHS = ROUTE_ENTRIES.filter((r) => r.indexable).map((r) => r.path);
