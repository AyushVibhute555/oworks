import { Link } from "react-router-dom";
import { ArrowRight, Compass, ShieldCheck, Layers, Eye } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Seo } from "@/components/seo/Seo";
import { STATIC_PAGE_SEO } from "@/seo/seo.config";
import { getInnerPageSchema } from "@/seo/schema";

const aboutSchema = getInnerPageSchema([
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
]);

const principles = [
  {
    icon: Compass,
    title: "Understand before recommending",
    desc: "Understand the organisation before recommending communication. Strategy begins with operational reality, clinical demands and audience context."
  },
  {
    icon: Eye,
    title: "Make complex information clear",
    desc: "Cut through ambiguity. Translate clinical, technical and institutional complexity into language and visuals that earn confidence."
  },
  {
    icon: Layers,
    title: "Connect digital & physical touchpoints",
    desc: "Ensure coherence across screens, print, films, signage and environments so people experience one consistent organisation."
  },
  {
    icon: ShieldCheck,
    title: "Take responsibility for craft & delivery",
    desc: "Factual accuracy, patient dignity and disciplined execution. We stay accountable from planning to verified delivery."
  }
];

export default function About() {
  return (
    <Layout>
      <Seo {...STATIC_PAGE_SEO["/about"]} jsonLd={aboutSchema} />
      {/* Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-cream-dark border-b border-divider">
        <div className="container-editorial">
          <div className="max-w-4xl">
            <ScrollReveal>
              <span className="eyebrow block mb-6 text-ink-light uppercase tracking-widest">
                About Oworks
              </span>
              <h1 className="font-serif text-5xl md:text-7xl text-ink leading-[1.1] mb-8">
                Clear thinking. Connected execution.
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <p className="text-xl md:text-2xl text-ink-light leading-relaxed max-w-3xl mb-6">
                Oworks Marketing Tech Pvt Ltd is based in Bengaluru. Our work brings together brand strategy, film, healthcare communication, websites, signage and physical experience.
              </p>
              <p className="text-lg md:text-xl text-ink-muted leading-relaxed max-w-3xl mb-10">
                Healthcare is our deepest area of practice, built through long-term, hands-on work with hospitals across Karnataka. We also work with selected organisations in technology, education, industry and the built environment.
              </p>
              <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                <span>Start a conversation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-20 md:py-32 bg-white border-b border-divider">
        <div className="container-editorial">
          <div className="max-w-3xl mb-16">
            <ScrollReveal>
              <span className="eyebrow block mb-4 text-ink-light uppercase tracking-widest">
                Principles
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-ink leading-tight mb-6">
                How we work
              </h2>
              <p className="text-xl text-ink-light leading-relaxed">
                Four guiding disciplines that shape every brief, communication programme and production shoot.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {principles.map((p, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="p-8 md:p-10 bg-cream-dark border border-divider h-full flex flex-col justify-between">
                  <div>
                    <p.icon className="w-8 h-8 text-ink mb-6" strokeWidth={1.5} />
                    <h3 className="font-serif text-2xl text-ink mb-4">{p.title}</h3>
                    <p className="text-base text-ink-light leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Team */}
      <section className="py-20 md:py-32 bg-cream-dark border-b border-divider">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
            <div className="lg:col-span-6">
              <ScrollReveal>
                <span className="eyebrow block mb-4 text-ink-light uppercase tracking-widest">
                  Leadership
                </span>
                <h2 className="text-3xl md:text-4xl font-serif text-ink mb-6">
                  Founder
                </h2>
                <div className="bg-white p-8 md:p-10 border border-divider mb-8">
                  <h3 className="font-serif text-2xl md:text-3xl text-ink mb-2">
                    Siddaram S Patil
                  </h3>
                  <p className="text-sm uppercase tracking-widest text-ink-muted mb-6">
                    Founder, Oworks
                  </p>
                  <p className="text-lg text-ink-light leading-relaxed">
                    Siddaram S Patil is the founder of Oworks. His work brings together business, communication, technology, film and the built environment.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-6">
              <ScrollReveal delay={100}>
                <span className="eyebrow block mb-4 text-ink-light uppercase tracking-widest">
                  Team
                </span>
                <h2 className="text-3xl md:text-4xl font-serif text-ink mb-6">
                  Multidisciplinary Practice
                </h2>
                <div className="bg-white p-8 md:p-10 border border-divider mb-8">
                  <p className="text-lg text-ink-light leading-relaxed mb-6">
                    A multidisciplinary team working across operations, design, film, motion and technology.
                  </p>
                  <p className="text-base text-ink-muted leading-relaxed">
                    When specialized technical interiors, clinical compliance or bespoke engineering are required, we work with confirmed specialist collaborators under one coordinated scope.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-ink py-24 md:py-32 text-center text-cream">
        <div className="container-editorial">
          <ScrollReveal>
            <h2 className="font-serif text-4xl md:text-6xl text-cream mb-6">
              What needs to become clearer?
            </h2>
            <p className="text-xl text-cream-dark opacity-80 max-w-2xl mx-auto mb-12 leading-relaxed">
              Tell us about the organisation, project or story you are building.
            </p>
            <Link to="/contact" className="btn-primary bg-white text-ink hover:bg-cream inline-flex px-12 py-5 text-lg">
              Start a conversation
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
}
