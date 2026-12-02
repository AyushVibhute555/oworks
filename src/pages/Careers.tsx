import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/seo/Seo";
import { STATIC_PAGE_SEO } from "@/seo/seo.config";
import { getInnerPageSchema } from "@/seo/schema";

const careersSchema = getInnerPageSchema([
  { name: "Home", path: "/" },
  { name: "Careers", path: "/careers" },
]);

export default function Careers() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [urlError, setUrlError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUrlError("");
    try {
      const parsed = new URL(portfolioUrl.trim());
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        setUrlError("Please enter a valid http:// or https:// URL.");
        return;
      }
    } catch {
      setUrlError("Please enter a valid http:// or https:// URL.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  return (
    <Layout>
      <Seo {...STATIC_PAGE_SEO["/careers"]} jsonLd={careersSchema} />
      {/* Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-cream-dark border-b border-divider">
        <div className="container-editorial">
          <div className="max-w-4xl">
            <ScrollReveal>
              <span className="eyebrow block mb-6 text-ink-light uppercase tracking-widest">
                Careers & Practice
              </span>
              <h1 className="font-serif text-5xl md:text-7xl text-ink leading-[1.1] mb-8">
                Help build work that earns attention.
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <p className="text-xl md:text-2xl text-ink-light leading-relaxed max-w-3xl mb-6">
                Oworks brings together strategy, design, film, technology and experience. We value curiosity, ownership, craft, reliability and the ability to make complex ideas clear.
              </p>
              <p className="text-base text-ink-muted leading-relaxed">
                Based in Bengaluru, with role-specific production travel across Karnataka where confirmed.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Application Invitation & Form */}
      <section className="py-20 md:py-32 bg-white border-b border-divider">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
            <div className="lg:col-span-5">
              <ScrollReveal>
                <span className="eyebrow block mb-4 text-ink-light uppercase tracking-widest">
                  Expression of Interest
                </span>
                <h2 className="text-3xl md:text-4xl font-serif text-ink leading-tight mb-6">
                  Show us the work you are proud of.
                </h2>
                <p className="text-lg text-ink-light leading-relaxed mb-6">
                  Show us the work you are proud of, explain the decisions behind it and tell us what kind of problem you want to become exceptional at solving.
                </p>
                <p className="text-sm text-ink-muted leading-relaxed">
                  We welcome expressions of interest across design, motion, field video production, editorial strategy and technology.
                </p>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7">
              <ScrollReveal delay={100}>
                <div className="p-8 md:p-12 bg-cream-dark border border-divider">
                  {isSuccess ? (
                    <div className="text-center py-12">
                      <CheckCircle2 className="w-16 h-16 text-ink mx-auto mb-6" strokeWidth={1.5} />
                      <h3 className="font-serif text-3xl text-ink mb-4">Application Received</h3>
                      <p className="text-lg text-ink-light mb-8 max-w-md mx-auto">
                        Thank you for sharing your work. Our team reviews all submissions and will be in touch if there is an aligned opportunity.
                      </p>
                      <Button
                        onClick={() => {
                          setIsSuccess(false);
                          setPortfolioUrl("");
                          setUrlError("");
                        }}
                        variant="outline"
                        className="border-ink text-ink"
                      >
                        Submit another note
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label htmlFor="career-name" className="text-xs font-medium text-ink uppercase tracking-wider block mb-2">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="career-name"
                          type="text"
                          required
                          maxLength={120}
                          placeholder="Your name"
                          className="w-full px-4 py-3 border-b border-divider bg-transparent focus:outline-none focus:border-ink transition-colors placeholder:text-ink/30"
                        />
                      </div>

                      <div>
                        <label htmlFor="career-email" className="text-xs font-medium text-ink uppercase tracking-wider block mb-2">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="career-email"
                          type="email"
                          required
                          maxLength={254}
                          placeholder="name@example.com"
                          className="w-full px-4 py-3 border-b border-divider bg-transparent focus:outline-none focus:border-ink transition-colors placeholder:text-ink/30"
                        />
                      </div>

                      <div>
                        <label htmlFor="career-discipline" className="text-xs font-medium text-ink uppercase tracking-wider block mb-2">
                          Area of Interest <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="career-discipline"
                          required
                          className="w-full px-4 py-3 border-b border-divider bg-transparent focus:outline-none focus:border-ink transition-colors text-ink"
                        >
                          <option value="">Select discipline</option>
                          <option value="Design & Motion">Design & Motion</option>
                          <option value="Film & Video Production">Film & Video Production</option>
                          <option value="Healthcare Communication">Healthcare Communication</option>
                          <option value="Digital & Technology">Digital & Technology</option>
                          <option value="Operations & Project Coordination">Operations & Project Coordination</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="career-portfolio" className="text-xs font-medium text-ink uppercase tracking-wider block mb-2">
                          Portfolio / Website Link <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="career-portfolio"
                          type="url"
                          required
                          maxLength={500}
                          value={portfolioUrl}
                          onChange={(e) => setPortfolioUrl(e.target.value)}
                          placeholder="https://yourportfolio.com"
                          className="w-full px-4 py-3 border-b border-divider bg-transparent focus:outline-none focus:border-ink transition-colors placeholder:text-ink/30"
                        />
                        {urlError && (
                          <p role="alert" className="text-xs text-red-600 mt-1">
                            {urlError}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="career-intro" className="text-xs font-medium text-ink uppercase tracking-wider block mb-2">
                          Short Introduction <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          id="career-intro"
                          rows={4}
                          required
                          maxLength={2000}
                          placeholder="Tell us about the problems you like solving and what you are proud of..."
                          className="w-full px-4 py-3 border-b border-divider bg-transparent focus:outline-none focus:border-ink transition-colors placeholder:text-ink/30 resize-none"
                        />
                      </div>

                      <div className="pt-4">
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full py-6 text-base bg-ink text-white hover:bg-ink-light transition-colors"
                        >
                          {isSubmitting ? "Submitting..." : "Send application"}
                        </Button>
                      </div>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="bg-ink py-20 text-center text-cream">
        <div className="container-editorial">
          <ScrollReveal>
            <h2 className="font-serif text-3xl md:text-4xl text-cream mb-4">
              Have a question about working at Oworks?
            </h2>
            <p className="text-cream-dark/80 text-lg mb-8">
              Reach out directly to connect@oworks.in
            </p>
            <Link to="/contact" className="btn-primary bg-white text-ink hover:bg-cream inline-flex">
              Contact us
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
}
