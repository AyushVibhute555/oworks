import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ShieldCheck, FileCheck, Users, Stethoscope, Video, Globe, Compass, Sparkles } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ClientCardThumbnail } from "@/components/shared/ClientCardThumbnail";
import { CLIENTS } from "@/data/clients";
import { Seo } from "@/components/seo/Seo";
import { STATIC_PAGE_SEO } from "@/seo/seo.config";
import { getInnerPageSchema } from "@/seo/schema";

const partnershipsSchema = getInnerPageSchema([
  { name: "Home", path: "/" },
  { name: "Healthcare Partnerships", path: "/partnerships" },
]);

const capabilities = [
  {
    icon: Stethoscope,
    title: "Ongoing hospital communication",
    desc: "Monthly planning, Meta creatives, reels, doctor education, motion graphics, regional-language adaptation, shoots, publishing coordination and reporting."
  },
  {
    icon: Sparkles,
    title: "Hospital brand and launch",
    desc: "Research, positioning, naming, visual identity, service communication and launch materials across digital and physical touchpoints."
  },
  {
    icon: Video,
    title: "Healthcare films",
    desc: "Institutional films, facility stories, service explainers, public-health education and team stories."
  },
  {
    icon: Globe,
    title: "Websites and patient information",
    desc: "Service pages, doctor credentials, facility details, appointment access, emergency information and patient guides."
  },
  {
    icon: Compass,
    title: "Signage and experience",
    desc: "Wayfinding, departmental identity, environmental graphics, patient information and healthcare interiors with appropriate specialists."
  }
];

const reviewSteps = [
  {
    step: "01",
    title: "Define purpose",
    desc: "Define the communication objective, intended audience and core message."
  },
  {
    step: "02",
    title: "Verify medical facts",
    desc: "Verify medical and institutional facts with the authorised hospital team."
  },
  {
    step: "03",
    title: "Review claims & privacy",
    desc: "Review patient privacy considerations, dignity and claims compliance."
  },
  {
    step: "04",
    title: "Named approval",
    desc: "Obtain documented sign-off and preserve the approved version for records."
  }
];

