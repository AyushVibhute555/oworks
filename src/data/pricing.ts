import type { ContactEnquiryType } from "@/lib/chatbot-knowledge";

export interface MonthlyPartnershipPlan {
  slug: string;
  name: string;
  price: string;
  priceNumeric: number;
  billingCycle: string;
  badge?: string;
  summary: string;
  bestFor: string;
  included: string[];
  actionLabel: string;
  mobileOrderClass: string;
  isRecommended?: boolean;
}

export interface ClarityReviewOffer {
  slug: string;
  name: string;
  price: string;
  priceNumeric: number;
  summary: string;
  fixedScope: string[];
  turnaround: string;
  exclusions: string;
  actionLabel: string;
}

export interface ProductisedProject {
  slug: string;
  name: string;
  startingFee: string;
  feeNumeric: number;
  definedScope: string[];
  mainExclusions: string[];
  note?: string;
  enquiryType: ContactEnquiryType;
  actionLabel: string;
}

export interface SpecialistProject {
  title: string;
  description: string;
  enquiryType: ContactEnquiryType;
}

export interface UnitDefinition {
  title: string;
  detail: string;
}

export interface PricingFaq {
  question: string;
  answer: string;
}

export const PRICING_PAGE_COPY = {
  eyebrow: "Plans & Pricing",
  heading: "A clear scope. A team that stays with it.",
  intro:
    "Choose a starting point. We tailor the message, calendar and priorities to your hospital. Each plan gives you a defined production allowance and one point of coordination.",
  priceNote:
    "Prices exclude applicable taxes. The listed filming allowance applies to Bengaluru or a scheduled Kalaburagi production circuit, at one location. Other travel is quoted before booking. Advertising spend, website builds, printing, interiors, events, PR, long-form films and extra versions are quoted separately.",
  projectIntro:
    "Show starting scopes below monthly partnerships: complex assignments receive a tailored proposal after brief review. Listed fees exclude applicable taxes.",
  documentaryNote:
    "Hospital Story Film starts as a defined story-film offer. Observational documentaries are priced after research, contributor access, days, sound and rights are understood.",
};

export const MONTHLY_PLANS: MonthlyPartnershipPlan[] = [
  {
    slug: "focus",
    name: "Focus",
    price: "₹60,000",
    priceNumeric: 60000,
    billingCycle: "month",
    summary: "Keep one clear priority visible.",
    bestFor: "One specialty or a focused communication programme",
    included: [
      "Monthly communication plan",
      "One four-hour on-site shoot",
      "Four short videos",
      "Four designed posts",
      "Instagram and Facebook scheduling",
      "Monthly summary",
    ],
    actionLabel: "Explore Focus",
    mobileOrderClass: "order-2 lg:order-1",
    isRecommended: false,
  },
  {
    slug: "healthcare-partner",
    name: "Healthcare Partner",
    price: "₹85,000",
    priceNumeric: 85000,
    billingCycle: "month",
    badge: "Recommended for ongoing communication",
    summary: "Bring your hospital's communication into one plan.",
    bestFor: "An ongoing hospital communication programme",
    included: [
      "Monthly communication plan",
      "One four-hour on-site shoot",
      "Eight short videos",
      "Four designed posts",
      "Instagram and Facebook scheduling",
      "One monthly review and report",
    ],
    actionLabel: "Discuss this partnership",
    mobileOrderClass: "order-1 lg:order-2",
    isRecommended: true,
  },
  {
    slug: "campaign-partner",
    name: "Campaign Partner",
    price: "₹1,20,000",
    priceNumeric: 120000,
    billingCycle: "month",
    summary: "Build a focused campaign with a stronger content programme.",
    bestFor: "A hospital with an agreed campaign priority and more production needs",
    included: [
      "Monthly communication plan",
      "One four-hour on-site shoot",
      "Twelve short videos",
      "Six designed posts",
      "One quarterly campaign message and rollout plan",
      "Scheduling",
      "Monthly review and report",
    ],
    actionLabel: "Plan your campaign",
    mobileOrderClass: "order-3 lg:order-3",
    isRecommended: false,
  },
];

