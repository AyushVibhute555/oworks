import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { OptimizedImage } from "@/components/shared/OptimizedImage";
import { services } from "@/data/services";
import { Seo } from "@/components/seo/Seo";
import { STATIC_PAGE_SEO } from "@/seo/seo.config";
import { getServicesIndexSchema } from "@/seo/schema";

export default function Services() {
  return (
    <Layout>
      <Seo {...STATIC_PAGE_SEO["/services"]} jsonLd={getServicesIndexSchema(services)} />
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-cream-dark">
        <div className="container-editorial text-center">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <span className="eyebrow block mb-4 text-ink-light uppercase tracking-widest">
                Connected Capabilities
              </span>
              <h1 className="font-serif text-5xl md:text-7xl text-ink leading-[1.1] mb-8">
                Connected capabilities. Clear communication.
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <p className="text-xl md:text-2xl text-ink-light leading-relaxed">
                Start with the priority that matters to your organisation. We bring planning and execution together across five capabilities.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 md:py-32 bg-white border-t border-divider">
        <div className="container-editorial">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {services.map((service, index) => (
              <ScrollReveal key={service.slug} delay={index * 100}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex flex-col h-full bg-cream-dark border border-divider hover:bg-ink transition-colors duration-500 overflow-hidden"
                >
                  <div className="aspect-[4/5] bg-cream overflow-hidden border-b border-divider shrink-0">
                    <OptimizedImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col flex-grow p-8 md:p-10">
                    <div className="mb-auto">
                      <p className="eyebrow mb-4 text-ink-light group-hover:text-cream/70 transition-colors">
                        Capability 0{index + 1}
                      </p>
                      <h2 className="font-serif text-2xl md:text-3xl text-ink mb-4 group-hover:text-cream transition-colors duration-500">
                        {service.name}
                      </h2>
                      <p className="text-base md:text-lg text-ink-light leading-relaxed group-hover:text-cream/90 transition-colors duration-500">
                        {service.intro}
                      </p>
                    </div>
                    
                    <div className="mt-10 flex items-center justify-between border-t border-divider group-hover:border-cream/20 pt-6 transition-colors duration-500">
                      <span className="text-sm uppercase tracking-widest font-medium text-ink group-hover:text-cream transition-colors">
                        Explore capability
                      </span>
                      <div className="w-10 h-10 rounded-full border border-ink flex items-center justify-center group-hover:border-cream group-hover:bg-cream transition-all duration-500">
                        <ArrowRight
                          size={18}
                          strokeWidth={1.5}
                          className="text-ink group-hover:text-ink transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                </Link>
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
              Start a project
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
}
