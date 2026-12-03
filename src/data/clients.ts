import generatedImages from "./client-images.generated.json";
import altOverrides from "./client-image-alts.json";

export const SERVICE_TAG_TAXONOMY = [
  "Logo and Brand Identity",
  "Hospital Building Branding",
  "Hoardings and Outdoor",
  "Brochures, Flyers and Posters",
  "Corporate Stationery",
  "Ambulance Branding",
  "Social Media Creatives",
  "Packaging Design",
  "In-Hospital Branding and Standees",
] as const;

export type ServiceTag = (typeof SERVICE_TAG_TAXONOMY)[number];

export const GALLERY_CATEGORY_LABELS = {
  logo: "Logo Design",
  "brand-kit": "Brand Kit",
  "building-branding": "Hospital Building Branding",
  hoarding: "Hoardings & Outdoor",
  flyer: "Flyers",
  brochure: "Brochures",
  "file-design": "Patient File Design",
  stationery: "Corporate Stationery",
  ambulance: "Ambulance Branding",
  social: "Social Media Creatives",
  carousel: "Social Media Carousels",
  poster: "Posters",
  standee: "Standees",
  banner: "Banners",
  packaging: "Packaging Design",
  invitation: "Invitation Design",
  internal: "In-Hospital Creatives",
} as const;

export type GalleryCategory = keyof typeof GALLERY_CATEGORY_LABELS;

export interface ClientResult {
  label: string;
  value: string;
}

export interface ClientGalleryItem {
  id: string;
  src: string;
  srcset: string;
  alt: string;
  category: GalleryCategory;
  categoryLabel: string;
  width: number;
  height: number;
}

export interface ClientHeroAsset {
  src: string;
  srcset: string;
  width: number;
  height: number;
  alt: string;
}

interface GeneratedImageRecord {
  hero?: {
    src: string;
    srcset: string;
    width: number;
    height: number;
  } | null;
  logo?: string | null;
  ogImage?: string | null;
  dominantColours?: string[];
  gallery?: {
    id: string;
    src: string;
    srcset: string;
    category: GalleryCategory;
    width: number;
    height: number;
  }[];
}

export interface Client {
  slug: string;
  name: string;
  location: string;
  focus: string;
  order: number;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  cardSummary: string;
  brief: string;
  whatWeDid: string;
  deliverables: string[];
  serviceTags: ServiceTag[];
  brandColours: string[];
  outcome: string;
  results: ClientResult[];
  keywords: string[];
  heroAlt: string;
  gallery: ClientGalleryItem[];
  heroImage: ClientHeroAsset | null;
  ogImage: string;
  logo?: string;
  draft?: boolean;
  mentionsKannada?: boolean;
  legacySlugs?: string[];
}

export const WORK_INDEX_SEO = {
  title: "Our Work: Hospital & Healthcare Branding Portfolio | Oworks",
  description:
    "Logos, hoardings, stationery, ambulance branding and social media creatives by Oworks Marketing Tech for 14 healthcare brands across Karnataka and Kerala.",
};

const generatedMap = generatedImages as Record<string, GeneratedImageRecord>;
const customAlts = altOverrides as Record<string, string>;

function hydrateClientMedia(raw: Omit<Client, "heroImage" | "gallery" | "ogImage" | "brandColours"> & { brandColours: string[] }): Client {
  const gen = generatedMap[raw.slug];
  const hero = gen?.hero
    ? {
        src: gen.hero.src,
        srcset: gen.hero.srcset,
        width: gen.hero.width,
        height: gen.hero.height,
        alt: raw.heroAlt,
      }
    : null;

  const gallery: ClientGalleryItem[] = (gen?.gallery ?? []).map((item) => {
    const categoryLabel = GALLERY_CATEGORY_LABELS[item.category] ?? item.category;
    const defaultAlt = `${raw.name} ${categoryLabel} designed by Oworks`;
    return {
      id: item.id,
      src: item.src,
      srcset: item.srcset,
      alt: customAlts[`${raw.slug}/${item.id}`] ?? customAlts[item.src] ?? defaultAlt,
      category: item.category,
      categoryLabel,
      width: item.width,
      height: item.height,
    };
  });

  const brandColours =
    raw.brandColours.length > 0
      ? raw.brandColours
      : gen?.dominantColours && gen.dominantColours.length > 0
        ? gen.dominantColours
        : [];

  return {
    ...raw,
    logo: gen?.logo ?? raw.logo,
    brandColours,
    heroImage: hero,
    gallery,
    ogImage: gen?.ogImage ?? `/images/clients/${raw.slug}/og.jpg`,
  };
}