export const CLARITY_REVIEW: ClarityReviewOffer = {
  slug: "clarity-review",
  name: "Clarity Review",
  price: "₹25,000",
  priceNumeric: 25000,
  summary:
    "Know what to fix before you spend more. We review your positioning, public communication and priority touchpoints, then give you a focused 90-day action plan.",
  fixedScope: [
    "One leadership interview",
    "Desk review of one website and up to three public channels",
    "Positioning summary",
    "Five priorities",
    "A 90-day action plan",
    "One presentation",
  ],
  turnaround: "Target ten working days after access and inputs. Applicable taxes extra.",
  exclusions:
    "Excludes an on-site audit, ad-account forensic analysis and implementation.",
  actionLabel: "Start with a Clarity Review",
};

export const PROJECT_SERVICES: ProductisedProject[] = [
  {
    slug: "brand-foundation",
    name: "Brand Foundation",
    startingFee: "₹1,00,000",
    feeNumeric: 100000,
    definedScope: [
      "Leadership workshop",
      "Positioning and message hierarchy",
      "One identity direction with two refinements",
      "Concise visual guide",
      "Four agreed application masters",
    ],
    mainExclusions: [
      "Naming and trademark clearance",
      "Extensive field research",
      "Additional identity concepts",
      "Print or signage production",
    ],
    enquiryType: "brand",
    actionLabel: "Discuss Brand Foundation",
  },
  {
    slug: "healthcare-website",
    name: "Healthcare Website",
    startingFee: "₹1,00,000",
    feeNumeric: 100000,
    definedScope: [
      "Five unique page templates and up to ten populated pages",
      "Approved content structure",
      "Mobile-first responsive design",
      "CMS setup",
      "Basic on-page search setup and one contact form",
    ],
    mainExclusions: [
      "Booking and EMR integrations",
      "Migration of a large archive",
      "Hosting and recurring support",
      "Additional pages beyond ten",
    ],
    enquiryType: "web",
    actionLabel: "Plan Healthcare Website",
  },
  {
    slug: "hospital-story-film",
    name: "Hospital Story Film",
    startingFee: "₹1,50,000",
    feeNumeric: 150000,
    definedScope: [
      "Research and narrative outline",
      "One local shoot day",
      "Up to three interviews",
      "One three-to-five-minute master film",
      "Two short cutdowns and two edit rounds",
    ],
    mainExclusions: [
      "Additional shoot days and travel",
      "Specialist crew or equipment",
      "Advanced animation",
      "Additional language versions",
    ],
    note: "Observational documentaries are priced after research, contributor access, days, sound and rights are understood.",
    enquiryType: "film",
    actionLabel: "Discuss Story Film",
  },
  {
    slug: "launch-communication",
    name: "Launch Communication",
    startingFee: "₹2,50,000",
    feeNumeric: 250000,
    definedScope: [
      "Six-week creative programme",
      "Launch message and rollout plan",
      "Ten agreed asset masters",
      "One local shoot day",
      "One up-to-two-minute launch film",
      "Two review rounds",
    ],
    mainExclusions: [
      "Full brand identity rebuild",
      "Website build",
      "Event operation and paid ads",
      "Printing, fabrication and extra versions",
    ],
    enquiryType: "brand",
    actionLabel: "Plan Launch Communication",
  },
  {
    slug: "experience-and-wayfinding-review",
    name: "Experience and Wayfinding Review",
    startingFee: "₹50,000",
    feeNumeric: 50000,
    definedScope: [
      "One scheduled site visit",
      "Patient-information journey review",
      "Signage inventory",
      "Hierarchy and recommendations",
      "One review presentation",
    ],
    mainExclusions: [
      "Architectural design and engineering",
      "Statutory compliance review",
      "Sign fabrication and installation",
    ],
    enquiryType: "space",
    actionLabel: "Book Wayfinding Review",
  },
];