export default function Partnerships() {
  const { pathname } = useLocation();
  const seoMeta = STATIC_PAGE_SEO[pathname === "/healthcare" ? "/healthcare" : "/partnerships"];
  const healthcareProjects = CLIENTS.slice(0, 3);

  return (
    <Layout>
      <Seo {...seoMeta} jsonLd={partnershipsSchema} />
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-cream-dark border-b border-divider">
        <div className="container-editorial">
          <div className="max-w-4xl">
            <ScrollReveal>
              <span className="eyebrow block mb-6 text-ink-light uppercase tracking-widest">
                Healthcare Practice
              </span>
              <h1 className="font-serif text-5xl md:text-7xl text-ink leading-[1.1] mb-8">
                Clear communication is part of the care experience.
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <p className="text-xl md:text-2xl text-ink-light leading-relaxed max-w-3xl mb-10">
                Oworks helps hospitals communicate services, expertise and public-health information across monthly content, films, websites, brand systems, signage and physical environments.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/contact?type=healthcare"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <span>Discuss your hospital</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/pricing"
                  className="btn-outline inline-flex items-center gap-2"
                >
                  <span>View plans &amp; pricing</span>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 md:py-32 bg-white border-b border-divider">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
            <div className="lg:col-span-5">
              <ScrollReveal>
                <span className="eyebrow block mb-4 text-ink-light uppercase tracking-widest">
                  Our Approach
                </span>
                <h2 className="text-3xl md:text-5xl font-serif text-ink leading-tight mb-6">
                  A connected approach to hospital communication.
                </h2>
              </ScrollReveal>
            </div>
            <div className="lg:col-span-7">
              <ScrollReveal delay={100}>
                <p className="text-xl md:text-2xl text-ink-light leading-relaxed mb-8">
                  Hospital communication needs accurate information, clinical involvement, regional understanding and consistent execution.
                </p>
                <p className="text-lg text-ink-muted leading-relaxed">
                  We work with leadership and clinical teams to keep communication useful, clear and accountable across digital and physical touchpoints.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* What We Help With */}
      <section className="py-20 md:py-32 bg-cream-dark border-b border-divider">
        <div className="container-editorial">
          <ScrollReveal>
            <div className="max-w-3xl mb-16">
              <span className="eyebrow block mb-4 text-ink-light uppercase tracking-widest">
                Capabilities
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-ink mb-6">
                What we help with
              </h2>
              <p className="text-xl text-ink-light leading-relaxed">
                Comprehensive communication disciplines designed specifically for healthcare institutions.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((item, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="h-full flex flex-col p-8 md:p-10 bg-white border border-divider shadow-sm hover:border-ink transition-colors">
                  <item.icon className="w-8 h-8 text-ink mb-6" strokeWidth={1.5} />
                  <h3 className="font-serif text-2xl text-ink mb-4">{item.title}</h3>
                  <p className="text-base text-ink-light leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How We Review Communication */}
      <section className="py-20 md:py-32 bg-white border-b border-divider">
        <div className="container-editorial">
          <div className="max-w-3xl mb-16">
            <ScrollReveal>
              <span className="eyebrow block mb-4 text-ink-light uppercase tracking-widest">
                Governance & Safety
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-ink mb-6">
                How we review communication
              </h2>
              <p className="text-xl text-ink-light leading-relaxed">
                We define the purpose, verify medical and institutional facts with the hospital team, review claims and privacy considerations, obtain named approval and preserve the approved version.
              </p>
              <p className="text-sm text-ink-muted mt-4 italic">
                Our creative review does not replace medical or legal advice.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {reviewSteps.map((rev, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="p-8 bg-cream border border-divider h-full flex flex-col">
                  <span aria-hidden="true" className="font-serif text-3xl text-ink/30 italic mb-4">{rev.step}</span>
                  <h3 className="font-serif text-xl text-ink mb-3">{rev.title}</h3>
                  <p className="text-sm text-ink-light leading-relaxed">{rev.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Healthcare Work */}
      <section className="py-20 md:py-32 bg-cream-dark border-b border-divider">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <ScrollReveal>
              <div>
                <span className="eyebrow block mb-4 text-ink-light uppercase tracking-widest">
                  Case Studies
                </span>
                <h2 className="text-4xl md:text-5xl font-serif text-ink">
                  Selected healthcare work
                </h2>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <Link to="/work?filter=Healthcare" className="btn-outline">
                View all healthcare work
              </Link>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {healthcareProjects.map((work, i) => (
              <ScrollReveal key={work.slug} delay={i * 120}>
                <Link to={`/work/${work.slug}`} className="group block">
                  <div className="aspect-[4/3] bg-cream mb-6 overflow-hidden border border-divider">
                    <ClientCardThumbnail client={work} />
                  </div>
                  <p className="text-xs uppercase tracking-widest text-ink-muted mb-2">{work.focus}</p>
                  <h3 className="font-serif text-2xl text-ink mb-2 group-hover:text-ink-light transition-colors">
                    {work.name}
                  </h3>
                  <p className="text-ink-light text-base">{work.cardSummary}</p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-24 md:py-32 bg-ink text-cream text-center">
        <div className="container-editorial">
          <ScrollReveal>
            <h2 className="font-serif text-4xl md:text-6xl text-cream mb-6">
              Build a communication system your hospital can stand behind.
            </h2>
            <p className="text-xl text-cream-dark opacity-80 max-w-2xl mx-auto mb-12 leading-relaxed">
              Plan the priorities, establish clinical review and build responsible communication across every patient touchpoint.
            </p>
            <Link
              to="/contact?type=healthcare"
              className="btn-primary bg-white text-ink hover:bg-cream inline-flex px-12 py-5 text-lg"
            >
              Discuss a healthcare partnership
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
}