const RAW_CLIENTS: Array<
  Omit<Client, "heroImage" | "gallery" | "ogImage" | "brandColours"> & { brandColours: string[] }
> = [
  {
    slug: "shree-aaraike-hospital",
    legacySlugs: ["shree-aaraike"],
    order: 1,
    name: "Shree Aaraike Hospital",
    location: "Kalaburagi, Karnataka",
    focus: "Gastro and liver care hospital",
    seoTitle: "Shree Aaraike Hospital Branding & Launch Creatives | Oworks",
    metaDescription:
      "How Oworks designed the logo, hoardings, flyers, stationery and ambulance branding for Shree Aaraike Hospital, a gastro and liver care hospital in Kalaburagi.",
    h1: "Shree Aaraike Hospital: A Warm, Trusted Brand for a Gastro and Liver Care Launch",
    cardSummary:
      "Brand identity and opening campaign for a gastro and liver care hospital in Kalaburagi.",
    brief:
      "Shree Aaraike Hospital was getting ready to open in Kalaburagi and needed an identity that felt warm, medical and trustworthy from the very first hoarding.",
    whatWeDid:
      "We designed the logo and a deep red and soft peach palette, then built the opening around it: coming-soon and opening-announcement hoardings, English and Kannada flyers, doctor profile cards, hospital facilities and services creatives, and social media posts that built up to the opening ceremony. The same system carried into the patient file and stationery, doctor visiting cards and the livery of a 24/7 ambulance.",
    deliverables: [
      "Logo design",
      "Internal creatives for services and facilities",
      "Hoardings",
      "Flyers in English and Kannada",
      "Corporate stationery including patient file and visiting cards",
      "Ambulance branding",
      "Social media posts",
    ],
    serviceTags: [
      "Logo and Brand Identity",
      "In-Hospital Branding and Standees",
      "Hoardings and Outdoor",
      "Brochures, Flyers and Posters",
      "Corporate Stationery",
      "Ambulance Branding",
      "Social Media Creatives",
    ],
    brandColours: ["#941D1E", "#EFBB89"],
    outcome:
      "The hospital opened with one recognisable look on the street, on paper and on the road: hoardings, flyers, doctor cards, stationery and the ambulance all carried the same mark, palette and tone.",
    results: [],
    keywords: [
      "Shree Aaraike Hospital",
      "hospital branding Kalaburagi",
      "hospital opening campaign design",
      "ambulance branding design",
    ],
    heroAlt:
      "Shree Aaraike Hospital hoarding designed by Oworks, showing the hospital building and the specialist care message",
    logo: "/logos/Shree Aaraike Hospital logo.png",
    mentionsKannada: true,
  },
  {
    slug: "adarsh-hospital",
    order: 2,
    name: "Adarsh Hospital",
    location: "Kalaburagi, Karnataka",
    focus: "Institute for robotic surgery, orthopaedics and neurology",
    seoTitle: "Adarsh Hospital Robotic Surgery Launch Campaign | Oworks",
    metaDescription:
      "Hoardings, posters, invitation and brand design Oworks created to launch robotic joint replacement and neurology care at Adarsh Hospital, Kalaburagi.",
    h1: "Adarsh Hospital: Launching Robotic Surgery in Kalaburagi",
    cardSummary:
      "Launch campaign for robotic joint replacement and neurology care at a Kalaburagi hospital.",
    brief:
      "Adarsh Hospital was introducing an advanced robotic surgical system, announced as a first for Kalyana Karnataka, and needed clear launch communication for its orthopaedic and neurology care.",
    whatWeDid:
      'We designed the logo lock-up around the descriptor "Institute for Robotic Surgery" in red and charcoal. The launch then ran across hoardings announcing the system and its launch date, patient-focused posters on knee replacement and stroke care, the hospital file and brochure, an invitation for the inauguration of the robotic joint replacement facility, and social media posts on orthopaedic and neurological care.',
    deliverables: [
      "Logo design",
      "File and brochure design",
      "Hoardings",
      "Posters",
      "Invitation design",
      "Social media posts",
    ],
    serviceTags: [
      "Logo and Brand Identity",
      "Brochures, Flyers and Posters",
      "Hoardings and Outdoor",
      "Social Media Creatives",
    ],
    brandColours: ["#CE2E29", "#433E3D"],
    outcome:
      'The campaign spoke in plain, patient-first language, such as "Walk again, without pain", and kept that voice consistent from outdoor hoardings to posters, invitation and social media.',
    results: [],
    keywords: [
      "Adarsh Hospital",
      "hospital hoarding design",
      "hospital launch campaign Kalaburagi",
      "robotic surgery campaign design",
    ],
    heroAlt:
      "Adarsh Hospital hoarding announcing the arrival of robotic surgery in Kalaburagi, designed by Oworks",
    logo: "/logos/Adarsh Hospital.png",
    mentionsKannada: false,
  },
  {
    slug: "sadbhava-hospital",
    legacySlugs: ["sadbhava"],
    order: 3,
    name: "Sadbhava Hospital",
    location: "Kalaburagi, Karnataka",
    focus: "Multi-speciality hospital",
    seoTitle: "Sadbhava Hospital Building Branding & Design | Oworks",
    metaDescription:
      "Oworks designed Sadbhava Hospital's logo, facade and entrance panels, wall graphics, brochure and hoardings so the building and the brand speak as one.",
    h1: "Sadbhava Hospital: One Brand From the Facade to the Physiotherapy Room",
    cardSummary:
      "Logo and full building branding for a multi-speciality hospital in Kalaburagi.",
    brief:
      "Sadbhava Hospital wanted its building, not only its printed material, to carry a friendly and reassuring brand.",
    whatWeDid:
      'After designing the blue and teal logo, we took the brand into and around the building: facade panels, an entrance panel reading "Transformation Begins Here", a wall graphic of recovery-themed messages, graphics for specialisation rooms and signage for the physiotherapy centre. Beyond the building we designed a tri-fold brochure, hoardings on cancer care and surgery, festival and awareness-day social media posts, and the corporate stationery set.',
    deliverables: [
      "Logo design",
      "Hospital building branding (external branding, entrance panel, wall graphic, specialisation rooms, physiotherapy centre)",
      "Hoardings",
      "Brochure",
      "Social media posts",
      "Corporate stationery",
    ],
    serviceTags: [
      "Logo and Brand Identity",
      "Hospital Building Branding",
      "Hoardings and Outdoor",
      "Brochures, Flyers and Posters",
      "Social Media Creatives",
      "Corporate Stationery",
    ],
    brandColours: ["#0080C6", "#00B9AD"],
    outcome:
      "Patients meet the same visual language from the facade to the physiotherapy room to the street hoarding, so a multi-speciality building feels like one connected, reassuring place.",
    results: [],
    keywords: [
      "Sadbhava Hospital",
      "hospital building branding",
      "hospital signage design",
      "hospital brochure design",
    ],
    heroAlt:
      "Sadbhava Hospital building in Kalaburagi with facade branding designed by Oworks",
    logo: "/logos/Sadbhava Hospital logo.png",
    mentionsKannada: false,
  },
  {
    slug: "bilva-hospital",
    order: 4,
    name: "Bilva Hospital",
    location: "Kalaburagi, Karnataka",
    focus: "Multi-speciality hospital with stroke, orthopaedic and cardiac services",
    seoTitle: "Bilva Hospital Logo, Packaging & Print Design | Oworks",
    metaDescription:
      "A bilingual hospital logo, patient file, festive packaging, hoardings and screening-camp flyers: the brand system Oworks built for Bilva Hospital, Kalaburagi.",
    h1: "Bilva Hospital: A Bilingual Brand for Care and Community Outreach",
    cardSummary:
      "Bilingual logo, packaging, hoardings and camp flyers for a Kalaburagi hospital.",
    brief:
      "Bilva Hospital needed a logo that worked in English and Kannada, plus materials for both patient care and community outreach.",
    whatWeDid:
      "We designed a leaf-themed B monogram with a bilingual wordmark in blue and green, then applied it to the hospital file, festive packaging such as Diwali gift boxes, hoardings on stroke recovery and orthopaedic care, and flyers for a cardiac screening camp with dates and doctor details laid out for quick reading.",
    deliverables: [
      "Logo design with Kannada wordmark",
      "File design",
      "Packaging design",
      "Hoardings",
      "Flyers",
    ],
    serviceTags: [
      "Logo and Brand Identity",
      "Brochures, Flyers and Posters",
      "Packaging Design",
      "Hoardings and Outdoor",
    ],
    brandColours: ["#3AA9C8", "#5BBD72"],
    outcome:
      "One bilingual identity now carries clinical communication, festive gifting and screening-camp promotion, so each touchpoint reads as Bilva Hospital at a glance.",
    results: [],
    keywords: [
      "Bilva Hospital",
      "hospital logo design Kalaburagi",
      "hospital packaging design",
      "bilingual hospital branding",
    ],
    heroAlt:
      "Bilva Hospital hoarding on stroke recovery and orthopaedic care, designed by Oworks",
    logo: "/logos/bilva hospital logo.png",
    mentionsKannada: true,
  },
  {
    slug: "brain-and-minds-hospital",
    legacySlugs: ["brain-and-mind"],
    order: 5,
    name: "Brain and Minds Hospital",
    location: "Kalaburagi, Karnataka",
    focus: "Neurology and mental health care",
    seoTitle: "Brain and Minds Hospital Brand Kit & Stationery | Oworks",
    metaDescription:
      "Oworks created the logo, brand kit, visiting cards, prescription pad and awareness posters for Brain and Minds Hospital, Kalaburagi.",
    h1: "Brain and Minds Hospital: A Calm, Credible Identity for Neuro and Mental Health Care",
    cardSummary:
      "Logo, brand kit and stationery for a neurology and mental health hospital in Kalaburagi.",
    brief:
      "Brain and Minds Hospital needed a calm, credible identity for sensitive neurological and mental health care.",
    whatWeDid:
      "We created a line-drawn brain mark and a full brand kit covering colour, type and usage, then applied it to business cards, a prescription pad, the patient file and awareness posters on neurological conditions and child and adolescent health.",
    deliverables: [
      "Logo and brand kit",
      "Corporate stationery (business card, prescription pad)",
      "File design",
      "Posters",
    ],
    serviceTags: [
      "Logo and Brand Identity",
      "Corporate Stationery",
      "Brochures, Flyers and Posters",
    ],
    brandColours: [],
    outcome:
      "The brand kit lets every later item, from a visiting card to a poster, be produced in the same calm, consistent style.",
    results: [],
    keywords: [
      "Brain and Minds Hospital",
      "hospital brand kit",
      "prescription pad design",
      "medical visiting card design",
    ],
    heroAlt: "Brain and Minds Hospital business card designed by Oworks",
    logo: "/logos/brain and mind logo.png",
    mentionsKannada: false,
  },
  {
    slug: "brainix",
    order: 6,
    name: "Brainix",
    location: "Kalaburagi, Karnataka",
    focus: "Child development centre",
    seoTitle: "Brainix Child Development Centre Posters & Brochure | Oworks",
    metaDescription:
      "Parent-friendly posters and a tri-fold brochure designed by Oworks for Brainix, a child development centre in Kalaburagi.",
    h1: "Brainix: Making Child Development Easy for Parents to Understand",
    cardSummary:
      "Posters and a brochure that explain child development in plain language.",
    brief:
      "Brainix needed to explain child development to parents in a way that feels friendly, not clinical.",
    whatWeDid:
      "We designed colourful, parent-friendly posters that turn developmental concerns into short, plain-language messages, and a tri-fold brochure setting out the centre's services and facilities.",
    deliverables: ["Posters", "Brochure"],
    serviceTags: ["Brochures, Flyers and Posters"],
    brandColours: [],
    outcome:
      "Complex child development topics became friendly pieces that parents can take in at a glance.",
    results: [],
    keywords: [
      "Brainix",
      "child development centre branding",
      "healthcare poster design",
      "hospital brochure design",
    ],
    heroAlt: "Brainix tri-fold brochure designed by Oworks",
    logo: "/logos/brainix logo.png",
    mentionsKannada: false,
  },
  {
    slug: "kamareddy-hospital",
    order: 7,
    name: "Kamareddy Hospital",
    location: "Kalaburagi, Karnataka",
    focus: "Orthopaedic and trauma care hospital",
    seoTitle: "Kamareddy Hospital Hoardings & Brand Identity | Oworks",
    metaDescription:
      "Brand kit, railway station and airport hoardings, posters and packaging Oworks designed for Kamareddy Hospital, an orthopaedic care hospital in Kalaburagi.",
    h1: "Kamareddy Hospital: Putting Trauma Care Where Travellers Can See It",
    cardSummary:
      "Brand kit plus railway station and airport hoardings for an orthopaedic hospital.",
    brief:
      "Kamareddy Hospital, focused on orthopaedic and trauma care, wanted to be seen by people arriving in Kalaburagi, not only by those already nearby.",
    whatWeDid:
      "We designed a tree-themed logo with a Kannada wordmark and a brand kit in green and terracotta. We then took the message to where travellers wait, with railway station and airport hoardings on 24x7 trauma care, and produced in-hospital posters on joint care, active ageing and sports-injury prevention, festive packaging and orthopaedic service posters.",
    deliverables: [
      "Logo and brand kit",
      "Internal posters",
      "Railway station hoardings",
      "Airport hoardings",
      "Packaging design",
      "Posters",
    ],
    serviceTags: [
      "Logo and Brand Identity",
      "In-Hospital Branding and Standees",
      "Hoardings and Outdoor",
      "Packaging Design",
      "Brochures, Flyers and Posters",
    ],
    brandColours: [],
    outcome:
      "Placement matched the audience: emergency-care messaging was designed for transport hubs, while in-hospital posters spoke to everyday joint health, all in one recognisable brand.",
    results: [],
    keywords: [
      "Kamareddy Hospital",
      "airport hoarding design",
      "railway station hoarding design",
      "orthopaedic hospital branding",
    ],
    heroAlt:
      "Kamareddy Hospital 24x7 trauma care hoardings designed by Oworks",
    logo: "/logos/Kamareddy Hospital logo.png",
    mentionsKannada: true,
  },
  {
    slug: "arka-diagnostic-and-scanning-centre",
    order: 8,
    name: "Arka Diagnostic and Scanning Centre",
    location: "Kalaburagi, Karnataka",
    focus: "Diagnostic and scanning centre",
    seoTitle: "Arka Diagnostic Centre Logo & Social Media Design | Oworks",
    metaDescription:
      "Logo, awareness posts, banners and in-centre branding Oworks designed for Arka Diagnostic and Scanning Centre in Kalaburagi.",
    h1: "Arka Diagnostic and Scanning Centre: A Friendly Face for Diagnostics",
    cardSummary:
      "Logo, social media, banners and in-centre branding for a diagnostic centre.",
    brief:
      "Arka Diagnostic and Scanning Centre needed a friendly visual language for services that patients find hard to picture.",
    whatWeDid:
      "We designed a dotted-circle logo in blue, magenta and violet, then used it for social media posts on diagnostic awareness, including regular check-ups and hormonal health, banners promoting accurate, precise diagnostics, and in-centre branding with English and Kannada service displays.",
    deliverables: [
      "Logo design",
      "Social media posts",
      "Banners",
      "Internal branding and posters",
    ],
    serviceTags: [
      "Logo and Brand Identity",
      "Social Media Creatives",
      "Hoardings and Outdoor",
      "In-Hospital Branding and Standees",
    ],
    brandColours: ["#57AFE2", "#B14198", "#7764AB"],
    outcome:
      "Scans and tests now come across as approachable, with one look across social media, banners and the centre's interior.",
    results: [],
    keywords: [
      "Arka Diagnostic and Scanning Centre",
      "diagnostic centre branding",
      "diagnostic centre social media",
      "healthcare banner design",
    ],
    heroAlt:
      "Arka Diagnostic and Scanning Centre banners designed by Oworks",
    mentionsKannada: true,
  },
  {
    slug: "gurusharan-arthritis-and-rheumatology-clinic",
    order: 9,
    name: "Gurusharan Arthritis and Rheumatology Clinic",
    location: "Kalaburagi, Karnataka",
    focus: "Arthritis and rheumatology clinic",
    seoTitle: "Gurusharan Arthritis Clinic Social Media Carousels | Oworks",
    metaDescription:
      "Educational social media posts and step-by-step carousels Oworks created for Gurusharan Arthritis and Rheumatology Clinic in Kalaburagi.",
    h1: "Gurusharan Arthritis and Rheumatology Clinic: Explaining Joint Health, One Swipe at a Time",
    cardSummary:
      "Educational social posts and carousels on arthritis and joint health.",
    brief:
      "Gurusharan Arthritis and Rheumatology Clinic wanted patients to understand joint conditions before they walk in.",
    whatWeDid:
      "We designed awareness-day posts for occasions such as National Osteoarthritis Day and World Osteoporosis Day, symptom explainers, and step-by-step carousels such as the stages of rheumatoid arthritis.",
    deliverables: ["Social media posts", "Carousels"],
    serviceTags: ["Social Media Creatives"],
    brandColours: [],
    outcome:
      "A steady, educational social presence in which complex conditions are explained one swipe at a time.",
    results: [],
    keywords: [
      "Gurusharan Arthritis and Rheumatology Clinic",
      "clinic social media carousels",
      "healthcare social media design",
    ],
    heroAlt:
      "Gurusharan Arthritis and Rheumatology Clinic awareness posts designed by Oworks",
    mentionsKannada: false,
  },
  {
    slug: "basaveshwar-hospital",
    order: 10,
    name: "Basaveshwar Hospital",
    location: "Kalaburagi, Karnataka",
    focus: "Hospital with community and school health programmes",
    seoTitle: "Basaveshwar Hospital Standees, Hoardings & Branding | Oworks",
    metaDescription:
      "Social media posts, standees, health cards, ambulance branding and bilingual hoardings Oworks designed for Basaveshwar Hospital, Kalaburagi.",
    h1: "Basaveshwar Hospital: Branding Doctors, Health Camps and Ambulances as One",
    cardSummary:
      "Social media, standees, ambulance branding and bilingual hoardings for a Kalaburagi hospital.",
    brief:
      "Basaveshwar Hospital needed its doctors, community programmes and vehicles to look like one hospital.",
    whatWeDid:
      "We designed doctor introduction cards and a hiring creative for social media, standees for a school health programme, branding items such as health cards and health-camp stationery, ambulance livery, and English and Kannada hoardings for a free health check-up for school students.",
    deliverables: [
      "Social media posts",
      "Standees",
      "Branding items",
      "Ambulance branding",
      "Hoardings",
    ],
    serviceTags: [
      "Social Media Creatives",
      "In-Hospital Branding and Standees",
      "Ambulance Branding",
      "Hoardings and Outdoor",
    ],
    brandColours: [],
    outcome:
      "Doctors, outreach camps, stationery and ambulances now share one identity, and bilingual hoardings speak to the local community in its own language.",
    results: [],
    keywords: [
      "Basaveshwar Hospital",
      "ambulance branding design",
      "hospital standee design",
      "health camp hoarding",
    ],
    heroAlt:
      "Basaveshwar Hospital ambulance branding designed by Oworks",
    logo: "/logos/Basaveshwar hospital logo.png",
    mentionsKannada: true,
  },
  {
    slug: "heartcare-clinic",
    order: 11,
    name: "Heartcare Clinic",
    location: "Bengaluru, Karnataka",
    focus: "Cardiology clinic",
    seoTitle: "Heartcare Clinic Stationery & Banner Design | Oworks",
    metaDescription:
      "Letterhead, visiting cards and English-Kannada banners Oworks designed for Heartcare Clinic, a cardiology clinic in Bengaluru.",
    h1: "Heartcare Clinic: Stationery and Banners for a Bengaluru Cardiology Clinic",
    cardSummary:
      "Stationery and bilingual banners for a cardiology clinic in Bengaluru.",
    brief:
      "Heartcare Clinic, a cardiology clinic in Bengaluru, needed professional stationery and clear signage in both English and Kannada.",
    whatWeDid:
      "We designed the letterhead and business cards in the clinic's orange and magenta palette, and bilingual banners and a facilities panel that make the clinic's services easy to read from the street.",
    deliverables: [
      "Corporate stationery (letterhead, business cards)",
      "Banners",
    ],
    serviceTags: ["Corporate Stationery", "Hoardings and Outdoor"],
    brandColours: [],
    outcome:
      "The clinic's printed material and street-facing banners match, in both languages.",
    results: [],
    keywords: [
      "Heartcare Clinic",
      "clinic stationery design",
      "Kannada English banner design",
      "cardiology clinic branding",
    ],
    heroAlt:
      "Heartcare Clinic letterhead and business cards designed by Oworks",
    mentionsKannada: true,
  },
  {
    slug: "janani-hospital",
    order: 12,
    name: "Janani Hospital",
    location: "Sindhanur, Karnataka",
    focus: "Hospital",
    seoTitle: "Janani Hospital Social Media Creatives | Oworks",
    metaDescription:
      "A series of health awareness-day social media posts designed by Oworks for Janani Hospital in Sindhanur, Karnataka.",
    h1: "Janani Hospital: A Steady Stream of Health Awareness Posts",
    cardSummary:
      "A series of health awareness-day social posts for a hospital in Sindhanur.",
    brief:
      "Janani Hospital in Sindhanur wanted a regular, friendly presence on social media.",
    whatWeDid:
      "We designed a series of social media posts built around health awareness days such as Doctors' Day, Father's Day, World Blood Donor Day, World Environment Day and Yoga Day, alongside simple health tips for families.",
    deliverables: ["Social media posts"],
    serviceTags: ["Social Media Creatives"],
    brandColours: [],
    outcome:
      "A consistent visual style makes every post instantly recognisable as Janani Hospital.",
    results: [],
    keywords: [
      "Janani Hospital",
      "hospital social media posts",
      "health awareness day posts",
    ],
    heroAlt:
      "Janani Hospital health awareness social media posts designed by Oworks",
    logo: "/logos/javani hospital logo.webp",
    mentionsKannada: false,
  },
  {
    slug: "shankars-eye-hospital",
    order: 13,
    name: "Shankar's Eye Hospital",
    location: "Kerala",
    focus: "Eye hospital",
    seoTitle: "Shankar's Eye Hospital Awareness Creatives | Oworks",
    metaDescription:
      "Cataract surgery, glaucoma and eye check-up creatives Oworks designed for Shankar's Eye Hospital in Kerala.",
    h1: "Shankar's Eye Hospital: Clear Communication About Eye Care",
    cardSummary:
      "Internal communication creatives on cataract, glaucoma and eye check-ups.",
    brief:
      "Shankar's Eye Hospital needed clear, reassuring communication about eye care.",
    whatWeDid:
      "We designed internal communication creatives on cataract surgery, glaucoma, vision correction and regular eye check-ups, using photography-led layouts and simple headlines.",
    deliverables: ["Internal communication creatives"],
    serviceTags: ["In-Hospital Branding and Standees"],
    brandColours: [],
    outcome:
      "Specialist eye-care topics are presented in a clear, calm, consistent style that patients can follow.",
    results: [],
    keywords: [
      "Shankar's Eye Hospital",
      "eye hospital creatives",
      "ophthalmology awareness posters",
    ],
    heroAlt:
      "Shankar's Eye Hospital cataract surgery and eye care creatives designed by Oworks",
    mentionsKannada: false,
  },
  {
    slug: "atharva-chest-hospital",
    order: 14,
    name: "Atharva Chest Hospital",
    location: "Kalaburagi, Karnataka",
    focus: "Chest and respiratory care hospital",
    seoTitle: "Atharva Chest Hospital Stationery & Posters | Oworks",
    metaDescription:
      "Corporate stationery and respiratory health awareness posters, in English and Kannada, designed by Oworks for Atharva Chest Hospital, Kalaburagi.",
    h1: "Atharva Chest Hospital: Stationery and Posters for Respiratory Care",
    cardSummary:
      "Stationery and bilingual respiratory health posters for a chest hospital.",
    brief:
      "Atharva Chest Hospital needed stationery and patient education posters for respiratory conditions.",
    whatWeDid:
      "We designed a corporate stationery set and a series of illustrated posters on respiratory conditions such as allergic rhinitis and obstructive sleep apnoea, produced in English and Kannada.",
    deliverables: ["Corporate stationery", "Posters"],
    serviceTags: ["Corporate Stationery", "Brochures, Flyers and Posters"],
    brandColours: [],
    outcome:
      "Respiratory topics are explained through a friendly, illustrated series that patients can read in either language.",
    results: [],
    keywords: [
      "Atharva Chest Hospital",
      "hospital stationery design",
      "respiratory health posters",
      "bilingual healthcare posters",
    ],
    heroAlt:
      "Atharva Chest Hospital stationery set designed by Oworks",
    logo: "/logos/Atharva Chest Hospital logo.webp",
    mentionsKannada: true,
  },
];

