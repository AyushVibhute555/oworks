export interface Service {
  slug: string;
  category: string;
  name: string;
  heading: string;
  intro: string;
  image: string;
  imageAlt: string;
  sections?: { heading: string; body: string }[];
  scopeList?: string[];
  projectLine?: string;
  faq?: { question: string; answer: string }[];
  actionLabel?: string;
  relatedLink?: { label: string; url: string };
  processHeading?: string;
  process?: string | string[] | { title: string; text: string }[];
}

export const services: Service[] = [
  {
    slug: "healthcare-communication-partnerships",
    category: "Managed Monthly Function",
    name: "Healthcare Communication Partnerships",
    heading: "Your hospital communication function, managed month after month.",
    intro: "We work as an extended communication team for hospitals that need reliable planning, coordination, field production and consistent execution.",
    image: "/Service/Healthcare Communication Partnerships.jpg",
    imageAlt: "Healthcare communication partnership planning and steady growth visual",
    sections: [
      {
        heading: "What the partnership can include",
        body: "Monthly strategy and calendars; Meta posters, carousels, reels and motion graphics; doctor-led educational scripts; photography and video shoots; Kannada, Hindi and English adaptation; service and facility information; events and camps; publishing coordination; reporting and approval records. Website, brochure, signage and internal communication support can be included within an agreed scope."
      },
      {
        heading: "Factual accuracy & patient dignity",
        body: "We define the purpose, verify medical and institutional facts with the hospital team, review claims and privacy considerations, obtain named approval and preserve the approved version. Our creative review does not replace medical or legal advice."
      }
    ],
    processHeading: "How the month works",
    process: [
      { title: "Agree priorities", text: "Align with leadership on clinical goals and messaging focus." },
      { title: "Plan the calendar", text: "Define topics, doctor participation and multi-channel schedule." },
      { title: "Verify facts", text: "Confirm medical accuracy, patient dignity and privacy considerations." },
      { title: "Produce content", text: "On-site shoots, reels, design, motion and regional translation." },
      { title: "Obtain approval", text: "Publish only with documented, named approval records." },
      { title: "Review & improve", text: "Monthly review, reporting and performance refinement." }
    ],
    scopeList: [
      "Monthly strategy and calendars",
      "Meta creatives, reels and motion graphics",
      "Doctor-led educational scripts",
      "Photography and video shoots",
      "Kannada, Hindi and English adaptation",
      "Service and facility information",
      "Events, health days and camps",
      "Publishing coordination and reporting"
    ],
    projectLine: "Plan the communication around your hospital's priorities. Defined monthly scopes tailored to your clinical structure.",
    actionLabel: "Discuss a monthly partnership",
    relatedLink: { label: "Explore Brand and Launch Systems", url: "/services/brand-and-launch-systems" }
  },
  {
    slug: "brand-and-launch-systems",
    category: "Identity & Launch",
    name: "Brand and Launch Systems",
    heading: "Give the organisation a position it can grow into.",
    intro: "We help new and evolving organisations define what they stand for, how they should be understood and how their identity should work across important touchpoints.",
    image: "/Service/Brand and Launch Systems.jpg",
    imageAlt: "Connected brand and healthcare launch systems across touchpoints",
    sections: [
      {
        heading: "What we build",
        body: "Research; positioning; naming; brand architecture; messaging; visual identity; launch communication; guidelines and templates."
      },
      {
        heading: "Connected across touchpoints",
        body: "For healthcare launches, we connect the identity across departments, doctor profiles, patient information, websites, signage, uniforms, forms and community communication."
      }
    ],
    scopeList: [
      "Brand research and positioning",
      "Naming and brand architecture",
      "Messaging and tone of voice",
      "Visual identity systems",
      "Brand guidelines and templates",
      "Launch campaigns and rollouts",
      "Departmental & collateral design"
    ],
    projectLine: "Comprehensive positioning, identity and rollout scoped around your organisation's milestones.",
    actionLabel: "Discuss a brand or launch",
    relatedLink: { label: "Explore Films and Documentaries", url: "/services/films-and-documentaries" }
  },
  {
    slug: "films-and-documentaries",
    category: "Film & Video",
    name: "Films and Documentaries",
    heading: "Stories worth staying with.",
    intro: "Oworks creates research-led documentary and institutional films for organisations, founders, communities and ideas. We manage discovery, narrative development, production, post-production and delivery.",
    image: "/Service/Films and Documentaries.png",
    imageAlt: "Documentary production camera rig and editing workstation in studio",
    sections: [
      {
        heading: "What we make",
        body: "Institutional documentaries; founder and legacy films; healthcare and public-interest stories; corporate and industrial films; technology stories; CSR and social-impact documentaries; architecture films; culture and employer films."
      }
    ],
    processHeading: "Our documentary process",
    process: [
      { title: "Discover", text: "Discover the subject, historical context and audience." },
      { title: "Develop", text: "Develop the narrative arc and visual approach." },
      { title: "Plan & film", text: "Plan and film interviews, people and working environments." },
      { title: "Shape", text: "Shape the edit, sound design, colour grading and motion." },
      { title: "Deliver", text: "Deliver the main film and agreed version cutdowns." }
    ],
    scopeList: [
      "Institutional documentaries",
      "Founder and legacy films",
      "Healthcare and public-interest stories",
      "Corporate and industrial films",
      "Technology and innovation stories",
      "CSR and social-impact documentaries",
      "Architecture and environment films"
    ],
    projectLine: "Films planned with research, attention and cinematic craft. Load full films on demand.",
    actionLabel: "Commission a film",
    relatedLink: { label: "Watch our selected films", url: "/films" }
  },
  {
    slug: "digital-and-content-systems",
    category: "Web & Platforms",
    name: "Digital and Content Systems",
    heading: "Make important information easier to find and understand.",
    intro: "We design websites and content systems for organisations whose expertise, services and stories are difficult to navigate.",
    image: "/Service/Digital and Content Systems.jpg",
    imageAlt: "Digital outreach, content architecture and platform visibility visual",
    sections: [
      {
        heading: "What we build",
        body: "Websites; healthcare service architecture; content and asset systems; campaign and launch pages; search visibility foundations; analytics and ongoing improvement."
      },
      {
        heading: "Healthcare accessibility first",
        body: "For healthcare websites, we prioritise clear services, verified doctor credentials, facility details, timings, appointment and emergency access, contact information and useful patient guidance."
      }
    ],
    scopeList: [
      "Website design and development",
      "Healthcare service architecture",
      "Verified doctor credential profiles",
      "Content and asset management systems",
      "Search visibility foundations",
      "Appointment and emergency access routes",
      "Analytics setup and handover"
    ],
    projectLine: "Performance-focused digital platforms engineered for clarity and patient accessibility.",
    actionLabel: "Discuss a digital project",
    relatedLink: { label: "Explore Spaces Signage and Experience", url: "/services/spaces-signage-and-experience" }
  },
  {
    slug: "spaces-signage-and-experience",
    category: "Spatial & Signage",
    name: "Spaces Signage and Experience",
    heading: "The brand becomes real when people enter the space.",
    intro: "Oworks connects identity, communication, signage and physical planning so the organisation feels coherent beyond the screen.",
    image: "/Service/Spaces Signage and Experience.jpg",
    imageAlt: "Environmental signage and glass wall graphic installation inside workspace",
    sections: [
      {
        heading: "What we work on",
        body: "Experience planning; healthcare and commercial interiors; signage and wayfinding; environmental graphics; departmental identity; reception and waiting-area information; uniforms, badges and operational materials."
      },
      {
        heading: "Specialist architectural execution",
        body: "Spatial design and execution are developed with the appropriate architectural, engineering and implementation expertise for each project."
      }
    ],
    scopeList: [
      "Signage and wayfinding systems",
      "Healthcare and commercial interior planning",
      "Departmental identity and zoning",
      "Environmental graphics and wall murals",
      "Reception and waiting-area patient info",
      "Uniforms, badges and operational collateral"
    ],
    projectLine: "Wayfinding and physical experience connecting brand identity directly to user navigation.",
    actionLabel: "Discuss a space or signage project",
    relatedLink: { label: "Discuss your priorities", url: "/contact" }
  }
];
