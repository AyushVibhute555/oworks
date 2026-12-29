import { CLIENTS, SERVICE_TAG_TAXONOMY, WORK_INDEX_SEO, type Client } from "@/data/clients";
import {
  CLARITY_REVIEW,
  MONTHLY_PLANS,
  PRICING_FAQS,
  PRICING_PAGE_COPY,
  PROJECT_SERVICES,
  PURCHASING_RULES,
  SPECIALIST_PROJECTS,
  UNIT_DEFINITIONS,
} from "@/data/pricing";
import { industries } from "@/data/industries";
import { services as primaryServices } from "@/data/services";
import { company, services as agencyDisciplines } from "@/data/site";

export type ContactEnquiryType = "health" | "brand" | "film" | "web" | "space";

export interface ChatActionLink {
  label: string;
  to: string;
}

export interface ChatMatchResult {
  reply: string;
  showContactCta: boolean;
  contactQueryType?: ContactEnquiryType;
  suggestedLinks?: ChatActionLink[];
}

interface KnowledgeEntry {
  id: string;
  title: string;
  keywords: string[];
  body: string;
  reply: string;
  links: ChatActionLink[];
  contactQueryType?: ContactEnquiryType;
  suggestContactOnActionIntent?: boolean;
}

const CLIENT_ALIASES: Record<string, string[]> = {
  "shree-aaraike-hospital": ["aaraike", "sri aaraike", "gastro", "liver"],
  "adarsh-hospital": ["adarsh", "robotic surgery", "orthopaedics", "neurology"],
  "sadbhava-hospital": ["sadbhava"],
  "bilva-hospital": ["bilva", "stroke", "orthopaedic", "cardiac"],
  "brain-and-minds-hospital": ["brain and minds", "brain & minds", "mental health", "neurology"],
  "brainix": ["brainix", "child development", "pediatric"],
  "kamareddy-hospital": ["kamareddy", "trauma care"],
  "arka-diagnostic-and-scanning-centre": ["arka", "diagnostic", "scanning centre", "imaging"],
  "gurusharan-arthritis-and-rheumatology-clinic": ["gurusharan", "arthritis", "rheumatology"],
  "basaveshwar-hospital": ["basaveshwar", "school health", "community health"],
  "heartcare-clinic": ["heartcare", "heart care", "cardiology", "cardiology clinic"],
  "janani-hospital": ["janani", "sindhanur"],
  "shankars-eye-hospital": ["shankar", "shankars", "eye hospital", "kerala"],
  "atharva-chest-hospital": ["atharva", "chest", "respiratory", "pulmonology"],
};

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "can", "do", "does", "for",
  "from", "get", "have", "how", "i", "in", "is", "it", "me", "my", "of", "on",
  "or", "our", "please", "tell", "that", "the", "their", "them", "they", "this",
  "to", "us", "want", "we", "what", "where", "which", "who", "with", "would", "you", "your",
]);

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9@.\s-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function singularize(token: string): string {
  if (token.length <= 3) return token;
  if (token.endsWith("ies") && token.length > 4) return `${token.slice(0, -3)}y`;
  if (token.endsWith("s") && !token.endsWith("ss") && !token.endsWith("us")) {
    return token.slice(0, -1);
  }
  return token;
}