export const SPECIALIST_PROJECTS: SpecialistProject[] = [
  {
    title: "Events and PR",
    description:
      "A launch, professional event or story worth sharing? We coordinate the creative brief and delivery with the right specialists, under an agreed project scope. PR covers research, material, outreach and reporting; earned coverage is not guaranteed.",
    enquiryType: "brand",
  },
  {
    title: "Essentials and merchandise",
    description:
      "Keep your hospital's identity consistent across stationery, signage and staff essentials. We coordinate specifications, samples and production partners under a separate approved production quote.",
    enquiryType: "space",
  },
  {
    title: "Healthcare spaces",
    description:
      "Bring clarity to the physical experience—from wayfinding to interior brand applications—with design and technical partners matched to the project.",
    enquiryType: "space",
  },
];

export const UNIT_DEFINITIONS: UnitDefinition[] = [
  {
    title: "Short video",
    detail:
      "Up to 60 seconds, one primary language, one agreed aspect ratio, basic motion and reviewed captions. Video covers are included and do not count against designed posts.",
  },
  {
    title: "Designed post",
    detail:
      "One static creative or a carousel of up to four slides, one language and one size. Cross-posting the same approved asset to Instagram and Facebook counts as one asset.",
  },
  {
    title: "Four-hour shoot",
    detail:
      "One hospital location, one operator and the agreed standard kit, with briefing, doctor availability and permissions prepared in advance. Reshoots from new scope are billed separately.",
  },
  {
    title: "Revisions & delivery rhythm",
    detail:
      "Two consolidated revision rounds per monthly batch. First batch targets seven working days after completed shoot and approved inputs. Unused monthly allowances do not accumulate indefinitely.",
  },
];

export const PURCHASING_RULES: string[] = [
  "Agency fee, supplier price, logistics and contingency are quoted separately.",
  "Client printing or interior production is never funded from monthly retainer fees.",
  "Agreed production advances and written approval on samples, dimensions, quantities and material are confirmed before purchase orders.",
  "Customer service and medical replies remain with the hospital unless separately contracted.",
];

export const PRICING_FAQS: PricingFaq[] = [
  {
    question: "Will the plan be tailored to our hospital?",
    answer:
      "Yes. The production allowance is defined, while the positioning, audience, topics and calendar are built around your hospital's priorities.",
  },
  {
    question: "How much time will our doctors need to give?",
    answer:
      "We prepare topics and group filming into agreed sessions. Your authorised clinical reviewers still confirm medical facts, with required time agreed during planning.",
  },
  {
    question: "Do the monthly plans include ads or SEO?",
    answer:
      "They include the listed communication and production scope. Paid ad management, media spend and ongoing SEO require a separate brief and budget.",
  },
  {
    question: "Can you coordinate print, uniforms, interiors and events?",
    answer:
      "Yes, where the project scope and specialist delivery are agreed. Third-party printing, fabrication, events and technical interiors are quoted separately from monthly communication.",
  },
  {
    question: "Do you guarantee patient numbers or media coverage?",
    answer:
      "We agree measurable communication goals and report available evidence. Patient numbers depend on clinical demand, capacity and enquiry handling; earned media decisions remain with publishers.",
  },
  {
    question: "Can we start with a project before a monthly plan?",
    answer:
      "Yes. A Clarity Review, film, website or brand foundation project can be the first step before beginning an ongoing monthly partnership.",
  },
  {
    question: "Who owns the accounts and work?",
    answer:
      "Your organisation retains ownership of its domain and platform accounts. Usage rights, artwork, footage, source files and handover terms are set out in the agreement.",
  },
  {
    question: "Do you work outside Bengaluru and Kalaburagi, or internationally?",
    answer:
      "The listed filming allowance applies to Bengaluru or a scheduled Kalaburagi circuit at one location; other travel is quoted before booking. We also welcome remote brand and editing briefs.",
  },
];
