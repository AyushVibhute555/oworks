import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, PlayCircle } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ReactLenis } from "lenis/react";
import ChatBot from "react-chatbotify";

import { Layout } from "@/components/layout/Layout";
import CreativeHero from "@/components/ui/creative-hero";
import { ClientMarquee } from "@/components/shared/ClientMarquee";
import StickyContentWrapper from "@/components/ui/sticky-content-wrapper";
import StackingCards, { type ProjectData } from "@/components/ui/stacking-card";

// Import the separated chatbot logic
import { chatbotSettings, chatbotFlow } from "@/lib/chatbot";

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
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200",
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
    image: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1200",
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
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=1200",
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
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    href: "/services/healthcare-communication-partnerships",
    linkText: "Explore capability",
  },
  {
    heading: "Brand and Launch Systems",
    paragraph: "Positioning, identity and launch communication for new and evolving organisations.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
    href: "/services/brand-and-launch-systems",
    linkText: "Explore capability",
  },
  {
    heading: "Films and Documentaries",
    paragraph: "Research-led films for organisations, founders, communities and ideas.",
    image: "https://images.unsplash.com/photo-1601506521937-0121a7ef2ed7?auto=format&fit=crop&q=80&w=800",
    href: "/services/films-and-documentaries",
    linkText: "Explore capability",
  },
  {
    heading: "Digital and Content Systems",
    paragraph: "Websites and content systems that make services, expertise and access easier to understand.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    href: "/services/digital-and-content-systems",
    linkText: "Explore capability",
  },
  {
    heading: "Spaces Signage and Experience",
    paragraph: "Wayfinding, environmental branding, patient information and interiors that carry the brand into the physical world.",
    image: "https://images.unsplash.com/photo-1587370560942-ad2a04eabb6d?auto=format&fit=crop&q=80&w=800",
    href: "/services/spaces-signage-and-experience",
    linkText: "Explore capability",
  },
];

