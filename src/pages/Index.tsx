import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, PlayCircle } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ReactLenis, type LenisRef } from "lenis/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import { Layout } from "@/components/layout/Layout";
import CreativeHero from "@/components/ui/creative-hero";
import { ClientMarquee } from "@/components/shared/ClientMarquee";
import { OptimizedImage } from "@/components/shared/OptimizedImage";
import StickyContentWrapper from "@/components/ui/sticky-content-wrapper";
import StackingCards, { type ProjectData } from "@/components/ui/stacking-card";
import { Seo } from "@/components/seo/Seo";
import { STATIC_PAGE_SEO } from "@/seo/seo.config";
import { getHomeSchema } from "@/seo/schema";

// ─── Animation Variants ──────────────────────────────────────────────
const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const maskRevealVariant = {
  hidden: { y: "120%", opacity: 0, rotate: 2 },
  show: {
    y: "0%",
    opacity: 1,
    rotate: 0,
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
  },
};

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
};

// ─── Data: Section 3 (Vertical Flowing Stacking Cards) ───────────────
const ownerProblemItems: ProjectData[] = [
  {
    number: "01",
    title: "Content planning & doctor-led education.",
    image: "/placeholder.jpg",
    paragraphs: [
      "We work closely with hospitals to plan, script and produce doctor-led education that makes clinical expertise clear.",
      "Meta creatives, reels, motion graphics and patient guidance crafted with dignity and factual accuracy.",
    ],
    link: "/partnerships",
    linkText: "Explore healthcare communication",
    color: "#FFFFFF",
    textColor: "#231F20",
  },
  {
    number: "02",
    title: "Regional communication & on-site production.",
    image: "/placeholder.jpg",
    paragraphs: [
      "Kannada, Hindi and English adaptation designed for genuine regional reach and patient connection.",
      "On-site photography and video shoots carefully coordinated around your clinical team's availability.",
    ],
    link: "/partnerships",
    linkText: "See field production scope",
    color: "#FFFFFF",
    textColor: "#231F20",
  },
  {
    number: "03",
    title: "Documented approvals & patient dignity.",
    image: "/placeholder.jpg",
    paragraphs: [
      "Every communication item is verified with your medical team, respecting patient privacy and claims governance.",
      "A dedicated coordinator keeps deliverables on schedule with clear records, monthly reviews and transparent reporting.",
    ],
    link: "/contact",
    linkText: "Discuss your hospital",
    color: "#FFFFFF",
    textColor: "#231F20",
  },
];

// ─── Data: Section 5 (Capabilities Overview) ─────────────────────────
const serviceItems = [
  {
    heading: "Healthcare Communication Partnerships",
    paragraph: "A managed monthly communication function for hospitals that need continuity, responsiveness and responsible execution.",
    image: "/placeholder.jpg",
    href: "/services/healthcare-communication-partnerships",
    linkText: "Explore capability",
  },
  {
    heading: "Brand and Launch Systems",
    paragraph: "Positioning, identity and launch communication for new and evolving organisations.",
    image: "/placeholder.jpg",
    href: "/services/brand-and-launch-systems",
    linkText: "Explore capability",
  },
  {
    heading: "Films and Documentaries",
    paragraph: "Research-led films for organisations, founders, communities and ideas.",
    image: "/placeholder.jpg",
    href: "/services/films-and-documentaries",
    linkText: "Explore capability",
  },
  {
    heading: "Digital and Content Systems",
    paragraph: "Websites and content systems that make services, expertise and access easier to understand.",
    image: "/placeholder.jpg",
    href: "/services/digital-and-content-systems",
    linkText: "Explore capability",
  },
  {
    heading: "Spaces Signage and Experience",
    paragraph: "Wayfinding, environmental branding, patient information and interiors that carry the brand into the physical world.",
    image: "/placeholder.jpg",
    href: "/services/spaces-signage-and-experience",
    linkText: "Explore capability",
  },
];