export const DRAFT_CLIENTS: Client[] = [
  hydrateClientMedia({
    slug: "bilva-wellness",
    order: 99,
    draft: true,
    name: "Bilva Wellness",
    location: "Bengaluru, Karnataka",
    focus: "Archived demo entry",
    seoTitle: "Bilva Wellness | Oworks",
    metaDescription:
      "Archived placeholder entry excluded from the active healthcare branding portfolio on Oworks.",
    h1: "Bilva Wellness",
    cardSummary: "Archived demo entry excluded from index.",
    brief: "Archived demo entry excluded from index.",
    whatWeDid: "Archived demo entry excluded from index.",
    deliverables: [],
    serviceTags: [],
    brandColours: [],
    outcome: "Excluded from active portfolio and sitemap.",
    results: [],
    keywords: [],
    heroAlt: "Bilva Wellness",
    logo: "/logos/bilva wellness logo.png",
    mentionsKannada: false,
  }),
];

export const CLIENTS: Client[] = RAW_CLIENTS.map(hydrateClientMedia).sort(
  (a, b) => a.order - b.order
);

export const ALL_CLIENT_ENTRIES: Client[] = [...CLIENTS, ...DRAFT_CLIENTS];

export const clientRoutes: string[] = CLIENTS.map((c) => `/work/${c.slug}`);

export function getClient(slug?: string): Client | undefined {
  if (!slug) return undefined;
  const clean = slug.toLowerCase().trim();
  return ALL_CLIENT_ENTRIES.find((c) => c.slug === clean);
}

export function getRelated(slug: string, count = 3): Client[] {
  const current = getClient(slug);
  if (!current) return CLIENTS.slice(0, count);

  const currentTags = new Set(current.serviceTags);
  return CLIENTS.filter((c) => c.slug !== current.slug)
    .map((candidate) => {
      const overlap = candidate.serviceTags.filter((tag) => currentTags.has(tag)).length;
      return { candidate, overlap };
    })
    .sort((a, b) => {
      if (b.overlap !== a.overlap) return b.overlap - a.overlap;
      return a.candidate.order - b.candidate.order;
    })
    .slice(0, count)
    .map((entry) => entry.candidate);
}