// ─── Page ────────────────────────────────────────────────────────────
export default function Index() {
  const containerRef = useRef(null);

  return (
    <>
      <style>{`
        html, body {
          overflow-x: clip;
          max-width: 100%;
        }
        * {
          scrollbar-width: thin;
        }

        /* Force the chatbot button to be solid ink */
        .rcb-chat-toggle,
        .rcb-chat-button,
        #chatbot-toggle-btn {
          background: #231F20 !important;
          background-image: none !important;
          background-color: #231F20 !important;
          color: #F5F2EB !important;
          border: none !important;
          box-shadow: 0 10px 30px -5px rgba(26,26,26,0.5) !important;
        }
        .rcb-chat-toggle:hover,
        .rcb-chat-button:hover,
        #chatbot-toggle-btn:hover {
          background: #000000 !important;
          background-image: none !important;
          transform: scale(1.06) translateY(-3px) !important;
        }
        .rcb-chat-toggle svg,
        .rcb-chat-button svg,
        .rcb-chat-toggle span,
        .rcb-chat-button span {
          color: #F5F2EB !important;
          fill: #F5F2EB !important;
        }

        /* Premium Chat Window Overrides */
        .rcb-chat-window {
          border-radius: 16px !important;
          box-shadow: 0 25px 50px -12px rgba(0,0,0,0.2), 0 0 20px rgba(0,0,0,0.05) !important;
          border: 1px solid rgba(26,26,26,0.05) !important;
          background-color: #F5F2EB !important;
        }
        .rcb-chat-header {
          background-color: #231F20 !important;
          color: #F5F2EB !important;
          border-radius: 16px 16px 0 0 !important;
        }
        .rcb-bot-message {
          background-color: #FFFFFF !important;
          color: #231F20 !important;
          border: 1px solid rgba(26, 26, 26, 0.06) !important;
          border-radius: 12px !important;
        }
        .rcb-user-message {
          background-color: #231F20 !important;
          color: #FFFFFF !important;
          border-radius: 12px !important;
        }
        .rcb-chat-input {
          background-color: #FFFFFF !important;
          color: #231F20 !important;
        }

        /* Fix the tooltip */
        .rcb-tooltip {
          background-color: #FFFFFF !important;
          color: #231F20 !important;
          border: 1px solid rgba(26, 26, 26, 0.1) !important;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1) !important;
          font-weight: 500 !important;
        }
      `}</style>

      <div className="w-full overflow-x-clip">
        <ReactLenis
          root
          options={{
            lerp: 0.05,
            wheelMultiplier: 0.8,
            smoothWheel: true,
            prevent: (node) => !!node.closest(".rcb-chat-window"),
          }}
        >
          <Layout>
            <div ref={containerRef} className="w-full overflow-x-clip">
              <CreativeHero />

              {/* ─── Section 1: Hero Copy ─────────────────────────────── */}
              <section className="w-full py-24 md:py-40 bg-cream border-b border-divider relative overflow-hidden">
                <div className="container-editorial mx-auto">
                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end relative z-10"
                  >
                    <div className="lg:col-span-8">
                      <div className="overflow-hidden mb-10">
                        <motion.span
                          variants={maskRevealVariant}
                          className="eyebrow block text-ink-light/80 tracking-widest uppercase origin-left"
                        >
                          Healthcare first communication and experience
                        </motion.span>
                      </div>

                      <h1 className="font-serif text-5xl md:text-7xl lg:text-[6.5rem] text-ink leading-[1] tracking-tight">
                        <div className="overflow-hidden pb-2">
                          <motion.div variants={maskRevealVariant} className="origin-left">
                            Healthcare
                          </motion.div>
                        </div>
                        <div className="overflow-hidden pb-2">
                          <motion.div variants={maskRevealVariant} className="origin-left">
                            communication,
                          </motion.div>
                        </div>
                        <div className="overflow-hidden pb-2">
                          <motion.div variants={maskRevealVariant} className="origin-left">
                            beyond the{" "}
                            <span className="italic text-ink-light/70 font-light">
                              feed.
                            </span>
                          </motion.div>
                        </div>
                      </h1>
                    </div>

                    <div className="lg:col-span-4 flex flex-col justify-end lg:pb-4">
                      <motion.p
                        variants={fadeUpVariant}
                        className="text-xl md:text-2xl text-ink-light leading-relaxed mb-6"
                      >
                        Oworks works alongside hospitals to plan, create and
                        manage clear, responsible communication across monthly
                        content, films, digital platforms, brand systems,
                        signage and physical experiences.
                      </motion.p>
                      <motion.p
                        variants={fadeUpVariant}
                        className="text-lg text-ink-muted leading-relaxed mb-10"
                      >
                        We also work with selected organisations in technology,
                        education, industry and the built environment.
                      </motion.p>

                      <motion.div
                        variants={fadeUpVariant}
                        className="w-full h-[1px] bg-divider mb-8"
                      />

                      <motion.div
                        variants={fadeUpVariant}
                        className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-6 items-start xl:items-center"
                      >
                        <Link
                          to="/work"
                          className="btn-primary group relative overflow-hidden shrink-0"
                        >
                          <span className="relative z-10">Explore our healthcare work</span>
                        </Link>
                        <Link
                          to="/contact"
                          className="text-ink hover:text-ink-light transition-all duration-300 font-medium flex items-center gap-2 group"
                        >
                          Start a conversation
                          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </motion.div>

                      <motion.p
                        variants={fadeUpVariant}
                        className="text-xs text-ink-muted mt-12 uppercase tracking-widest font-medium"
                      >
                        Bengaluru | Healthcare work across Karnataka | Strategy to execution
                      </motion.p>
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
                        title: "Building a consistent launch identity.",
                        img: "1551076805-e1869033e561",
                      },
                      {
                        client: "Sadbhava",
                        title: "Connecting the brand across hospital touchpoints.",
                        img: "1516549655169-df83a0774514",
                      },
                      {
                        client: "Adarsh",
                        title: "Making specialty communication clear.",
                        img: "1576091160550-2173ff3a5237",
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
                          to={`/work/${work.client.toLowerCase().replace(" ", "-")}`}
                          className="group block"
                        >
                          <div className="aspect-[4/5] bg-cream mb-6 overflow-hidden relative border border-divider">
                            <motion.img
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.6, ease: "easeOut" }}
                              src={`https://images.unsplash.com/photo-${work.img}?auto=format&fit=crop&q=80&w=800`}
                              alt={work.client}
                              className="w-full h-full object-cover"
                            />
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
                        <motion.img
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.8 }}
                          src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=1200"
                          alt="Hospital process film poster"
                          className="w-full h-full object-cover opacity-80"
                        />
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
                          <span className="font-serif text-3xl text-ink/20 italic mb-4">{phase.step}</span>
                          <h4 className="font-serif text-2xl text-ink mb-3">{phase.title}</h4>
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
                            <div className="text-ink/20 font-serif text-4xl md:text-5xl italic transition-colors duration-500 group-hover:text-ink">
                              0{i + 1}
                            </div>
                            <div>
                              <h4 className="font-serif text-2xl md:text-3xl text-ink mb-3">
                                {item.step}
                              </h4>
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
                        <img
                          src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=800"
                          alt="Process abstract"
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

        {/* ─── Chatbot (outside Lenis to avoid scroll-hijack) ──────── */}
        <ChatBot
          settings={chatbotSettings}
          flow={chatbotFlow}
        />
      </div>
    </>
  );
}