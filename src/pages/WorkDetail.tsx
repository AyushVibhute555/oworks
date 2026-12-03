import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { OptimizedImage } from "@/components/shared/OptimizedImage";
import { ClientCardThumbnail } from "@/components/shared/ClientCardThumbnail";
import {
  CLIENTS,
  getClient,
  getRelated,
  type ClientGalleryItem,
} from "@/data/clients";
import { Seo } from "@/components/seo/Seo";
import { INDEXABLE_ROBOTS, NOINDEX_ROBOTS, SITE_URL } from "@/seo/seo.config";
import { getWorkDetailSchema } from "@/seo/schema";
import NotFound from "@/pages/NotFound";

export default function WorkDetail() {
  const { slug } = useParams<{ slug: string }>();
  const client = getClient(slug);

  if (!client) {
    return <NotFound />;
  }

  const currentIndex = CLIENTS.findIndex((c) => c.slug === client.slug);
  const activeIndex = currentIndex >= 0 ? currentIndex : 0;
  const prevClient =
    CLIENTS[(activeIndex - 1 + CLIENTS.length) % CLIENTS.length];
  const nextClient = CLIENTS[(activeIndex + 1) % CLIENTS.length];
  const relatedClients = getRelated(client.slug, 3);

  const groupedGallery = client.gallery.reduce<
    { category: string; categoryLabel: string; items: ClientGalleryItem[] }[]
  >((groups, item) => {
    const existing = groups.find((g) => g.category === item.category);
    if (existing) {
      existing.items.push(item);
    } else {
      groups.push({
        category: item.category,
        categoryLabel: item.categoryLabel,
        items: [item],
      });
    }
    return groups;
  }, []);

  const ogUrl = client.ogImage.startsWith("http")
    ? client.ogImage
    : `${SITE_URL}${client.ogImage}`;

  const schema = getWorkDetailSchema(client);

  return (
    <Layout>
      <Seo
        title={client.seoTitle}
        description={client.metaDescription}
        path={`/work/${client.slug}`}
        robots={client.draft ? NOINDEX_ROBOTS : INDEXABLE_ROBOTS}
        imageUrl={ogUrl}
        imageAlt={client.heroAlt}
        preloadHero={
          client.heroImage
            ? {
                href: client.heroImage.src,
                srcSet: client.heroImage.srcset,
                sizes: "(max-width: 768px) 100vw, 1280px",
                type: "image/webp",
              }
            : undefined
        }
        jsonLd={schema}
      />

      {/* Back Link & Breadcrumbs */}
      <section className="pt-32 pb-8 bg-cream-dark border-b border-divider">
        <div className="container-editorial">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/work"
              className="inline-flex items-center gap-2.5 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all healthcare work</span>
            </Link>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs uppercase tracking-widest text-ink-muted"
            >
              <Link to="/" className="hover:text-ink transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link to="/work" className="hover:text-ink transition-colors">
                Work
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">{client.name}</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Case Study Header */}
      <section className="py-16 md:py-24 bg-cream-dark border-b border-divider">
        <div className="container-editorial">
          <div className="max-w-4xl">
            <ScrollReveal>
              <div className="flex items-center gap-4 mb-8">
                {client.logo && (
                  <div className="bg-white p-3 md:p-4 rounded border border-divider shadow-sm inline-flex items-center justify-center">
                    <OptimizedImage
                      src={client.logo}
                      alt={`${client.name} logo`}
                      loading="eager"
                      className="h-8 md:h-10 w-auto max-w-[140px] md:max-w-[180px] object-contain"
                    />
                  </div>
                )}
                <div>
                  <p className="text-xl md:text-2xl font-serif text-ink">
                    {client.name}
                  </p>
                  <p className="text-xs uppercase tracking-widest text-ink-muted">
                    {client.focus}
                  </p>
                </div>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.12] mb-8">
                {client.h1}
              </h1>

              <p className="text-xl md:text-2xl text-ink-light leading-relaxed mb-12">
                {client.cardSummary}
              </p>
            </ScrollReveal>

            {/* Quick Fact Bar */}
            <ScrollReveal delay={100}>
              <div
                className={`grid grid-cols-1 ${
                  client.brandColours.length > 0 ? "sm:grid-cols-4" : "sm:grid-cols-3"
                } gap-6 pt-8 border-t border-divider`}
              >
                <div>
                  <span className="text-xs uppercase tracking-widest text-ink-muted block mb-1">
                    Client
                  </span>
                  <p className="text-base font-serif text-ink">{client.name}</p>
                </div>
                <div>
                  <span className="text-xs uppercase tracking-widest text-ink-muted block mb-1">
                    Location
                  </span>
                  <p className="text-base font-serif text-ink">{client.location}</p>
                </div>
                <div>
                  <span className="text-xs uppercase tracking-widest text-ink-muted block mb-1">
                    Focus
                  </span>
                  <p className="text-base font-serif text-ink">{client.focus}</p>
                </div>
                {client.brandColours.length > 0 && (
                  <div>
                    <span className="text-xs uppercase tracking-widest text-ink-muted block mb-1.5">
                      Palette
                    </span>
                    <div className="flex items-center gap-2">
                      {client.brandColours.map((hex) => (
                        <span
                          key={hex}
                          title={hex}
                          className="inline-flex items-center gap-1.5 text-xs text-ink-light"
                        >
                          <span
                            className="w-4 h-4 rounded-full border border-divider inline-block"
                            style={{ backgroundColor: hex }}
                          />
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Conditional Hero Visual Banner */}
      {client.heroImage && (
        <section className="bg-cream py-10 md:py-16">
          <div className="container-editorial">
            <ScrollReveal>
              <div className="relative bg-[#F3EFE8] overflow-hidden border border-divider flex items-center justify-center p-3 md:p-6">
                <img
                  src={client.heroImage.src}
                  srcSet={client.heroImage.srcset}
                  sizes="(max-width: 768px) 100vw, 1280px"
                  width={client.heroImage.width}
                  height={client.heroImage.height}
                  alt={client.heroImage.alt}
                  loading="eager"
                  decoding="async"
                  {...({ fetchpriority: "high" } as Record<string, string>)}
                  className="w-full h-auto max-h-[75vh] object-contain"
                />
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Case Study Core Body */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            {/* Left Narrative Column (strict H2 order) */}
            <div className="lg:col-span-7 space-y-16">
              <ScrollReveal>
                <div>
                  <h2 className="font-serif text-3xl md:text-4xl text-ink mb-6">
                    The brief
                  </h2>
                  <p className="text-xl text-ink-light leading-relaxed">
                    {client.brief}
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <div>
                  <h2 className="font-serif text-3xl md:text-4xl text-ink mb-6">
                    What we did
                  </h2>
                  <p className="text-xl text-ink-light leading-relaxed">
                    {client.whatWeDid}
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={150}>
                <div className="bg-cream-dark p-8 md:p-10 border border-divider">
                  <h2 className="font-serif text-3xl md:text-4xl text-ink mb-6">
                    What we delivered
                  </h2>
                  <ul className="space-y-3.5">
                    {client.deliverables.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-base md:text-lg text-ink-light"
                      >
                        <CheckCircle2 className="w-5 h-5 text-ink shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="pt-8 border-t border-divider">
                  <h2 className="font-serif text-3xl md:text-4xl text-ink mb-6">
                    The outcome
                  </h2>
                  <p className="text-xl text-ink-light leading-relaxed">
                    {client.outcome}
                  </p>
                </div>
              </ScrollReveal>

              {client.results.length > 0 && (
                <ScrollReveal delay={250}>
                  <div className="pt-8 border-t border-divider">
                    <h2 className="font-serif text-3xl md:text-4xl text-ink mb-6">
                      Results
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {client.results.map((item) => (
                        <div
                          key={item.label}
                          className="p-6 bg-cream border border-divider"
                        >
                          <p className="font-serif text-3xl text-ink mb-1">
                            {item.value}
                          </p>
                          <p className="text-sm text-ink-muted">{item.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              )}
            </div>

            {/* Right Sidebar Column */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32 space-y-8">
                <ScrollReveal delay={100}>
                  <div className="bg-cream-dark p-8 md:p-10 border border-divider">
                    <p className="font-serif text-2xl text-ink mb-5">
                      Services involved
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {client.serviceTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3.5 py-1.5 rounded-full bg-white border border-divider text-xs md:text-sm text-ink-light"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={150}>
                  <div className="p-8 bg-ink text-cream">
                    <p className="font-serif text-2xl mb-3">
                      Discuss a similar brief
                    </p>
                    <p className="text-sm text-cream-dark opacity-80 mb-6 leading-relaxed">
                      Planning a hospital launch, brand system, signage or awareness
                      campaign? Share your brief with our Bengaluru team.
                    </p>
                    <Link
                      to="/contact"
                      className="btn-primary bg-white text-ink hover:bg-cream w-full text-center block py-3.5 text-sm"
                    >
                      Discuss with our team
                    </Link>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conditional Selected Work Gallery */}
      {groupedGallery.length > 0 && (
        <section className="py-20 md:py-32 bg-cream-dark border-t border-divider">
          <div className="container-editorial">
            <div className="max-w-3xl mb-16">
              <ScrollReveal>
                <span className="eyebrow block mb-4">Project Gallery</span>
                <h2 className="font-serif text-4xl md:text-5xl text-ink mb-4">
                  Selected work
                </h2>
              </ScrollReveal>
            </div>

            <div className="space-y-16">
              {groupedGallery.map((group) => (
                <div key={group.category}>
                  <h3 className="font-serif text-2xl md:text-3xl text-ink mb-8">
                    {group.categoryLabel}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {group.items.map((img) => (
                      <div
                        key={img.id}
                        className={`bg-white border border-divider overflow-hidden flex items-center justify-center ${
                          img.category === "logo" ? "p-6 md:p-8" : ""
                        }`}
                      >
                        <img
                          src={img.src}
                          srcSet={img.srcset}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          width={img.width}
                          height={img.height}
                          alt={img.alt}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-auto object-contain"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* More Healthcare Work (Related Clients) */}
      <section
        className={`py-20 md:py-28 border-t border-divider ${
          groupedGallery.length > 0 ? "bg-white" : "bg-cream-dark"
        }`}
      >
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="eyebrow block mb-3">Continue Exploring</span>
              <h2 className="font-serif text-3xl md:text-5xl text-ink">
                More healthcare work
              </h2>
            </div>
            <Link to="/work" className="btn-outline w-fit">
              All 14 case studies
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedClients.map((rel) => (
              <Link
                key={rel.slug}
                to={`/work/${rel.slug}`}
                className="group bg-white border border-divider overflow-hidden flex flex-col h-full"
              >
                <div className="aspect-[16/11] bg-cream overflow-hidden border-b border-divider">
                  <ClientCardThumbnail client={rel} />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <p className="text-xs uppercase tracking-widest text-ink-muted mb-2">
                    {rel.location}
                  </p>
                  <p className="font-serif text-2xl text-ink mb-2 group-hover:text-ink-light transition-colors">
                    {rel.name}
                  </p>
                  <p className="text-sm text-ink-light line-clamp-2 mb-4 flex-grow">
                    {rel.cardSummary}
                  </p>
                  <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-ink pt-3 border-t border-divider">
                    <span>Explore {rel.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Start a Project CTA */}
      <section className="bg-cream py-24 md:py-28 text-center border-t border-divider">
        <div className="container-editorial">
          <ScrollReveal>
            <p className="font-serif text-4xl md:text-5xl text-ink mb-6">
              What needs to become clearer?
            </p>
            <p className="text-xl text-ink-light max-w-2xl mx-auto mb-10 leading-relaxed">
              Tell us about the organisation, project or story you are building.
            </p>
            <Link to="/contact" className="btn-primary inline-flex px-12 py-5 text-lg">
              Start a project
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Previous & Next Client Navigation */}
      <section className="py-16 md:py-24 bg-white border-t border-divider">
        <div className="container-editorial">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <Link
              to={`/work/${prevClient.slug}`}
              className="group p-6 md:p-8 border border-divider bg-cream hover:border-ink transition-colors flex flex-col justify-between"
            >
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-ink-muted mb-3">
                <ArrowLeft className="w-3.5 h-3.5 transform group-hover:-translate-x-1 transition-transform" />
                Previous client
              </span>
              <div>
                <p className="font-serif text-2xl md:text-3xl text-ink group-hover:text-ink-light transition-colors">
                  {prevClient.name}
                </p>
                <p className="text-sm text-ink-muted mt-1">{prevClient.focus}</p>
              </div>
            </Link>

            <Link
              to={`/work/${nextClient.slug}`}
              className="group p-6 md:p-8 border border-divider bg-cream hover:border-ink transition-colors flex flex-col justify-between md:text-right md:items-end"
            >
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-ink-muted mb-3">
                Next client
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </span>
              <div>
                <p className="font-serif text-2xl md:text-3xl text-ink group-hover:text-ink-light transition-colors">
                  {nextClient.name}
                </p>
                <p className="text-sm text-ink-muted mt-1">{nextClient.focus}</p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
