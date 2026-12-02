import { Link } from "react-router-dom";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { OptimizedImage } from "@/components/shared/OptimizedImage";
import { Seo } from "@/components/seo/Seo";
import { STATIC_PAGE_SEO } from "@/seo/seo.config";
import { getInnerPageSchema } from "@/seo/schema";

const filmsSchema = getInnerPageSchema([
  { name: "Home", path: "/" },
  { name: "Films & Documentaries", path: "/films" },
]);

const whatWeMake = [
  { title: "Institutional documentaries", desc: "In-depth films capturing the founding vision, operational scale and societal impact of organisations." },
  { title: "Founder and legacy films", desc: "Honouring leadership journeys, institutional milestones and the philosophies that shape enterprise." },
  { title: "Healthcare and public-interest stories", desc: "Translating clinical care, patient resilience and public-health realities with truth and dignity." },
  { title: "Corporate and industrial films", desc: "Documenting complex engineering, manufacturing excellence and the people driving production." },
  { title: "Technology and innovation stories", desc: "Making pioneering technical breakthroughs, product evolutions and complex concepts accessible." },
  { title: "CSR and social-impact documentaries", desc: "Field-level documentation of community initiatives, grassroots programmes and measurable change." },
  { title: "Architecture and built environment", desc: "Spatial storytelling exploring structure, material integrity and how human life moves through spaces." },
  { title: "Culture and employer films", desc: "Articulating workplace culture, values in action and the craft of people who build the organisation." }
];

const processSteps = [
  { step: "01", title: "Discover", desc: "Discover the subject, historical context and audience." },
  { step: "02", title: "Develop", desc: "Develop the narrative arc, story structure and visual approach." },
  { step: "03", title: "Plan & Film", desc: "Plan and film interviews, people and natural working environments." },
  { step: "04", title: "Shape", desc: "Shape the edit, sound design, colour grading and motion." },
  { step: "05", title: "Deliver", desc: "Deliver the master film, archival cuts and agreed format versions." }
];

export default function Films() {
  return (
    <Layout>
      <Seo {...STATIC_PAGE_SEO["/films"]} jsonLd={filmsSchema} />
      {/* Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-cream-dark border-b border-divider">
        <div className="container-editorial">
          <div className="max-w-4xl">
            <ScrollReveal>
              <span className="eyebrow block mb-6 text-ink-light uppercase tracking-widest">
                Films & Documentaries
              </span>
              <h1 className="font-serif text-5xl md:text-7xl text-ink leading-[1.1] mb-8">
                Stories worth staying with.
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <p className="text-xl md:text-2xl text-ink-light leading-relaxed max-w-3xl mb-10">
                Oworks creates research-led documentary and institutional films for organisations, founders, communities and ideas. We manage discovery, narrative development, production, post-production and delivery.
              </p>
              <Link
                to="/contact?type=film"
                className="btn-primary inline-flex items-center gap-2"
              >
                <span>Commission a film</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* What We Make */}
      <section className="py-20 md:py-32 bg-white border-b border-divider">
        <div className="container-editorial">
          <div className="max-w-3xl mb-16">
            <ScrollReveal>
              <span className="eyebrow block mb-4 text-ink-light uppercase tracking-widest">
                Formats & Scope
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-ink leading-tight mb-6">
                What we make
              </h2>
              <p className="text-xl text-ink-light leading-relaxed">
                Films built with time, attention and research for organisations with stories that matter.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whatWeMake.map((format, i) => (
              <ScrollReveal key={i} delay={i * 60}>
                <div className="border border-divider p-8 bg-cream-dark/40 hover:bg-cream-dark transition-colors h-full flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl text-ink mb-3">{format.title}</h3>
                    <p className="text-sm text-ink-light leading-relaxed">{format.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 md:py-32 bg-cream-dark border-b border-divider">
        <div className="container-editorial">
          <div className="max-w-3xl mb-16">
            <ScrollReveal>
              <span className="eyebrow block mb-4 text-ink-light uppercase tracking-widest">
                Methodology
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-ink leading-tight mb-6">
                Our documentary process
              </h2>
              <p className="text-xl text-ink-light leading-relaxed">
                A disciplined five-stage production framework ensuring depth, factual integrity and cinematic finish.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {processSteps.map((step, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="p-8 bg-white border border-divider h-full flex flex-col justify-between">
                  <span aria-hidden="true" className="font-serif text-3xl text-ink/25 italic mb-4">{step.step}</span>
                  <div>
                    <h3 className="font-serif text-xl text-ink mb-2">{step.title}</h3>
                    <p className="text-sm text-ink-light leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Films Showcase */}
      <section className="py-20 md:py-32 bg-ink text-cream">
        <div className="container-editorial">
          <div className="mb-16">
            <ScrollReveal>
              <span className="eyebrow block mb-4 text-cream-dark/60 uppercase tracking-widest">
                Selected Works
              </span>
              <h2 className="text-4xl md:text-5xl font-serif mb-4">Featured films</h2>
              <p className="text-xl opacity-80 max-w-2xl">
                Open films with playback controls; loaded on demand.
              </p>
            </ScrollReveal>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { slug: "hospital-process-story", title: "Institutional Process Story", client: "Sadbhava Hospital", audience: "Patients & Public", duration: "03:15", role: "Research, Scripting & Direction" },
              { slug: "doctor-education", title: "Doctor-Led Specialty Film", client: "Adarsh Urology", audience: "Specialist Patients", duration: "02:40", role: "Filming, Edit & Motion" },
              { slug: "launch-film", title: "Hospital Launch Documentary", client: "Shree Aaraike Hospital", audience: "Regional Community", duration: "04:20", role: "Full Production & Delivery" }
            ].map((film, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <Link to={`/films/${film.slug}`} className="group block">
                  <div className="aspect-video bg-neutral-900 relative mb-6 overflow-hidden border border-white/10 shadow-2xl">
                    <OptimizedImage 
                      src="/placeholder.jpg" 
                      alt={film.title} 
                      className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-1000" 
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-ink/30 group-hover:bg-ink/50 transition-colors">
                      <PlayCircle className="w-16 h-16 text-white opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" strokeWidth={1} />
                    </div>
                    <div className="absolute bottom-4 right-4 bg-ink/80 text-white text-xs px-2.5 py-1 rounded backdrop-blur-sm">
                      {film.duration}
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl mb-2">{film.title}</h3>
                  <div className="text-sm opacity-70 space-y-1 mb-4">
                    <p>Client: {film.client}</p>
                    <p>Role: {film.role}</p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-cream-dark py-24 md:py-32 text-center border-t border-divider">
        <div className="container-editorial">
          <ScrollReveal>
            <h2 className="font-serif text-4xl md:text-5xl text-ink mb-6">
              Some stories need time, attention and truth.
            </h2>
            <p className="text-xl text-ink-light max-w-2xl mx-auto mb-12 leading-relaxed">
              Tell us about the subject, organisation or founder journey you are preparing to document.
            </p>
            <Link to="/contact?type=film" className="btn-primary inline-flex px-12 py-5 text-lg">
              Commission a film
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
}
