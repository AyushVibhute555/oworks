import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const sampleArticles = [
  {
    title: "Healthcare Communication Beyond the Feed",
    topic: "Healthcare Communication",
    summary: "Why hospital communication requires clinical involvement, factual governance and patient dignity rather than social media trends.",
    author: "Oworks Editorial",
    date: "November 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "The Architecture of Hospital Wayfinding",
    topic: "Signage & Experience",
    summary: "How environmental typography and clear departmental hierarchy ease patient anxiety from parking to consultation.",
    author: "Oworks Spatial",
    date: "October 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1587370560942-ad2a04eabb6d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Research-Led Documentary Storytelling",
    topic: "Films",
    summary: "How investigative research and patient dignity create institutional films that stay with audiences long after viewing.",
    author: "Oworks Films",
    date: "September 2024",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Insights() {
  return (
    <Layout>
      {/* Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-cream-dark border-b border-divider">
        <div className="container-editorial">
          <div className="max-w-4xl">
            <ScrollReveal>
              <span className="eyebrow block mb-6 text-ink-light uppercase tracking-widest">
                Perspectives
              </span>
              <h1 className="font-serif text-5xl md:text-7xl text-ink leading-[1.1] mb-8">
                Useful thinking for organisations that need to communicate clearly.
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <p className="text-xl md:text-2xl text-ink-light leading-relaxed max-w-3xl">
                Perspectives on healthcare communication, hospital brands, storytelling, digital information, signage and experience.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Articles Listing */}
      <section className="py-20 md:py-32 bg-white border-b border-divider">
        <div className="container-editorial">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {sampleArticles.map((article, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="flex flex-col h-full border border-divider bg-cream-dark/30 hover:bg-cream-dark transition-colors">
                  <div className="aspect-[16/10] bg-cream overflow-hidden border-b border-divider">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <div className="p-8 flex flex-col flex-grow justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs uppercase tracking-widest text-ink-muted mb-3">
                        <span>{article.topic}</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="font-serif text-2xl text-ink mb-3 leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-sm text-ink-light leading-relaxed mb-6">
                        {article.summary}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-divider flex items-center justify-between text-xs text-ink-muted">
                      <span>{article.author}</span>
                      <span>{article.date}</span>
                    </div>
                  </div>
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
              Start a conversation
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
}