// ─── Page ────────────────────────────────────────────────────────────
export default function Index() {
  const containerRef = useRef(null);
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const update = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(update);

    const lenis = lenisRef.current?.lenis;
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
    }

    return () => {
      gsap.ticker.remove(update);
      lenis?.off("scroll", ScrollTrigger.update);
    };
  }, []);

  return (
    <>
      <Seo {...STATIC_PAGE_SEO["/"]} jsonLd={getHomeSchema()} />
      <style>{`
        html, body {
          overflow-x: clip;
          max-width: 100%;
        }
        * {
          scrollbar-width: thin;
        }
      `}</style>

      <div className="w-full overflow-x-clip">
        <ReactLenis
          ref={lenisRef}
          root
          options={{
            lerp: 0.05,
            wheelMultiplier: 0.8,
            smoothWheel: true,
            autoRaf: false,
            prevent: (node) => !!node.closest(".rcb-chat-window"),
          }}
        >
          <Layout>
            <div ref={containerRef} className="w-full overflow-x-clip">
              <CreativeHero />

              {/* ─── Section 1: Hero Copy ─────────────────────────────── */}
              <section
                id="hero-statement"
                className="w-full pt-24 pb-20 md:py-28 lg:py-32 bg-cream border-b border-divider relative overflow-hidden"
              >
                <div className="container-editorial mx-auto">
                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-40px" }}
                    className="grid grid-cols-1 lg:grid-cols-12 items-stretch relative z-10"
                  >
                    {/* Left Column (7 cols): Eyebrow + Monumental H1 + Minimalist Capability Chips */}
                    <div className="lg:col-span-7 flex flex-col justify-between lg:pr-14 pb-8 lg:pb-0">
                      <div>
                        <div className="overflow-hidden mb-6 lg:mb-12">
                          <motion.span
                            variants={maskRevealVariant}
                            className="eyebrow block text-ink-muted tracking-[0.2em] uppercase origin-left"
                          >
                            Healthcare first communication &amp; experience
                          </motion.span>
                        </div>

                        <h1 className="font-serif text-[clamp(2.65rem,5.4vw,5.4rem)] text-ink leading-[0.98] tracking-[-0.025em]">
                          <div className="overflow-hidden pb-1.5">
                            <motion.div variants={maskRevealVariant} className="origin-left">
                              Healthcare
                            </motion.div>
                          </div>
                          <div className="overflow-hidden pb-1.5">
                            <motion.div variants={maskRevealVariant} className="origin-left">
                              communication,
                            </motion.div>
                          </div>
                          <div className="overflow-hidden pb-2">
                            <motion.div variants={maskRevealVariant} className="origin-left">
                              beyond the{" "}
                              <span className="italic text-ink-light/65 font-light">
                                feed.
                              </span>
                            </motion.div>
                          </div>
                        </h1>
                      </div>

                      {/* Bottom Left Rail: Minimalist Linked Disciplines */}
                      <motion.div
                        variants={fadeUpVariant}
                        className="mt-8 lg:mt-14 pt-6 border-t border-divider flex flex-wrap items-center gap-2"
                      >
                        {[
                          { label: "Monthly Content", to: "/services/healthcare-communication-partnerships" },
                          { label: "Brand Systems", to: "/services/brand-and-launch-systems" },
                          { label: "Films", to: "/services/films-and-documentaries" },
                          { label: "Digital Platforms", to: "/services/digital-and-content-systems" },
                          { label: "Signage & Spaces", to: "/services/spaces-signage-and-experience" },
                        ].map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            className="rounded-full border border-divider bg-white/60 px-3.5 py-1.5 text-xs tracking-wide text-ink-light transition-all duration-300 hover:border-ink/40 hover:bg-white hover:text-ink"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </motion.div>
                    </div>

                    {/* Right Column (5 cols, Vertical Architectural Spine): Location Coordinate + Concise Manifesto + CTAs */}
                    <div className="lg:col-span-5 lg:border-l lg:border-divider lg:pl-14 pt-8 lg:pt-0 border-t lg:border-t-0 border-divider flex flex-col justify-between">
                      {/* Top Right Meta Coordinate (Horizontally aligned with Eyebrow) */}
                      <motion.div
                        variants={fadeUpVariant}
                        className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-ink-muted font-medium mb-6 lg:mb-12"
                      >
                        <span>Bengaluru &middot; Karnataka</span>
                        <span>Strategy to execution</span>
                      </motion.div>

                      {/* Calm, Focused Narrative */}
                      <div className="my-auto">
                        <motion.p
                          variants={fadeUpVariant}
                          className="font-serif text-xl md:text-2xl lg:text-[1.45rem] text-ink leading-[1.48] mb-5"
                        >
                          Oworks partners with hospitals to plan, create and manage
                          clear, responsible communication across every patient touchpoint.
                        </motion.p>
                        <motion.p
                          variants={fadeUpVariant}
                          className="text-sm md:text-base text-ink-muted leading-relaxed"
                        >
                          Extending selectively to technology, education, industry and
                          the built environment.
                        </motion.p>
                      </div>

                      {/* Bottom Right Rail: Primary Obsidian Pill CTA + Editorial Link */}
                      <motion.div
                        variants={fadeUpVariant}
                        className="mt-8 lg:mt-14 pt-6 border-t border-divider flex flex-wrap items-center gap-6"
                      >
                        <Link
                          to="/work"
                          className="inline-flex items-center justify-center rounded-full bg-ink text-cream px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 hover:bg-ink/85 hover:-translate-y-0.5 shadow-sm shrink-0"
                        >
                          <span>Explore our work</span>
                        </Link>
                        <Link
                          to="/contact"
                          className="text-ink hover:text-ink-light transition-all duration-300 text-sm font-medium inline-flex items-center gap-2 group"
                        >
                          <span className="editorial-link pb-0.5">Start a conversation</span>
                          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </motion.div>
                    </div>
                  </motion.div>
                </div>
              </section>

              {/* ─── Section 2: Introduction & Confidence ────────────── */}
              <section className="w-full py-24 md:py-32 bg-white border-b border-divider overflow-hidden">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="container-editorial mx-auto text-center max-w-4xl"
                >
                  <h2 className="text-3xl md:text-5xl font-serif text-ink mb-6">
                    Important work deserves to be understood.
                  </h2>
                  <p className="text-xl md:text-2xl text-ink-light mb-6 leading-relaxed">
                    We help organisations make their expertise clear. From ongoing communication to films, websites and physical spaces, we connect the ways people encounter your organisation.
                  </p>
                  <p className="text-ink-muted font-medium tracking-wide text-sm uppercase">
                    Bengaluru | Healthcare work across Karnataka | Strategy to execution
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 1 }}
                  className="mt-16 w-full overflow-hidden"
                >
                  <ClientMarquee speed={32} />
                </motion.div>
              </section>

              {/* ─── Section 3: Healthcare Partnership (Vertical Flowing Stacking Cards) ─── */}
              <section className="w-full bg-cream-dark border-b border-divider relative overflow-x-clip">
                <div className="container-editorial mx-auto pt-24 md:pt-32 relative z-20 pb-6">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl"
                  >
                    <span className="eyebrow block mb-4 text-ink-light uppercase tracking-widest">
                      Healthcare Partnership
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif text-ink mb-6 leading-[1.1]">
                      Communication that works month after month.
                    </h2>
                    <p className="text-xl md:text-2xl text-ink-light max-w-3xl leading-relaxed mb-6">
                      We work closely with hospitals on content planning, doctor-led education, regional-language communication, on-site shoots, design, motion and reporting. Factual accuracy, patient dignity and documented approvals guide the work.
                    </p>
                    <Link
                      to="/partnerships"
                      className="inline-flex items-center gap-2 text-ink font-medium text-lg hover:text-ink-light transition-colors group mb-8"
                    >
                      <span>Explore healthcare communication</span>
                      <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1.5 transition-transform" />
                    </Link>
                  </motion.div>
                </div>

                <StackingCards
                  projects={ownerProblemItems}
                  className="pb-24 md:pb-32"
                />
              </section>

              {/* ─── Section 4: Selected Work ─────────────────────────── */}
              <section className="w-full py-24 md:py-32 bg-white overflow-hidden">
                <div className="container-editorial mx-auto">
                  <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8"
                  >
                    <div className="max-w-2xl">
                      <div className="overflow-hidden mb-6">
                        <motion.h2
                          variants={maskRevealVariant}
                          className="text-4xl md:text-5xl lg:text-7xl font-serif text-ink origin-left"
                        >
                          Work built close to the organisation.
                        </motion.h2>
                      </div>
                      <motion.p
                        variants={fadeUpVariant}
                        className="text-xl md:text-2xl text-ink-light leading-relaxed"
                      >
                        Explore selected healthcare communication, brand, film, digital and experience projects.
                      </motion.p>
                    </div>
                    <motion.div variants={fadeUpVariant}>
                      <Link
                        to="/work"
                        className="btn-outline shrink-0 hover:bg-ink hover:text-white transition-colors duration-300"
                      >
                        Explore all work
                      </Link>
                    </motion.div>
                  </motion.div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {[
                      {
                        client: "Shree Aaraike",
                        slug: "shree-aaraike",
                        title: "Building a consistent launch identity.",
                        img: "/placeholder.jpg",
                      },
                      {
                        client: "Sadbhava",
                        slug: "sadbhava",
                        title: "Connecting the brand across hospital touchpoints.",
                        img: "/placeholder.jpg",
                      },
                      {
                        client: "Adarsh",
                        slug: "adarsh-hospital",
                        title: "Making specialty communication clear.",
                        img: "/placeholder.jpg",
                      },
                    ].map((work, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.8, delay: i * 0.2 }}
                        className={i === 1 ? "md:mt-24" : ""}
                      >
                        <Link
                          to={`/work/${work.slug}`}
                          className="group block"
                        >
                          <div className="aspect-[4/5] bg-cream mb-6 overflow-hidden relative border border-divider">
                            <picture className="contents">
                              <source srcSet="/placeholder.webp" type="image/webp" />
                              <motion.img
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                                src={work.img}
                                alt={work.client}
                                width={1200}
                                height={1200}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover"
                              />
                            </picture>
                            <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors duration-500" />
                          </div>
                          <div className="overflow-hidden">
                            <h3 className="font-serif text-3xl text-ink mb-3 group-hover:text-ink-light transition-colors">
                              {work.client}
                            </h3>
                          </div>
                          <p className="text-ink-light text-lg">{work.title}</p>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              {/* ─── Section 5: Capabilities (Sticky Scroll) ──────────────── */}
              <section className="w-full bg-cream-dark border-t border-divider relative overflow-x-clip">
                <div className="container-editorial mx-auto pt-24 md:pt-32 relative z-10">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl"
                  >
                    <span className="eyebrow block mb-4 text-ink-light uppercase tracking-widest">
                      Capabilities Overview
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif text-ink mb-6">
                      Connected capabilities. Clear communication.
                    </h2>
                    <p className="text-xl md:text-2xl text-ink-light leading-relaxed">
                      Start with the priority that matters to your organisation. We bring planning and execution together across five capabilities.
                    </p>
                  </motion.div>
                </div>

                <StickyContentWrapper
                  items={serviceItems}
                  bgColor="transparent"
                  className="container-editorial mx-auto"
                  contentEnterYPercent={8}
                  contentExitYPercent={-8}
                  contentClassName="[&_h3]:text-3xl [&_h3]:md:text-4xl [&_h3]:mb-6 [&_p]:text-xl [&_p]:text-ink-light [&_p]:leading-relaxed [&_p]:max-w-md"
                />

                <div className="container-editorial mx-auto pb-24 md:pb-32 pt-16 relative z-10">
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center md:text-left"
                  >
                    <Link
                      to="/services"
                      className="btn-outline px-10 py-4 text-lg"
                    >
                      Explore all capabilities
                    </Link>
                  </motion.div>
                </div>
              </section>

              {/* ─── Section 6: Films and Documentaries ───────────────────── */}
              <section className="w-full py-24 md:py-32 bg-ink text-cream relative overflow-hidden">
                <div className="container-editorial mx-auto relative z-10">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                      variants={staggerContainer}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true }}
                    >
                      <motion.h2
                        variants={fadeUpVariant}
                        className="text-4xl md:text-5xl lg:text-7xl font-serif mb-8 leading-tight"
                      >
                        Some stories need time, attention and truth.
                      </motion.h2>
                      <motion.p
                        variants={fadeUpVariant}
                        className="text-xl md:text-2xl text-cream-dark opacity-80 leading-relaxed mb-12"
                      >
                        Institutional documentaries, founder stories, healthcare films and industrial stories, from research and scripting to final delivery.
                      </motion.p>
                      <motion.div
                        variants={fadeUpVariant}
                        className="flex flex-wrap gap-6"
                      >
                        <Link
                          to="/films"
                          className="btn-primary bg-white text-ink hover:bg-cream"
                        >
                          Explore films and documentaries
                        </Link>
                        <Link
                          to="/contact"
                          className="btn-outline border-cream text-cream hover:bg-cream/10"
                        >
                          Commission a film
                        </Link>
                      </motion.div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1 }}
                    >
                      <div className="aspect-[4/5] md:aspect-video bg-neutral-900 relative group cursor-pointer overflow-hidden border border-white/10 shadow-2xl">
                        <picture className="contents">
                          <source srcSet="/placeholder.webp" type="image/webp" />
                          <motion.img
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.8 }}
                            src="/placeholder.jpg"
                            alt="Hospital process film poster"
                            width={1200}
                            height={1200}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover opacity-80"
                          />
                        </picture>
                        <div className="absolute inset-0 flex items-center justify-center bg-ink/20 group-hover:bg-ink/40 transition-colors duration-500">
                          <PlayCircle
                            className="w-24 h-24 text-white opacity-90 group-hover:opacity-100 transition-all group-hover:scale-110 duration-500"
                            strokeWidth={1}
                          />
                        </div>
                        <div className="absolute bottom-6 left-6 right-6 flex justify-between text-sm uppercase tracking-widest text-white/90">
                          <span>Institutional Film</span>
                          <span>Research & Production</span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </section>

              {/* ─── Section 7: Ongoing Healthcare Partnerships ─────────── */}
              <section className="w-full py-24 md:py-32 bg-cream overflow-hidden">
                <div className="container-editorial mx-auto">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-20"
                  >
                    <div className="overflow-hidden mb-8">
                      <motion.h2
                        variants={maskRevealVariant}
                        className="text-4xl md:text-5xl lg:text-6xl font-serif text-ink origin-left"
                      >
                        How the monthly partnership works.
                      </motion.h2>
                    </div>
                    <p className="text-xl md:text-2xl text-ink-light leading-relaxed">
                      We work as an extended communication team for hospitals that need reliable planning, coordination, field production and consistent execution.
                    </p>
                  </motion.div>

                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
                  >
                    {[
                      { step: "01", title: "Agree priorities", desc: "Align with leadership on clinical priorities, specialties and focus topics." },
                      { step: "02", title: "Plan the calendar", desc: "Build the monthly schedule around doctor availability and patient interests." },
                      { step: "03", title: "Verify facts", desc: "Confirm medical facts, privacy considerations and clinical approvals." },
                      { step: "04", title: "Produce content", desc: "On-site video shoots, motion graphics, posters, reels and regional language adaptation." },
                      { step: "05", title: "Approve and publish", desc: "Obtain documented sign-off before releasing content to public channels." },
                      { step: "06", title: "Review and improve", desc: "Review delivery, evaluate response data and refine the plan for next month." },
                    ].map((phase, i) => (
                      <motion.div variants={fadeUpVariant} key={i}>
                        <div className="h-full flex flex-col p-8 bg-white border border-divider">
                          <span aria-hidden="true" className="font-serif text-3xl text-ink/20 italic mb-4">{phase.step}</span>
                          <h3 className="font-serif text-2xl text-ink mb-3">{phase.title}</h3>
                          <p className="text-base text-ink-light leading-relaxed">{phase.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto"
                  >
                    <p className="text-base text-ink-muted leading-relaxed mb-8">
                      Plan the communication around your hospital's priorities. Factual accuracy, patient dignity and documented approvals guide the work.
                    </p>
                    <Link
                      to="/partnerships"
                      className="text-ink font-medium hover:text-ink-light transition-colors inline-flex items-center gap-2 text-lg group"
                    >
                      Discuss a monthly partnership{" "}
                      <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                </div>
              </section>

              {/* ─── Section 8: Process and Closing ───────────────────── */}
              <section className="w-full py-24 md:py-32 bg-white border-t border-divider overflow-hidden">
                <div className="container-editorial mx-auto">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                    <motion.div
                      variants={staggerContainer}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true }}
                    >
                      <motion.h2
                        variants={fadeUpVariant}
                        className="text-4xl md:text-5xl lg:text-7xl font-serif text-ink mb-16 leading-tight"
                      >
                        A plan you can follow.
                        <br />
                        A team you can reach.
                      </motion.h2>
                      <div className="space-y-12">
                        {[
                          {
                            step: "Understand",
                            desc: "We begin with your hospital, audience and most important priority.",
                          },
                          {
                            step: "Plan",
                            desc: "We agree the scope, calendar and people responsible for approvals.",
                          },
                          {
                            step: "Produce",
                            desc: "We create the work and coordinate the approved rollout.",
                          },
                          {
                            step: "Review",
                            desc: "We report what was delivered, what the available data shows and what to do next.",
                          },
                        ].map((item, i) => (
                          <motion.div
                            variants={fadeUpVariant}
                            key={i}
                            className="flex gap-8 group"
                          >
                            <div aria-hidden="true" className="text-ink/20 font-serif text-4xl md:text-5xl italic transition-colors duration-500 group-hover:text-ink">
                              0{i + 1}
                            </div>
                            <div>
                              <h3 className="font-serif text-2xl md:text-3xl text-ink mb-3">
                                {item.step}
                              </h3>
                              <p className="text-lg md:text-xl text-ink-light leading-relaxed">
                                {item.desc}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                      <motion.p
                        variants={fadeUpVariant}
                        className="text-sm text-ink-muted mt-16 pt-8 border-t border-divider leading-relaxed"
                      >
                        AI supports research, transcription and production
                        workflows. Our team checks the work, and your authorised
                        reviewers approve clinical content.
                      </motion.p>
                    </motion.div>

                    <div className="flex items-center justify-center lg:justify-end relative h-full">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2 }}
                        className="absolute inset-0 w-full h-[120%] -z-10 hidden lg:block"
                      >
                        <OptimizedImage
                          src="/placeholder.jpg"
                          alt="Process abstract"
                          loading="lazy"
                          className="w-full h-full object-cover opacity-[0.03] grayscale"
                        />
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full max-w-lg sticky top-24"
                      >
                        <div className="bg-cream-dark p-12 md:p-16 border border-divider shadow-2xl relative overflow-hidden group">
                          <div className="absolute inset-0 bg-ink w-0 group-hover:w-full transition-all duration-700 ease-out z-0" />
                          <div className="relative z-10">
                            <h3 className="text-3xl md:text-4xl font-serif text-ink group-hover:text-cream transition-colors duration-500 mb-6 leading-tight">
                              What needs to become clearer?
                            </h3>
                            <p className="text-lg md:text-xl text-ink-light group-hover:text-cream/80 transition-colors duration-500 leading-relaxed mb-10">
                              Tell us about the organisation, project or story you are building.
                            </p>
                            <Link
                              to="/contact"
                              className="btn-primary w-full py-5 text-center text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 bg-ink text-white group-hover:bg-white group-hover:text-ink transition-all duration-300 block border border-transparent"
                            >
                              Start a project
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </Layout>
        </ReactLenis>
      </div>
    </>
  );
}