import { Link } from "react-router-dom";
import { ArrowRight, Stethoscope, Cpu, GraduationCap, Building2, Landmark } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Seo } from "@/components/seo/Seo";
import { STATIC_PAGE_SEO } from "@/seo/seo.config";
import { getInnerPageSchema } from "@/seo/schema";

const industriesSchema = getInnerPageSchema([
  { name: "Home", path: "/" },
  { name: "Industries", path: "/industries" },
]);

const industriesList = [
  {
    icon: Stethoscope,
    name: "Healthcare",
    desc: "Hospitals, specialist centres, rehabilitation, diagnostics, health technology and healthcare organisations.",
    link: "/partnerships",
    action: "Explore healthcare work"
  },
  {
    icon: Cpu,
    name: "Technology and innovation",
    desc: "Clearer communication for complex products, services and new ideas.",
    link: "/contact?type=digital",
    action: "Discuss technology projects"
  },
  {
    icon: GraduationCap,
    name: "Education and institutions",
    desc: "Positioning and storytelling for students, families, faculty and partners.",
    link: "/contact?type=brand",
    action: "Discuss institutional work"
  },
  {
    icon: Building2,
    name: "Corporate and industry",
    desc: "Films and communication around operations, innovation, people and legacy.",
    link: "/contact?type=film",
    action: "Discuss corporate films"
  },
  {
    icon: Landmark,
    name: "Built environment",
    desc: "Projects where identity, communication, signage and space work together.",
    link: "/contact?type=experience",
    action: "Discuss signage & spaces"
  }
];

export default function Industries() {
  return (
    <Layout>
      <Seo {...STATIC_PAGE_SEO["/industries"]} jsonLd={industriesSchema} />
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-cream-dark border-b border-divider">
        <div className="container-editorial">
          <div className="max-w-4xl">
            <ScrollReveal>
              <span className="eyebrow block mb-6 text-ink-light uppercase tracking-widest">
                Sectors & Focus
              </span>
              <h1 className="font-serif text-5xl md:text-7xl text-ink leading-[1.1] mb-8">
                Deep in healthcare. Selective everywhere else.
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <p className="text-xl md:text-2xl text-ink-light leading-relaxed max-w-3xl mb-10">
                Our healthcare work has taught us how to communicate complex services and work closely with specialists. We bring this discipline to selected organisations with meaningful work and ambitious leadership.
              </p>
              <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                <span>Discuss your organisation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 md:py-32 bg-white border-b border-divider">
        <div className="container-editorial">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industriesList.map((industry, index) => (
              <ScrollReveal key={industry.name} delay={index * 80}>
                <div className="h-full flex flex-col justify-between p-8 md:p-10 bg-cream-dark border border-divider hover:border-ink transition-colors">
                  <div>
                    <industry.icon className="w-8 h-8 text-ink mb-6" strokeWidth={1.5} />
                    <h2 className="font-serif text-2xl md:text-3xl text-ink mb-4">
                      {industry.name}
                    </h2>
                    <p className="text-base text-ink-light leading-relaxed mb-8">
                      {industry.desc}
                    </p>
                  </div>
                  <Link
                    to={industry.link}
                    className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-ink-light pt-4 border-t border-divider group"
                  >
                    <span>{industry.action}</span>
                    <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-ink py-24 md:py-32 text-center text-cream">
        <div className="container-editorial">
          <ScrollReveal>
            <h2 className="font-serif text-4xl md:text-5xl text-cream mb-6">
              What needs to become clearer?
            </h2>
            <p className="text-xl text-cream-dark opacity-80 max-w-2xl mx-auto mb-12 leading-relaxed">
              Tell us about the organisation, project or story you are building.
            </p>
            <Link to="/contact" className="btn-primary bg-white text-ink hover:bg-cream inline-flex px-12 py-5 text-lg">
              Discuss your organisation
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
}
