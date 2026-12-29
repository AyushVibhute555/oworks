import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronDown, Info } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Seo } from "@/components/seo/Seo";
import { STATIC_PAGE_SEO } from "@/seo/seo.config";
import { getPricingPageSchema } from "@/seo/schema";
import {
  CLARITY_REVIEW,
  MONTHLY_PLANS,
  PRICING_FAQS,
  PRICING_PAGE_COPY,
  PROJECT_SERVICES,
  PURCHASING_RULES,
  SPECIALIST_PROJECTS,
  UNIT_DEFINITIONS,
} from "@/data/pricing";
import { cn } from "@/lib/utils";

const pricingSchema = getPricingPageSchema();

export default function Pricing() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <Layout>
      <Seo {...STATIC_PAGE_SEO["/pricing"]} jsonLd={pricingSchema} />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-cream-dark border-b border-divider">
        <div className="container-editorial">
          <div className="max-w-4xl">
            <ScrollReveal>
              <span className="eyebrow block mb-6 text-ink-light uppercase tracking-widest">
                {PRICING_PAGE_COPY.eyebrow}
              </span>
              <h1 className="font-serif text-5xl md:text-7xl text-ink leading-[1.08] mb-8">
                {PRICING_PAGE_COPY.heading}
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <p className="text-xl md:text-2xl text-ink-light leading-relaxed max-w-3xl mb-10">
                {PRICING_PAGE_COPY.intro}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#monthly-plans"
                  className="bg-ink text-white hover:bg-ink-light px-7 py-3.5 text-sm font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <span>Monthly partnerships</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#project-services"
                  className="border border-ink/25 bg-white text-ink hover:border-ink px-6 py-3.5 text-sm font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <span>Project starting scopes</span>
                </a>
                <a
                  href="#clarity-review"
                  className="border border-ink/25 bg-white text-ink hover:border-ink px-6 py-3.5 text-sm font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <span>Clarity Review</span>
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 1: Three Monthly Partnership Plan Cards */}
      <section id="monthly-plans" className="py-20 md:py-28 bg-white border-b border-divider">
        <div className="container-editorial">
          <ScrollReveal>
            <div className="max-w-3xl mb-14">
              <span className="eyebrow block mb-3 text-ink-light uppercase tracking-widest">
                Monthly Partnerships
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-ink leading-tight mb-4">
                Productised monthly communication plans.
              </h2>
              <p className="text-lg text-ink-light leading-relaxed">
                Three structured monthly retainers with defined shoot time, video and creative units, publishing coordination and clear exclusions.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {MONTHLY_PLANS.map((plan) => (
              <div
                id={plan.slug}
                key={plan.slug}
                className={cn(
                  "scroll-mt-28 flex flex-col border transition-all",
                  plan.mobileOrderClass,
                  plan.isRecommended
                    ? "bg-white text-ink border-ink/40 border-t-[3px] border-t-ink shadow-[0_18px_45px_-15px_rgba(35,31,32,0.12)]"
                    : "bg-cream-dark text-ink border-divider hover:border-ink/40",
                )}
              >
                <div className="p-8 md:p-10 flex flex-col flex-1">
                  {/* Fit Recommendation Badge Slot */}
                  <div className="min-h-[30px] mb-4 flex items-center">
                    {plan.badge ? (
                      <span className="inline-block rounded-full px-3.5 py-1 text-[11px] uppercase tracking-wider font-medium bg-cream-dark text-ink border border-ink/15">
                        {plan.badge}
                      </span>
                    ) : (
                      <span className="text-xs uppercase tracking-widest text-ink-muted">
                        Monthly Retainer
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-3xl text-ink mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-ink-light mb-6 leading-relaxed">
                    &ldquo;{plan.summary}&rdquo;
                  </p>

                  {/* Plain INR Price */}
                  <div className="pb-6 mb-6 border-b border-divider">
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif text-4xl md:text-5xl tracking-tight text-ink">
                        {plan.price}
                      </span>
                      <span className="text-sm text-ink-muted">
                        / {plan.billingCycle}
                      </span>
                    </div>
                    <p className="text-xs mt-2 text-ink-muted">
                      Excludes applicable taxes
                    </p>
                  </div>

                  {/* Best For */}
                  <div className="mb-6">
                    <p className="text-xs uppercase tracking-wider mb-1.5 text-ink-muted">
                      Best for
                    </p>
                    <p className="text-sm font-medium leading-relaxed text-ink">
                      {plan.bestFor}
                    </p>
                  </div>

                  {/* Included Each Month */}
                  <div className="mb-8 flex-1">
                    <p className="text-xs uppercase tracking-wider mb-3 text-ink-muted">
                      Included each month
                    </p>
                    <ul className="space-y-3">
                      {plan.included.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
                          <Check className="w-4 h-4 shrink-0 mt-1 text-ink" strokeWidth={1.75} />
                          <span className="text-ink-light">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={`/contact?type=healthcare&plan=${encodeURIComponent(plan.name)}`}
                    className={cn(
                      "w-full inline-flex items-center justify-center gap-2 py-4 px-6 text-sm font-medium transition-colors",
                      plan.isRecommended
                        ? "bg-ink text-white hover:bg-ink-light"
                        : "border border-ink bg-white text-ink hover:bg-ink hover:text-white",
                    )}
                  >
                    <span>{plan.actionLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Required Price & Exclusions Note directly below cards */}
          <div className="mt-10 p-6 md:p-8 bg-cream-dark border border-divider flex items-start gap-4">
            <Info className="w-5 h-5 text-ink shrink-0 mt-0.5" strokeWidth={1.6} />
            <p className="text-sm md:text-base text-ink-light leading-relaxed">
              <strong className="font-medium text-ink">Important scope &amp; location note:</strong>{" "}
              {PRICING_PAGE_COPY.priceNote}
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Low-Risk First Step — Clarity Review */}
      <section id="clarity-review" className="py-20 md:py-28 bg-cream-dark border-b border-divider">
        <div className="container-editorial">
          <ScrollReveal>
            <div className="p-8 md:p-14 bg-white border border-divider shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                <div className="lg:col-span-5">
                  <span className="eyebrow block mb-3 text-ink-light uppercase tracking-widest">
                    Low-Risk First Step
                  </span>
                  <h2 className="font-serif text-3xl md:text-5xl text-ink mb-4">
                    {CLARITY_REVIEW.name}
                  </h2>
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="font-serif text-4xl text-ink">{CLARITY_REVIEW.price}</span>
                    <span className="text-sm text-ink-muted">fixed fee &middot; taxes extra</span>
                  </div>
                  <p className="text-base md:text-lg text-ink-light leading-relaxed mb-8">
                    &ldquo;{CLARITY_REVIEW.summary}&rdquo;
                  </p>
                  <Link
                    to={`/contact?type=brand&plan=${encodeURIComponent(CLARITY_REVIEW.name)}`}
                    className="btn-primary inline-flex items-center gap-2"
                  >
                    <span>{CLARITY_REVIEW.actionLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="lg:col-span-7 lg:border-l lg:border-divider lg:pl-12 space-y-6">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-ink-muted mb-4">
                      Fixed scope deliverables
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {CLARITY_REVIEW.fixedScope.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-ink-light">
                          <Check className="w-4 h-4 text-ink shrink-0 mt-0.5" strokeWidth={1.75} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-divider grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-ink-muted mb-1.5">
                        Timeline
                      </p>
                      <p className="text-ink-light leading-relaxed">{CLARITY_REVIEW.turnaround}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-ink-muted mb-1.5">
                        Exclusions
                      </p>
                      <p className="text-ink-light leading-relaxed">{CLARITY_REVIEW.exclusions}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 3: Productised Project Services */}
      <section id="project-services" className="py-20 md:py-28 bg-white border-b border-divider">
        <div className="container-editorial">
          <ScrollReveal>
            <div className="max-w-3xl mb-14">
              <span className="eyebrow block mb-3 text-ink-light uppercase tracking-widest">
                Project Scopes
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-ink leading-tight mb-4">
                Productised project services.
              </h2>
              <p className="text-lg text-ink-light leading-relaxed">
                {PRICING_PAGE_COPY.projectIntro}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECT_SERVICES.map((project, idx) => (
              <ScrollReveal key={project.slug} delay={idx * 60}>
                <div
                  id={project.slug}
                  className="scroll-mt-28 h-full flex flex-col p-8 md:p-10 bg-cream-dark border border-divider hover:border-ink transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pb-6 mb-6 border-b border-divider">
                    <h3 className="font-serif text-2xl md:text-3xl text-ink">{project.name}</h3>
                    <div className="sm:text-right shrink-0">
                      <span className="text-xs uppercase tracking-wider text-ink-muted block">
                        Starting fee
                      </span>
                      <span className="font-serif text-2xl text-ink">{project.startingFee}</span>
                    </div>
                  </div>

                  <div className="mb-6 flex-1">
                    <p className="text-xs uppercase tracking-wider text-ink-muted mb-3">
                      Defined starting scope
                    </p>
                    <ul className="space-y-2.5 mb-6">
                      {project.definedScope.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-ink-light">
                          <Check className="w-4 h-4 text-ink shrink-0 mt-0.5" strokeWidth={1.75} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="text-xs uppercase tracking-wider text-ink-muted mb-2">
                      Main exclusions
                    </p>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {project.mainExclusions.join("; ")}.
                    </p>

                    {project.note && (
                      <p className="text-xs text-ink-light mt-4 pt-4 border-t border-divider leading-relaxed">
                        {project.note}
                      </p>
                    )}
                  </div>

                  <div className="pt-4">
                    <Link
                      to={`/contact?type=${project.enquiryType}&plan=${encodeURIComponent(project.name)}`}
                      className="btn-outline w-full sm:w-auto inline-flex items-center justify-center gap-2"
                    >
                      <span>{project.actionLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <p className="mt-8 text-sm text-ink-muted leading-relaxed max-w-3xl">
            {PRICING_PAGE_COPY.documentaryNote}
          </p>
        </div>
      </section>

      {/* Section 4: Specialist Projects & Scope / Unit Rules */}
      <section className="py-20 md:py-28 bg-cream-dark border-b border-divider">
        <div className="container-editorial">
          <ScrollReveal>
            <div className="max-w-3xl mb-12">
              <span className="eyebrow block mb-3 text-ink-light uppercase tracking-widest">
                Specialist Scopes &amp; Governance
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-ink leading-tight mb-4">
                Specialist projects, unit rules &amp; purchasing.
              </h2>
            </div>
          </ScrollReveal>

          {/* 3 Specialist Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
            {SPECIALIST_PROJECTS.map((item) => (
              <div
                key={item.title}
                className="p-8 bg-white border border-divider flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif text-2xl text-ink mb-4">{item.title}</h3>
                  <p className="text-sm text-ink-light leading-relaxed mb-6">{item.description}</p>
                </div>
                <Link
                  to={`/contact?type=${item.enquiryType}&plan=${encodeURIComponent(item.title)}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-ink-light transition-colors"
                >
                  <span>Discuss requirement</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>

          {/* Unit Definitions & Purchasing Rules */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 p-8 md:p-10 bg-white border border-divider">
              <h3 className="font-serif text-2xl text-ink mb-6">How monthly units are defined</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {UNIT_DEFINITIONS.map((unit) => (
                  <div key={unit.title}>
                    <h4 className="font-medium text-sm uppercase tracking-wider text-ink mb-2">
                      {unit.title}
                    </h4>
                    <p className="text-sm text-ink-light leading-relaxed">{unit.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 p-8 md:p-10 bg-white border border-divider">
              <h3 className="font-serif text-2xl text-ink mb-6">Purchasing &amp; production rules</h3>
              <ul className="space-y-3.5">
                {PURCHASING_RULES.map((rule) => (
                  <li key={rule} className="flex items-start gap-3 text-sm text-ink-light leading-relaxed">
                    <Check className="w-4 h-4 text-ink shrink-0 mt-0.5" strokeWidth={1.75} />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Frequently Asked Questions */}
      <section className="py-20 md:py-28 bg-white border-b border-divider">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4">
              <span className="eyebrow block mb-3 text-ink-light uppercase tracking-widest">
                Common Questions
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-ink leading-tight mb-4">
                Questions about plans &amp; scope.
              </h2>
              <p className="text-base text-ink-light leading-relaxed">
                Have a specific hospital or multi-specialty requirement? Share your priorities directly with our team.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-divider border-y border-divider">
              {PRICING_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left py-1 group"
                    >
                      <span className="font-serif text-xl text-ink group-hover:text-ink-light transition-colors">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "w-5 h-5 text-ink shrink-0 transition-transform duration-200",
                          isOpen && "rotate-180",
                        )}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 pr-8 text-base text-ink-light leading-relaxed">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-24 md:py-32 bg-ink text-cream text-center">
        <div className="container-editorial">
          <ScrollReveal>
            <h2 className="font-serif text-4xl md:text-6xl text-cream mb-6">
              What does your healthcare brand need next?
            </h2>
            <p className="text-xl text-cream-dark opacity-80 max-w-2xl mx-auto mb-12 leading-relaxed">
              Tell us the priority. We will help you define a clear next step—whether a Clarity Review, a one-off project or an ongoing partnership.
            </p>
            <Link
              to="/contact?type=healthcare"
              className="btn-primary bg-white text-ink hover:bg-cream inline-flex items-center gap-2 px-10 py-5 text-lg"
            >
              <span>Discuss your priorities</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
}