function tokenize(value: string): string[] {
  return normalizeText(value)
    .split(" ")
    .map((t) => singularize(t))
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

function inferContactType(normalizedQuery: string): ContactEnquiryType | undefined {
  if (/(film|video|documentary|shoot|reel|cinema)/.test(normalizedQuery)) return "film";
  if (/(web|website|seo|digital|landing|ui|ux|analytics|content system)/.test(normalizedQuery)) return "web";
  if (/(space|signage|wayfinding|interior|uniform|stationery|ambulance|hoarding|building branding)/.test(normalizedQuery)) return "space";
  if (/(brand|logo|identity|launch|rebrand|campaign|packaging|brochure|flyer)/.test(normalizedQuery)) return "brand";
  if (/(health|hospital|clinic|doctor|medical|partner|retainer|monthly)/.test(normalizedQuery)) return "health";
  return undefined;
}

function isPureGreeting(normalizedQuery: string): boolean {
  return /^(hi|hii|hello|hey|helo|namaste|good morning|good afternoon|good evening|greetings)$/.test(
    normalizedQuery,
  );
}

function stripLeadingGreeting(rawInput: string): string {
  return rawInput
    .trim()
    .replace(/^(hi|hii|hello|hey|helo|namaste|good morning|good afternoon|good evening)[,!.\s-]*/i, "")
    .trim();
}

function isOffTopicRequest(normalizedQuery: string): boolean {
  const offTopicPatterns = [
    /\bwrite (me )?(a )?(python|java|javascript|c\+\+|rust|sql|bash|html) (code|script|program|function)\b/,
    /\b(solve|calculate|integral|derivative|quadratic equation)\b/,
    /\bwrite (me )?(a )?(poem|haiku|essay|song|story|joke)\b/,
    /\btell me a joke\b/,
    /\b(weather|temperature|forecast) (in|for|today)\b/,
    /\b(recipe for|how to cook)\b/,
    /\btranslate .+ (to|into) (french|spanish|german|japanese)\b/,
  ];
  return offTopicPatterns.some((pattern) => pattern.test(normalizedQuery));
}

function hasContactIntent(normalizedQuery: string): boolean {
  return /\b(contact|reach out|get in touch|email|e-mail|mail|connect@oworks|phone|call|mobile|number|whatsapp|talk to|speak with|speak to|meet|meeting|hire|enquire|enquiry|inquire|inquiry|start a project|start project|work with you|work together|book a call|consultation)\b/.test(
    normalizedQuery,
  );
}

function hasLocationOrOfficeIntent(normalizedQuery: string): boolean {
  const asksWhere = /\b(address|office|studio|located|where are you|where is oworks|visit|banashankari|headquarters)\b/.test(
    normalizedQuery,
  );
  const asksBengaluruOffice =
    /\bbengaluru\b|\bbangalore\b/.test(normalizedQuery) &&
    !/\b(client|clients|hospital|case study|work|portfolio)\b/.test(normalizedQuery);
  return asksWhere || asksBengaluruOffice;
}

function hasPricingIntent(normalizedQuery: string): boolean {
  return /\b(price|pricing|cost|costing|charge|charges|fee|fees|quote|quotation|budget|investment|how much|rate|rates|package|packages|plan|plans|retainer|retainers|tariff)\b/.test(
    normalizedQuery,
  );
}

function matchSpecificPricingItem(normalizedQuery: string): ChatMatchResult | null {
  // Monthly plans
  if (
    /\b(focus plan|60000|60 000)\b/.test(normalizedQuery) ||
    (/\bfocus\b/.test(normalizedQuery) && hasPricingIntent(normalizedQuery))
  ) {
    const plan = MONTHLY_PLANS[0];
    return {
      reply: `${plan.name} (${plan.price}/${plan.billingCycle}, excl. taxes) — "${plan.summary}" Best for: ${plan.bestFor}. Includes each month: ${plan.included.join(", ")}. ${PRICING_PAGE_COPY.priceNote}`,
      showContactCta: true,
      contactQueryType: "health",
      suggestedLinks: [
        { label: "View All Pricing", to: "/pricing#monthly-plans" },
      ],
    };
  }

  if (/\b(healthcare partner|85000|85 000|recommended plan|middle plan)\b/.test(normalizedQuery)) {
    const plan = MONTHLY_PLANS[1];
    return {
      reply: `${plan.name} (${plan.price}/${plan.billingCycle}, excl. taxes — ${plan.badge}) — "${plan.summary}" Best for: ${plan.bestFor}. Includes each month: ${plan.included.join(", ")}. ${PRICING_PAGE_COPY.priceNote}`,
      showContactCta: true,
      contactQueryType: "health",
      suggestedLinks: [
        { label: "View All Pricing", to: "/pricing#monthly-plans" },
      ],
    };
  }

  if (/\b(campaign partner|120000|1 20 000)\b/.test(normalizedQuery)) {
    const plan = MONTHLY_PLANS[2];
    return {
      reply: `${plan.name} (${plan.price}/${plan.billingCycle}, excl. taxes) — "${plan.summary}" Best for: ${plan.bestFor}. Includes each month: ${plan.included.join(", ")}. ${PRICING_PAGE_COPY.priceNote}`,
      showContactCta: true,
      contactQueryType: "health",
      suggestedLinks: [
        { label: "View All Pricing", to: "/pricing#monthly-plans" },
      ],
    };
  }

  // Clarity Review
  if (/\b(clarity review|25000|25 000|90 day|90-day|first step|desk review)\b/.test(normalizedQuery)) {
    return {
      reply: `${CLARITY_REVIEW.name} — ${CLARITY_REVIEW.price} (taxes extra): ${CLARITY_REVIEW.summary} Fixed scope: ${CLARITY_REVIEW.fixedScope.join(", ")}. ${CLARITY_REVIEW.turnaround} ${CLARITY_REVIEW.exclusions}`,
      showContactCta: true,
      contactQueryType: "brand",
      suggestedLinks: [
        { label: "See Clarity Review", to: "/pricing#clarity-review" },
      ],
    };
  }

  // Productised starting projects
  const projectMatchers: Array<{ pattern: RegExp; slug: string }> = [
    { pattern: /\b(brand foundation)\b/, slug: "brand-foundation" },
    { pattern: /\b(healthcare website|website cost|website price|website fee|website budget)\b/, slug: "healthcare-website" },
    { pattern: /\b(hospital story film|story film|150000|1 50 000|documentary cost|documentary price|film cost|film price|video cost)\b/, slug: "hospital-story-film" },
    { pattern: /\b(launch communication|launch cost|launch price|250000|2 50 000)\b/, slug: "launch-communication" },
    { pattern: /\b(wayfinding review|experience review|wayfinding cost|signage cost|50000|50 000)\b/, slug: "experience-and-wayfinding-review" },
  ];

  for (const pm of projectMatchers) {
    if (pm.pattern.test(normalizedQuery)) {
      const proj = PROJECT_SERVICES.find((p) => p.slug === pm.slug);
      if (proj) {
        return {
          reply: `${proj.name} starts at ${proj.startingFee} (excl. taxes). Defined scope: ${proj.definedScope.join(", ")}. Main exclusions: ${proj.mainExclusions.join(", ")}.${proj.note ? ` ${proj.note}` : ""}`,
          showContactCta: true,
          contactQueryType: proj.enquiryType,
          suggestedLinks: [
            { label: "View All Pricing", to: `/pricing#${proj.slug}` },
          ],
        };
      }
    }
  }

  // Unit definitions / shoot hours / revisions / inclusions FAQs
  if (/\b(short video|designed post|four-hour|4-hour|four hour|4 hour|shoot hours|revisions|revision rounds|carry forward|unused allowance)\b/.test(normalizedQuery)) {
    return {
      reply: `${UNIT_DEFINITIONS.map((u) => `${u.title}: ${u.detail}`).join(" ")}`,
      showContactCta: false,
      suggestedLinks: [
        { label: "View Pricing & Unit Rules", to: "/pricing" },
      ],
    };
  }

  if (/\b(include ads|ads included|media spend|seo included|guarantee patient|doctor time|doctors need|who owns|account ownership|travel|outside bengaluru)\b/.test(normalizedQuery)) {
    const matchedFaq = PRICING_FAQS.find((faq) => {
      const q = normalizeText(faq.question);
      return (
        (/ads|seo|media spend/.test(normalizedQuery) && q.includes("ads or seo")) ||
        (/doctor/.test(normalizedQuery) && q.includes("doctors")) ||
        (/guarantee/.test(normalizedQuery) && q.includes("guarantee")) ||
        (/owns|ownership/.test(normalizedQuery) && q.includes("owns")) ||
        (/travel|outside|international/.test(normalizedQuery) && q.includes("outside"))
      );
    });
    if (matchedFaq) {
      return {
        reply: `${matchedFaq.question} ${matchedFaq.answer}`,
        showContactCta: true,
        suggestedLinks: [{ label: "View Pricing FAQs", to: "/pricing" }],
      };
    }
  }

  return null;
}

function hasActionBuyingCue(normalizedQuery: string): boolean {
  return /\b(need|want|looking for|looking to|can you|help us|help my|commission|build our|design our|launch our)\b/.test(
    normalizedQuery,
  );
}

const SERVICE_DESCRIPTIONS: KnowledgeEntry[] = primaryServices.map((service) => ({
  id: `service-${service.slug}`,
  title: service.name,
  keywords: [
    service.name.toLowerCase(),
    service.slug.replace(/-/g, " "),
    ...tokenize(service.heading),
    ...(service.scopeList ?? []).map((item) => item.toLowerCase()),
  ],
  body: `${service.heading} ${service.intro} ${(service.sections ?? []).map((s) => `${s.heading}: ${s.body}`).join(" ")}`,
  reply: `${service.name} — ${service.heading} ${service.intro}${
    service.scopeList?.length
      ? ` Key scope includes ${service.scopeList.slice(0, 5).join(", ")}.`
      : ""
  }`,
  links: [
    { label: `Explore ${service.name}`, to: `/services/${service.slug}` },
    ...(service.slug === "healthcare-communication-partnerships"
      ? [{ label: "Healthcare Partnerships", to: "/partnerships" }]
      : []),
    ...(service.slug === "films-and-documentaries"
      ? [{ label: "Films & Documentaries", to: "/films" }]
      : []),
  ],
  contactQueryType: inferContactType(service.slug) ?? ("health" as ContactEnquiryType),
  suggestContactOnActionIntent: true,
}));

const STATIC_KNOWLEDGE_ENTRIES: KnowledgeEntry[] = [
  {
    id: "services-overview",
    title: "Oworks Services Overview",
    keywords: [
      "service", "services", "what do you do", "what does oworks do", "capabilities",
      "offering", "offerings", "solutions", "agency services", "scope",
    ],
    body: `${primaryServices.map((s) => `${s.name}: ${s.heading}`).join(" ")} ${agencyDisciplines.map((d) => `${d.group}: ${d.title}`).join(" ")}`,
    reply:
      "Oworks integrates strategy, design, film, digital systems, and spatial experience across five core practices: Healthcare Communication Partnerships (monthly), Brand & Launch Systems, Films & Documentaries, Digital & Content Systems, and Spaces, Signage & Experience. Across these, we also handle research, UX/frontend engineering, SEO, and editorial distribution.",
    links: [
      { label: "Explore All Services", to: "/services" },
      { label: "Healthcare Partnerships", to: "/partnerships" },
    ],
    suggestContactOnActionIntent: true,
  },
  {
    id: "monthly-partnerships",
    title: "Monthly Hospital Communication & Governance",
    keywords: [
      "monthly", "partnership", "partnerships", "month after month", "owner problem",
      "doctor education", "reels", "meta creatives", "regional", "kannada", "hindi",
      "governance", "approval", "medical facts", "privacy", "claims", "coordinator",
    ],
    body:
      "Communication that works month after month. Content planning and doctor-led education, Kannada Hindi English adaptation, on-site photography and video shoots scheduled around clinicians, documented approvals, claims compliance, patient privacy, and a dedicated coordinator. Four-step governance review: Define purpose, Verify medical facts, Review claims & privacy, Named approval.",
    reply:
      "Through our monthly Healthcare Communication Partnerships, Oworks acts as one accountable team so hospital leaders avoid juggling separate vendors. Scope covers doctor-led educational videos, Meta creatives, motion graphics, regional Kannada/Hindi/English adaptation, planned on-site shoots, and a four-step clinical review workflow (define purpose, verify medical facts, review claims & privacy, named approval).",
    links: [
      { label: "Healthcare Partnerships", to: "/partnerships" },
      { label: "Governance Standards", to: "/governance" },
    ],
    contactQueryType: "health",
    suggestContactOnActionIntent: true,
  },
  {
    id: "films-practice",
    title: "Films & Documentaries Practice",
    keywords: [
      "film", "films", "documentary", "documentaries", "video", "videos", "shoots",
      "production", "founder film", "legacy film", "csr film", "industrial film",
    ],
    body:
      "Research-led documentary and institutional films: Institutional documentaries, Founder and legacy films, Healthcare and public-interest stories, Corporate and industrial films, Technology and innovation stories, CSR and social-impact documentaries, Architecture and built environment, Culture and employer films. Five-step process: Discover, Develop, Plan & Film, Shape, Deliver.",
    reply:
      "Oworks produces research-led documentary and institutional films across eight formats—including institutional documentaries, founder and legacy films, healthcare and public-interest stories, industrial/technology films, CSR impact, and architecture films. Our five-stage workflow covers Discover, Develop, Plan & Film, Shape, and Deliver.",
    links: [{ label: "Explore Films & Process", to: "/films" }],
    contactQueryType: "film",
    suggestContactOnActionIntent: true,
  },
  {
    id: "web-seo-digital",
    title: "Websites, Digital Systems & SEO",
    keywords: [
      "website", "websites", "web development", "seo", "search engine", "ux", "ui",
      "frontend", "digital", "analytics", "patient information", "appointment",
    ],
    body:
      "Digital & Content Systems and Web Development: UX & Content Architecture, Visual & Interface Design, Frontend & System Engineering, Testing, Delivery & Documentation, SEO, analytics & effectiveness, and hospital service pages, doctor credentials, and patient guides.",
    reply:
      "We design and engineer websites and digital content systems that make hospital services, doctor credentials, emergency information, and appointment pathways clear for patients. Our digital capability spans UX architecture, UI design, frontend engineering, technical SEO, analytics, and ongoing content systems.",
    links: [{ label: "Digital & Content Systems", to: "/services/digital-and-content-systems" }],
    contactQueryType: "web",
    suggestContactOnActionIntent: true,
  },
  {
    id: "industries-practice",
    title: "Industries Oworks Serves",
    keywords: [
      "industry", "industries", "sector", "sectors", "real estate", "education",
      "technology", "b2b", "specialize", "specialise", "who do you work with",
    ],
    body: industries.map((ind) => `${ind.name}: ${ind.intro} ${ind.servicesIncluded.join(", ")}`).join(" "),
    reply:
      "While Oworks has deep specialisation in Healthcare Marketing (partnering with hospitals, specialty clinics, and diagnostic centres), we also work across Real Estate Marketing, Education Marketing, and Technology Marketing—applying the same rigour in strategy, film, digital systems, and brand clarity.",
    links: [
      { label: "Explore Industries", to: "/industries" },
      { label: "View Healthcare Work", to: "/work" },
    ],
    suggestContactOnActionIntent: true,
  },
  {
    id: "about-founder-principles",
    title: "About Oworks, Founder & Principles",
    keywords: [
      "about", "oworks", "founder", "siddaram", "patil", "team", "principles", "values",
      "story", "vision", "who started", "leadership", "philosophy", "company",
    ],
    body:
      "Oworks Marketing Tech Pvt Ltd, founded by Siddaram S Patil. Based in Bengaluru with active work across Kalyan Karnataka and Kalaburagi. Principles: Understand before recommending; Make complex information clear; Connect digital and physical touchpoints; Take responsibility for craft and delivery. Multidisciplinary practice across strategy, design, film, technology and experience.",
    reply:
      "Oworks Marketing Tech Pvt Ltd was founded by Siddaram S Patil and brings strategy, design, film, technology, and spatial experience into one multidisciplinary practice. Guided by four principles—understand before recommending, make complex information clear, connect digital and physical touchpoints, and take responsibility for craft and delivery—we operate from Bengaluru with deep roots across Kalyan Karnataka.",
    links: [{ label: "About Oworks", to: "/about" }],
    suggestContactOnActionIntent: false,
  },
  {
    id: "careers-hiring",
    title: "Careers & Opportunities at Oworks",
    keywords: [
      "career", "careers", "job", "jobs", "hiring", "openings", "apply", "internship",
      "join", "work with", "work at oworks", "designer job", "videographer",
    ],
    body:
      "Careers at Oworks based in Bengaluru with role-specific production travel across Karnataka. Expressions of interest welcomed across design, motion, field video production, editorial strategy and technology via portfolio URL submission.",
    reply:
      "Oworks is based in Bengaluru with role-specific production travel across Karnataka. We welcome expressions of interest across design, motion, field video production, editorial strategy, and technology—you can submit your portfolio directly on our Careers page.",
    links: [{ label: "View Careers Page", to: "/careers" }],
    suggestContactOnActionIntent: false,
  },
  {
    id: "privacy-governance",
    title: "Privacy & Healthcare Communication Governance",
    keywords: [
      "privacy", "terms", "legal", "compliance", "policy", "superlatives", "claims",
      "safe", "safety", "ethics", "medical ethics",
    ],
    body:
      "Healthcare communication governance, patient privacy, zero unverified clinical claims, named sign-off, Privacy Notice and Terms on website.",
    reply:
      "Oworks treats healthcare accuracy and patient dignity as core requirements. All clinical communication goes through medical-fact verification with the authorised hospital team, avoids unverified guarantees or superlatives, protects patient privacy, and requires named approval before release.",
    links: [
      { label: "Governance Practice", to: "/governance" },
      { label: "Privacy Notice", to: "/privacy" },
    ],
    suggestContactOnActionIntent: false,
  },
];

function matchSpecificClient(normalizedQuery: string, tokens: string[]): Client | null {
  let bestClient: Client | null = null;
  let bestScore = 0;

  for (const client of CLIENTS) {
    let score = 0;
    const normName = normalizeText(client.name);
    const normFocus = normalizeText(client.focus);
    const aliases = CLIENT_ALIASES[client.slug] ?? [];

    if (normalizedQuery.includes(normName) || normalizedQuery.includes(client.slug.replace(/-/g, " "))) {
      score += 40;
    }

    for (const alias of aliases) {
      if (normalizedQuery.includes(alias)) {
        score += alias.includes(" ") ? 24 : 18;
      }
    }

    const nameTokens = tokenize(client.name);
    for (const token of tokens) {
      if (nameTokens.includes(token) && token !== "hospital" && token !== "clinic" && token !== "care" && token !== "centre") {
        score += 14;
      } else if (normFocus.includes(token) && token !== "care" && token !== "hospital" && token !== "clinic") {
        score += 7;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestClient = client;
    }
  }

  return bestScore >= 12 ? bestClient : null;
}

function matchPortfolioCollection(normalizedQuery: string): ChatMatchResult | null {
  // Location filter across portfolio clients
  const locations = [
    { key: "kalaburagi", label: "Kalaburagi", test: /(kalaburagi|gulbarga|kalyan karnataka)/ },
    { key: "kochi", label: "Kochi, Kerala", test: /(kochi|kerala)/ },
    { key: "sindhanur", label: "Sindhanur", test: /sindhanur/ },
    { key: "bengaluru", label: "Bengaluru", test: /(bengaluru|bangalore)/ },
  ];

  const wantsClients = /(client|clients|portfolio|case stud|work|hospital|clinic|brand|examples|project)/.test(
    normalizedQuery,
  );

  for (const loc of locations) {
    if (loc.test.test(normalizedQuery) && wantsClients) {
      const matched = CLIENTS.filter((c) => normalizeText(c.location).includes(loc.key));
      if (matched.length > 0) {
        const names = matched.slice(0, 6).map((c) => `${c.name} (${c.focus})`).join("; ");
        return {
          reply: `In ${loc.label}, Oworks has worked with ${matched.length} healthcare brand${matched.length > 1 ? "s" : ""}: ${names}${matched.length > 6 ? `, and ${matched.length - 6} more` : ""}.`,
          showContactCta: false,
          suggestedLinks: [
            { label: "View All Work", to: "/work" },
            ...(matched[0] ? [{ label: `View ${matched[0].name}`, to: `/work/${matched[0].slug}` }] : []),
          ],
        };
      }
    }
  }

  // Portfolio deliverable / service-tag filter
  const tagMatchers: Array<{ pattern: RegExp; label: string; tagMatch: string }> = [
    { pattern: /\b(ambulance)\b/, label: "ambulance branding", tagMatch: "ambulance" },
    { pattern: /\b(hoarding|hoardings|outdoor|billboard)\b/, label: "hoardings and outdoor creatives", tagMatch: "hoardings" },
    { pattern: /\b(standee|standees|in-hospital|opd display)\b/, label: "in-hospital branding and standees", tagMatch: "in-hospital" },
    { pattern: /\b(stationery|patient file|prescription|visiting card|letterhead)\b/, label: "corporate and hospital stationery", tagMatch: "stationery" },
    { pattern: /\b(packaging|box design|jar design|product box)\b/, label: "packaging design", tagMatch: "packaging" },
    { pattern: /\b(building branding|facade|hospital elevation)\b/, label: "hospital building branding", tagMatch: "building branding" },
    { pattern: /\b(flyer|flyers|brochure|brochures|poster|posters)\b/, label: "brochures, flyers and posters", tagMatch: "brochures" },
    { pattern: /\b(logo|logos|brand identity)\b/, label: "logo and brand identity", tagMatch: "logo and brand identity" },
    { pattern: /\b(social media|instagram|facebook|awareness post)\b/, label: "social media creatives", tagMatch: "social media" },
  ];

  for (const matcher of tagMatchers) {
    if (matcher.pattern.test(normalizedQuery)) {
      const matched = CLIENTS.filter((client) =>
        client.serviceTags.some((tag) => tag.toLowerCase().includes(matcher.tagMatch)) ||
        client.deliverables.some((del) => del.toLowerCase().includes(matcher.tagMatch)),
      );
      if (matched.length > 0) {
        const preview = matched.slice(0, 5).map((c) => c.name).join(", ");
        const askContact = hasActionBuyingCue(normalizedQuery);
        return {
          reply: `Yes—we handle ${matcher.label}. Across our portfolio (${matched.length} client project${matched.length > 1 ? "s" : ""}), we delivered this for ${preview}${matched.length > 5 ? ", and others" : ""}.${askContact ? " Reach out via our Contact page or email connect@oworks.in to discuss your brief." : ""}`,
          showContactCta: askContact,
          contactQueryType: inferContactType(normalizedQuery) ?? "brand",
          suggestedLinks: [
            { label: "View Client Work", to: "/work" },
            ...(matched[0] ? [{ label: `See ${matched[0].name}`, to: `/work/${matched[0].slug}` }] : []),
          ],
        };
      }
    }
  }

  // General portfolio / all clients query
  if (/\b(client|clients|portfolio|case studies|case study|our work|work done|all brands|14)\b/.test(normalizedQuery)) {
    const firstSix = CLIENTS.slice(0, 6).map((c) => `${c.name} (${c.location})`).join(", ");
    const remaining = CLIENTS.slice(6).map((c) => c.name).join(", ");
    return {
      reply: `Oworks has delivered brand, print, outdoor, digital, and social work for ${CLIENTS.length} healthcare brands across Karnataka (Kalaburagi, Sindhanur, Bengaluru) and Kerala—including ${firstSix}, as well as ${remaining}.`,
      showContactCta: hasActionBuyingCue(normalizedQuery),
      suggestedLinks: [
        { label: `Explore All ${CLIENTS.length} Case Studies`, to: "/work" },
      ],
    };
  }

  return null;
}

export function matchWebsiteKnowledge(rawInput: string): ChatMatchResult {
  const cleaned = stripLeadingGreeting(rawInput) || rawInput.trim();
  const normalized = normalizeText(cleaned);
  const fullNormalized = normalizeText(rawInput);

  if (!fullNormalized) {
    return {
      reply:
        "Please share a question about Oworks—such as our healthcare branding services, monthly partnerships, the 14 client case studies, documentary films, or how to reach our team.",
      showContactCta: false,
    };
  }

  if (isPureGreeting(fullNormalized)) {
    return {
      reply:
        "Hello! I can help you explore Oworks' services, monthly healthcare partnerships, documentary films, our 14 healthcare client case studies, or connect you directly with our team.",
      showContactCta: false,
      suggestedLinks: [
        { label: "View Client Work", to: "/work" },
        { label: "Explore Services", to: "/services" },
      ],
    };
  }

  if (isOffTopicRequest(fullNormalized)) {
    return {
      reply:
        "I am focused specifically on Oworks Marketing Tech—our healthcare communication partnerships, branding, films, digital systems, and client portfolio. Ask me about our work or reach out to discuss your organisation's needs.",
      showContactCta: true,
    };
  }

  // Direct Contact / Studio Email / Phone / Call queries
  if (hasContactIntent(normalized)) {
    const queryType = inferContactType(normalized);
    return {
      reply: `You can reach Oworks Marketing Tech directly by email at ${company.email} or call ${company.phone}. Our studio is at 985, 13th Cross, 21st Main Rd, Banashankari 2nd Stage, Bengaluru 560070, and we respond to hospital and institutional briefs within two working days. Use the Contact page button or email link below to get started.`,
      showContactCta: true,
      contactQueryType: queryType,
    };
  }

  // Specific Plan, Project Cost, Clarity Review, or Unit Rule match
  const specificPricing = matchSpecificPricingItem(normalized);
  if (specificPricing) {
    return specificPricing;
  }

  // General Pricing / Plans overview
  if (hasPricingIntent(normalized)) {
    const queryType = inferContactType(normalized);
    const planSummary = MONTHLY_PLANS.map(
      (p) => `${p.name} (${p.price}/month)`,
    ).join(", ");
    const projectSummary = PROJECT_SERVICES.map(
      (p) => `${p.name} (${p.startingFee})`,
    ).join(", ");
    return {
      reply: `Oworks offers productised monthly healthcare partnerships — ${planSummary}; a ${CLARITY_REVIEW.price} ${CLARITY_REVIEW.name} (90-day action plan in ~10 working days); and starting project scopes: ${projectSummary}. ${PRICING_PAGE_COPY.priceNote}`,
      showContactCta: true,
      contactQueryType: queryType ?? "health",
      suggestedLinks: [{ label: "View Plans & Pricing", to: "/pricing" }],
    };
  }

  const tokens = tokenize(cleaned);

  // Specific Client Case Study match (checked before general office location queries)
  const matchedClient = matchSpecificClient(normalized, tokens);
  if (matchedClient) {
    const deliverablesSummary = matchedClient.deliverables.slice(0, 5).join(", ");
    const askContact = hasActionBuyingCue(normalized);
    return {
      reply: `${matchedClient.name} (${matchedClient.location}) — ${matchedClient.focus}. ${matchedClient.cardSummary} Deliverables included ${deliverablesSummary}. ${matchedClient.outcome}`,
      showContactCta: askContact,
      contactQueryType: askContact ? "brand" : undefined,
      suggestedLinks: [
        { label: `View ${matchedClient.name}`, to: `/work/${matchedClient.slug}` },
      ],
    };
  }

  // Oworks Studio Location / Office Address queries
  if (hasLocationOrOfficeIntent(normalized)) {
    return {
      reply: `Our studio is Oworks Marketing Tech Pvt Ltd, located at 985, 13th Cross, 21st Main Rd, above Heart Care Clinic, Siddanna Layout, Banashankari 2nd Stage, Bengaluru, Karnataka 560070, and we actively work across Kalyan Karnataka. You can email ${company.email}, call ${company.phone}, or use our Contact page below.`,
      showContactCta: true,
    };
  }

  // Portfolio / Clients / Deliverable-tag browse
  const portfolioMatch = matchPortfolioCollection(normalized);
  if (portfolioMatch) {
    return portfolioMatch;
  }

  // Unified scoring across Services & Website Knowledge Entries
  const allEntries: KnowledgeEntry[] = [...SERVICE_DESCRIPTIONS, ...STATIC_KNOWLEDGE_ENTRIES];
  const tokenSet = new Set(tokens);
  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of allEntries) {
    let score = 0;
    const normTitle = normalizeText(entry.title);
    const normBody = normalizeText(entry.body);

    for (const kw of entry.keywords) {
      const normKw = normalizeText(kw);
      if (!normKw || normKw.length < 2 || STOP_WORDS.has(normKw)) continue;
      if (normKw.includes(" ")) {
        if (normalized.includes(normKw)) {
          score += 14;
        }
      } else if (tokenSet.has(singularize(normKw)) || normalized.split(" ").includes(normKw)) {
        score += 10;
      }
    }

    for (const token of tokens) {
      if (normTitle.includes(token)) score += 6;
      if (normBody.includes(token)) score += 2;
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= 6) {
    const wantsContactNow = Boolean(bestEntry.suggestContactOnActionIntent && hasActionBuyingCue(normalized));
    return {
      reply: bestEntry.reply,
      showContactCta: wantsContactNow,
      contactQueryType: wantsContactNow ? bestEntry.contactQueryType : undefined,
      suggestedLinks: bestEntry.links,
    };
  }

  // Helpful, grounded fallback with direct Contact CTA + email
  return {
    reply: `I can help with Oworks' five core services (Healthcare Communication Partnerships, Brand & Launch Systems, Films & Documentaries, Digital & Content Systems, and Spaces, Signage & Experience), our ${CLIENTS.length} healthcare client case studies, or careers. For specific questions or to start a conversation, reach out via the Contact page or email ${company.email}.`,
    showContactCta: true,
    suggestedLinks: [
      { label: "Explore Services", to: "/services" },
      { label: "View Work", to: "/work" },
    ],
  };
}

export function buildAgencyKnowledgePrompt(): string {
  const clientLines = CLIENTS.map(
    (c) => `- ${c.name} (${c.location}) — ${c.focus}: ${c.cardSummary} [${c.serviceTags.join(", ")}]`,
  ).join("\n");

  const serviceLines = primaryServices
    .map((s) => `- ${s.name}: ${s.heading} ${s.intro}`)
    .join("\n");

  const disciplineLines = agencyDisciplines
    .map((d) => `- [${d.group}] ${d.title}: ${d.heading}`)
    .join("\n");

  const monthlyCostingLines = MONTHLY_PLANS.map(
    (p) =>
      `- ${p.name}: ${p.price} ${p.billingCycle} (excl. taxes)${p.badge ? ` [${p.badge}]` : ""}. Best for: ${p.bestFor}. Includes: ${p.included.join("; ")}.`,
  ).join("\n");

  const projectCostingLines = PROJECT_SERVICES.map(
    (p) =>
      `- ${p.name}: starts at ${p.startingFee} (excl. taxes). Defined scope: ${p.definedScope.join("; ")}. Exclusions: ${p.mainExclusions.join("; ")}.${p.note ? ` Note: ${p.note}` : ""}`,
  ).join("\n");

  return `
You are the official AI Concierge for "${company.name}", a strategic branding, film, digital, and healthcare communication partner headquartered in Bengaluru and working across Kalyan Karnataka and India.

GUIDELINES:
1. Only discuss Oworks Marketing Tech, our pricing plans, services, healthcare communication partnerships, films, digital/spatial capabilities, industries, careers, and portfolio clients.
2. Quote only exact published plans and starting fees listed below—never invent discounts, hidden tiers, medical guarantees, patient outcomes, or doctor names.
3. Keep answers concise (2-4 sentences). When a visitor wants to choose a plan, start a project, or contact Oworks, direct them to /pricing, /contact, or ${company.email}.

CONTACT & STUDIO DETAILS:
- Legal Entity: Oworks Marketing Tech Pvt Ltd
- Studio Address: 985, 13th Cross, 21st Main Rd, above Heart Care Clinic, Siddanna Layout, Banashankari 2nd Stage, Bengaluru, Karnataka 560070
- Email: ${company.email}
- Phone: ${company.phone}
- Response Commitment: Initial response or call for hospital and institutional briefs within two working days.

MONTHLY PARTNERSHIP PLANS (/pricing):
${monthlyCostingLines}
Price note: ${PRICING_PAGE_COPY.priceNote}

LOW-RISK FIRST STEP:
- ${CLARITY_REVIEW.name}: ${CLARITY_REVIEW.price} (taxes extra) — ${CLARITY_REVIEW.summary} Fixed scope: ${CLARITY_REVIEW.fixedScope.join("; ")}. ${CLARITY_REVIEW.turnaround} ${CLARITY_REVIEW.exclusions}

PRODUCTISED PROJECT STARTING SCOPES (/pricing):
${projectCostingLines}

SPECIALIST PROJECTS:
${SPECIALIST_PROJECTS.map((s) => `- ${s.title}: ${s.description}`).join("\n")}

UNIT DEFINITIONS & PURCHASING RULES:
${UNIT_DEFINITIONS.map((u) => `- ${u.title}: ${u.detail}`).join("\n")}
${PURCHASING_RULES.map((r) => `- ${r}`).join("\n")}

PRICING FAQS:
${PRICING_FAQS.map((f) => `- ${f.question} ${f.answer}`).join("\n")}

FOUNDER & PRINCIPLES:
- Founder: Siddaram S Patil.
- Principles: Understand before recommending; Make complex information clear; Connect digital & physical touchpoints; Take responsibility for craft & delivery.

CORE SERVICES:
${serviceLines}

EXTENDED CAPABILITIES:
${disciplineLines}

PORTFOLIO SERVICE TAGS:
${SERVICE_TAG_TAXONOMY.join("; ")}

WORK OVERVIEW:
${WORK_INDEX_SEO.description}
${clientLines}

INDUSTRIES SERVED:
${industries.map((i) => `- ${i.name}: ${i.intro}`).join("\n")}
`.trim();
}
