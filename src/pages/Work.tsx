import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ClientCardThumbnail } from "@/components/shared/ClientCardThumbnail";
import {
  CLIENTS,
  SERVICE_TAG_TAXONOMY,
  WORK_INDEX_SEO,
} from "@/data/clients";
import { Seo } from "@/components/seo/Seo";
import { INDEXABLE_ROBOTS } from "@/seo/seo.config";
import { getInnerPageSchema } from "@/seo/schema";

const workIndexSchema = getInnerPageSchema([
  { name: "Home", path: "/" },
  { name: "Work", path: "/work" },
]);

export default function Work() {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const categories = ["All", ...SERVICE_TAG_TAXONOMY];

  const filteredClients = CLIENTS.filter((client) => {
    if (selectedFilter === "All") return true;
    return client.serviceTags.some((tag) => tag === selectedFilter);
  });

  return (
    <Layout>
      <Seo
        title={WORK_INDEX_SEO.title}
        description={WORK_INDEX_SEO.description}
        path="/work"
        robots={INDEXABLE_ROBOTS}
        jsonLd={workIndexSchema}
      />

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
                {WORK_INDEX_SEO.description}
              </p>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedFilter(cat)}
                    className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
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
            {filteredClients.map((client, index) => (
              <ScrollReveal key={client.slug} delay={(index % 3) * 100}>
                <Link
                  to={`/work/${client.slug}`}
                  className="group flex flex-col h-full"
                >
                  <div className="aspect-[16/11] bg-cream mb-6 overflow-hidden border border-divider relative">
                    <ClientCardThumbnail client={client} />
                    <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors duration-500 pointer-events-none" />
                  </div>

                  <div className="flex flex-col flex-grow">
                    <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-widest text-ink-muted mb-2.5">
                      <span className="truncate">{client.focus}</span>
                      <span className="shrink-0">{client.location.split(",")[0]}</span>
                    </div>

                    <h2 className="font-serif text-2xl md:text-3xl text-ink mb-3 group-hover:text-ink-light transition-colors">
                      {client.name}
                    </h2>

                    <p className="text-ink-light line-clamp-2 leading-relaxed mb-4">
                      {client.cardSummary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6 flex-grow content-start">
                      {client.serviceTags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] leading-tight text-ink-light bg-cream border border-divider/80 rounded-full px-2.5 py-1"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="inline-flex items-center gap-2 text-sm font-medium text-ink group-hover:text-ink-light pt-4 border-t border-divider">
                      <span>View {client.name} case study</span>
                      <ArrowRight
                        size={14}
                        className="transform group-hover:translate-x-1 transition-transform"
                      />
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
