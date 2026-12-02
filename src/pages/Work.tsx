import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { OptimizedImage } from "@/components/shared/OptimizedImage";
import { CASE_STUDIES } from "@/data/work";
import { Seo } from "@/components/seo/Seo";
import { STATIC_PAGE_SEO } from "@/seo/seo.config";
import { getInnerPageSchema } from "@/seo/schema";

const workIndexSchema = getInnerPageSchema([
  { name: "Home", path: "/" },
  { name: "Work", path: "/work" },
]);

export default function Work() {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");

  const categories = ["All", "Healthcare", "Communication", "Brand", "Film", "Digital", "Experience"];

  const filteredStudies = CASE_STUDIES.filter((study) => {
    if (selectedFilter === "All") return true;
    const filterLower = selectedFilter.toLowerCase();
    const catLower = study.category.toLowerCase();
    const titleLower = study.title.toLowerCase();
    const scopeLower = (study.scope || []).join(" ").toLowerCase();

    if (filterLower === "healthcare") return true; // All existing projects in portfolio are healthcare
    if (filterLower === "communication") {
      return catLower.includes("communication") || scopeLower.includes("communication") || titleLower.includes("communication");
    }
    if (filterLower === "brand") {
      return catLower.includes("brand") || catLower.includes("launch") || catLower.includes("identity") || scopeLower.includes("identity");
    }
    if (filterLower === "film") {
      return catLower.includes("film") || catLower.includes("video") || scopeLower.includes("film") || scopeLower.includes("video");
    }
    if (filterLower === "digital") {
      return catLower.includes("digital") || scopeLower.includes("website") || scopeLower.includes("digital");
    }
    if (filterLower === "experience") {
      return catLower.includes("experience") || scopeLower.includes("wayfinding") || scopeLower.includes("signage");
    }
    return true;
  });

  return (
    <Layout>
      <Seo {...STATIC_PAGE_SEO["/work"]} jsonLd={workIndexSchema} />
      {/* Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-cream-dark border-b border-divider">
        <div className="container-editorial">
          <div className="max-w-4xl">
            <ScrollReveal>
              <span className="eyebrow block mb-6 text-ink-light uppercase tracking-widest">
                Portfolio
              </span>
              <h1 className="font-serif text-5xl md:text-7xl text-ink leading-[1.1] mb-8">
                Selected work. Connected outcomes.
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <p className="text-xl md:text-2xl text-ink-light leading-relaxed max-w-3xl mb-12">
                Explore projects across ongoing healthcare communication, brand systems, films, digital platforms, signage and physical experience.
              </p>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedFilter(cat)}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                      selectedFilter === cat
                        ? "bg-ink text-cream shadow-sm"
                        : "bg-white text-ink-light border border-divider hover:border-ink hover:text-ink"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container-editorial">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {filteredStudies.map((study, index) => (
              <ScrollReveal key={study.slug} delay={(index % 3) * 100}>
                <Link to={`/work/${study.slug}`} className="group flex flex-col h-full block">
                  <div className="aspect-[16/11] bg-cream mb-6 overflow-hidden border border-divider relative">
                    <OptimizedImage 
                      src={study.cardImage} 
                      alt={study.client} 
                      className="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors duration-500" />
                    
                    {/* Client logo floating badge */}
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3.5 py-2 rounded shadow-sm border border-divider/60 flex items-center justify-center">
                      <OptimizedImage 
                        src={study.logo} 
                        alt={`${study.client} logo`}
                        className="h-6 w-auto max-w-[90px] object-contain" 
                      />
                    </div>

                    <div className="absolute bottom-4 right-4 bg-ink/80 text-white text-xs px-2.5 py-1 rounded backdrop-blur-sm font-medium">
                      {study.year}
                    </div>
                  </div>

                  <div className="flex flex-col flex-grow">
                    <div className="flex items-center justify-between text-xs uppercase tracking-widest text-ink-muted mb-2.5">
                      <span>{study.category}</span>
                      <span>{study.location.split(',')[0]}</span>
                    </div>

                    <h2 className="font-serif text-2xl md:text-3xl text-ink mb-3 group-hover:text-ink-light transition-colors line-clamp-1">
                      {study.client}
                    </h2>
                    
                    <p className="text-ink-light line-clamp-2 leading-relaxed mb-6 flex-grow">
                      {study.description}
                    </p>

                    <div className="inline-flex items-center gap-2 text-sm font-medium text-ink group-hover:text-ink-light pt-4 border-t border-divider">
                      <span>View case study</span>
                      <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
                    </div>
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
              What needs to become clearer?
            </h2>
            <p className="text-xl text-ink-light max-w-2xl mx-auto mb-12 leading-relaxed">
              Tell us about the organisation, project or story you are building.
            </p>
            <Link to="/contact" className="btn-primary inline-flex px-12 py-5 text-lg">
              Start a project
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
}
