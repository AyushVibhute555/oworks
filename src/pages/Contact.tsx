import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { z } from "zod";
import { Layout } from "@/components/layout/Layout";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/ui/button";
import { CheckCircle2, MapPin, Mail, Phone } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { NOINDEX_ROBOTS, STATIC_PAGE_SEO } from "@/seo/seo.config";
import { getContactPageSchema } from "@/seo/schema";
import { trackGenerateLead } from "@/lib/analytics";

// Google Apps Script web app URL (ends with /exec), set in .env and your hosting env vars
const RAW_ENQUIRY_ENDPOINT = (import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined)?.trim() || "";
const ENQUIRY_ENDPOINT = (() => {
  if (!RAW_ENQUIRY_ENDPOINT) return "";
  try {
    const parsed = new URL(RAW_ENQUIRY_ENDPOINT);
    return parsed.protocol === "https:" ? parsed.toString() : "";
  } catch {
    return "";
  }
})();

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(120, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address.").max(254, "Email is too long."),
  organisation: z.string().trim().min(1, "Please enter your organisation name.").max(160, "Organisation name is too long."),
  enquiryType: z.string().trim().min(1, "Please select an enquiry type.").max(100),
  description: z.string().trim().min(1, "Please provide a brief description.").max(3000, "Description is too long."),
  phone: z.string().trim().max(40),
  location: z.string().trim().max(120),
  role: z.string().trim().max(120),
  desiredTiming: z.string().trim().max(120),
  indicativeInvestment: z.string().trim().max(120),
  referral: z.string().trim().max(160),
});

const enquiryOptions = [
  "Healthcare communication partnership",
  "Brand or launch project",
  "Documentary or institutional film",
  "Website or digital system",
  "Interiors, signage or experience",
  "Other collaboration"
];

const emptyForm = {
  name: "",
  email: "",
  organisation: "",
  enquiryType: "",
  description: "",
  phone: "",
  location: "",
  role: "",
  desiredTiming: "",
  indicativeInvestment: "",
  referral: "",
};

export default function Contact() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const typeParam = searchParams.get("type") || searchParams.get("reason") || "";

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (typeParam) {
      const lower = typeParam.toLowerCase();
      if (lower.includes("health")) {
        setFormData((prev) => ({ ...prev, enquiryType: "Healthcare communication partnership" }));
      } else if (lower.includes("brand") || lower.includes("launch")) {
        setFormData((prev) => ({ ...prev, enquiryType: "Brand or launch project" }));
      } else if (lower.includes("film") || lower.includes("video") || lower.includes("doc")) {
        setFormData((prev) => ({ ...prev, enquiryType: "Documentary or institutional film" }));
      } else if (lower.includes("web") || lower.includes("digital")) {
        setFormData((prev) => ({ ...prev, enquiryType: "Website or digital system" }));
      } else if (lower.includes("space") || lower.includes("sign") || lower.includes("experience")) {
        setFormData((prev) => ({ ...prev, enquiryType: "Interiors, signage or experience" }));
      }
    }
  }, [typeParam]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Short-circuit silently when honeypot is populated so bots do not hit webhook quota
    if (honeypot.trim()) {
      setIsSuccess(true);
      return;
    }

    const parsed = contactSchema.safeParse(formData);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Please check your enquiry details.");
      return;
    }

    if (!ENQUIRY_ENDPOINT) {
      setError("The enquiry form is not configured yet. Please email us at connect@oworks.in.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch(ENQUIRY_ENDPOINT, {
        method: "POST",
        // text/plain avoids a CORS preflight request, which Apps Script cannot answer
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          ...parsed.data,
          website: "", // spam trap verified empty
          pageUrl: window.location.origin + window.location.pathname,
        }),
      });

      if (!res.ok) throw new Error("Submission request failed");
      const result = await res.json();
      if (!result.ok) throw new Error("Submission rejected");

      setReference(typeof result.reference === "string" ? result.reference : "");
      setIsSuccess(true);
      trackGenerateLead({
        enquiryType: parsed.data.enquiryType,
        desiredTiming: parsed.data.desiredTiming,
        indicativeInvestment: parsed.data.indicativeInvestment,
      });
    } catch {
      console.error("Enquiry submission failed.");
      setError("We could not send your enquiry. Please try again, or email us at connect@oworks.in.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setIsSuccess(false);
    setReference("");
    setError("");
    setHoneypot("");
    setFormData(emptyForm);
  };

  return (
    <Layout>
      <Seo
        {...STATIC_PAGE_SEO["/contact"]}
        robots={isSuccess ? NOINDEX_ROBOTS : STATIC_PAGE_SEO["/contact"].robots}
        jsonLd={getContactPageSchema()}
      />
      {/* Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-cream-dark border-b border-divider">
        <div className="container-editorial">
          <div className="max-w-4xl">
            <ScrollReveal>
              <span className="eyebrow block mb-6 text-ink-light uppercase tracking-widest">
                Start a Conversation
              </span>
              <h1 className="font-serif text-5xl md:text-7xl text-ink leading-[1.1] mb-8">
                Tell us what needs to become clearer.
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <p className="text-xl md:text-2xl text-ink-light leading-relaxed max-w-3xl">
                Share a little about your organisation, the problem you are trying to solve and why it matters now. We will get back to you to discuss the next step.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">

            {/* Form Column */}
            <div className="lg:col-span-8">
              <ScrollReveal>
                <div className="bg-cream-dark p-8 md:p-12 border border-divider">
                  {isSuccess ? (
                    <div className="text-center py-16">
                      <CheckCircle2 className="w-16 h-16 text-ink mx-auto mb-6" strokeWidth={1.5} />
                      <h3 className="font-serif text-3xl md:text-4xl text-ink mb-4">
                        Thank you for contacting Oworks.
                      </h3>
                      <p className="text-xl text-ink-light mb-4 max-w-lg mx-auto">
                        Your enquiry has been received. Our team will review your details and reach out to discuss the next step.
                      </p>
                      <p className="text-sm text-ink-muted mb-8 max-w-lg mx-auto">
                        {reference && (
                          <>
                            Your reference is <span className="font-medium text-ink">{reference}</span>.{" "}
                          </>
                        )}
                        A confirmation has been sent to your email.
                      </p>
                      <Button
                        onClick={resetForm}
                        variant="outline"
                        className="px-8 border-ink text-ink hover:bg-ink hover:text-white transition-colors"
                      >
                        Send another enquiry
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-8">
                      {/* Honeypot: hidden from people, bots tend to fill it */}
                      <input
                        type="text"
                        name="website"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="absolute left-[-9999px] h-0 w-0 opacity-0"
                      />

                      {/* Required Fields Section */}
                      <div className="space-y-6">
                        <p className="eyebrow text-xs uppercase tracking-wider text-ink-muted">
                          Required Information
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label htmlFor="contact-name" className="text-xs font-medium text-ink uppercase tracking-wider block mb-2">
                              Your Name <span className="text-red-500">*</span>
                            </label>
                            <input
                              id="contact-name"
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              required
                              maxLength={120}
                              placeholder="Your full name"
                              className="w-full px-4 py-3 border-b border-divider bg-transparent focus:outline-none focus:border-ink transition-colors placeholder:text-ink/30"
                            />
                          </div>
                          <div>
                            <label htmlFor="contact-email" className="text-xs font-medium text-ink uppercase tracking-wider block mb-2">
                              Email Address <span className="text-red-500">*</span>
                            </label>
                            <input
                              id="contact-email"
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              maxLength={254}
                              placeholder="name@organisation.com"
                              className="w-full px-4 py-3 border-b border-divider bg-transparent focus:outline-none focus:border-ink transition-colors placeholder:text-ink/30"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label htmlFor="contact-organisation" className="text-xs font-medium text-ink uppercase tracking-wider block mb-2">
                              Organisation / Hospital <span className="text-red-500">*</span>
                            </label>
                            <input
                              id="contact-organisation"
                              type="text"
                              name="organisation"
                              value={formData.organisation}
                              onChange={handleChange}
                              required
                              maxLength={160}
                              placeholder="Name of organisation"
                              className="w-full px-4 py-3 border-b border-divider bg-transparent focus:outline-none focus:border-ink transition-colors placeholder:text-ink/30"
                            />
                          </div>
                          <div>
                            <label htmlFor="contact-enquiry-type" className="text-xs font-medium text-ink uppercase tracking-wider block mb-2">
                              Enquiry Type <span className="text-red-500">*</span>
                            </label>
                            <select
                              id="contact-enquiry-type"
                              name="enquiryType"
                              value={formData.enquiryType}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 border-b border-divider bg-transparent focus:outline-none focus:border-ink transition-colors text-ink"
                            >
                              <option value="">Select an enquiry type</option>
                              {enquiryOptions.map((opt) => (
                                <option key={opt} value={opt}>{opt}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label htmlFor="contact-description" className="text-xs font-medium text-ink uppercase tracking-wider block mb-2">
                            Short Project Description <span className="text-red-500">*</span>
                          </label>
                          <textarea
                            id="contact-description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={4}
                            required
                            maxLength={3000}
                            placeholder="Tell us about the organisation, the problem you are solving, and why it matters now..."
                            className="w-full px-4 py-3 border-b border-divider bg-transparent focus:outline-none focus:border-ink transition-colors placeholder:text-ink/30 resize-none"
                          />
                        </div>
                      </div>

                      {/* Optional Details Accordion / Section */}
                      <div className="pt-6 border-t border-divider space-y-6">
                        <p className="eyebrow text-xs uppercase tracking-wider text-ink-muted">
                          Additional Context (Optional)
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div>
                            <label htmlFor="contact-phone" className="text-xs font-medium text-ink uppercase tracking-wider block mb-2">Phone</label>
                            <input
                              id="contact-phone"
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              maxLength={40}
                              placeholder="+91..."
                              className="w-full px-4 py-3 border-b border-divider bg-transparent focus:outline-none focus:border-ink transition-colors placeholder:text-ink/30"
                            />
                          </div>
                          <div>
                            <label htmlFor="contact-location" className="text-xs font-medium text-ink uppercase tracking-wider block mb-2">Location</label>
                            <input
                              id="contact-location"
                              type="text"
                              name="location"
                              value={formData.location}
                              onChange={handleChange}
                              maxLength={120}
                              placeholder="City / Region"
                              className="w-full px-4 py-3 border-b border-divider bg-transparent focus:outline-none focus:border-ink transition-colors placeholder:text-ink/30"
                            />
                          </div>
                          <div>
                            <label htmlFor="contact-role" className="text-xs font-medium text-ink uppercase tracking-wider block mb-2">Your Role</label>
                            <input
                              id="contact-role"
                              type="text"
                              name="role"
                              value={formData.role}
                              onChange={handleChange}
                              maxLength={120}
                              placeholder="Leadership / Medical / Marketing"
                              className="w-full px-4 py-3 border-b border-divider bg-transparent focus:outline-none focus:border-ink transition-colors placeholder:text-ink/30"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div>
                            <label htmlFor="contact-timing" className="text-xs font-medium text-ink uppercase tracking-wider block mb-2">Desired Timing</label>
                            <input
                              id="contact-timing"
                              type="text"
                              name="desiredTiming"
                              value={formData.desiredTiming}
                              onChange={handleChange}
                              maxLength={120}
                              placeholder="Immediate / Next quarter"
                              className="w-full px-4 py-3 border-b border-divider bg-transparent focus:outline-none focus:border-ink transition-colors placeholder:text-ink/30"
                            />
                          </div>
                          <div>
                            <label htmlFor="contact-investment" className="text-xs font-medium text-ink uppercase tracking-wider block mb-2">Indicative Investment</label>
                            <input
                              id="contact-investment"
                              type="text"
                              name="indicativeInvestment"
                              value={formData.indicativeInvestment}
                              onChange={handleChange}
                              maxLength={120}
                              placeholder="Budget or scale"
                              className="w-full px-4 py-3 border-b border-divider bg-transparent focus:outline-none focus:border-ink transition-colors placeholder:text-ink/30"
                            />
                          </div>
                          <div>
                            <label htmlFor="contact-referral" className="text-xs font-medium text-ink uppercase tracking-wider block mb-2">How you heard of Oworks</label>
                            <input
                              id="contact-referral"
                              type="text"
                              name="referral"
                              value={formData.referral}
                              onChange={handleChange}
                              maxLength={160}
                              placeholder="Referral / Work seen"
                              className="w-full px-4 py-3 border-b border-divider bg-transparent focus:outline-none focus:border-ink transition-colors placeholder:text-ink/30"
                            />
                          </div>
                        </div>
                      </div>

                      {error && (
                        <p role="alert" className="text-sm text-red-600">
                          {error}
                        </p>
                      )}

                      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full sm:w-auto px-12 py-6 text-base bg-ink text-white hover:bg-ink-light transition-colors"
                        >
                          {isSubmitting ? "Sending..." : "Send enquiry"}
                        </Button>
                        <p className="text-xs text-ink-muted">
                          Your information is handled according to our{" "}
                          <Link to="/privacy" className="underline hover:text-ink">
                            Privacy Notice
                          </Link>.
                        </p>
                      </div>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>

            {/* Contact Details Column */}
            <div className="lg:col-span-4 space-y-12">
              <ScrollReveal delay={100}>
                <div>
                  <h3 className="font-serif text-2xl text-ink mb-6">Oworks Studio</h3>
                  <div className="space-y-6 text-ink-light text-base leading-relaxed">
                    <div className="flex items-start gap-4">
                      <MapPin className="w-5 h-5 text-ink shrink-0 mt-1" strokeWidth={1.5} />
                      <p>
                        Oworks Marketing Tech Pvt Ltd<br />
                        985, 13th Cross, 21st Main Rd, above Heart Care Clinic, Siddanna Layout, Banashankari 2nd Stage,<br />
                        Bengaluru, Karnataka 560070
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <Mail className="w-5 h-5 text-ink shrink-0" strokeWidth={1.5} />
                      <a href="mailto:connect@oworks.in" className="hover:text-ink transition-colors">
                        connect@oworks.in
                      </a>
                    </div>

                    <div className="flex items-center gap-4">
                      <Phone className="w-5 h-5 text-ink shrink-0" strokeWidth={1.5} />
                      <a href="tel:+917892039090" className="hover:text-ink transition-colors">
                        +91 789 203 9090
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-10 border-t border-divider mt-10">
                  <h4 className="font-serif text-xl text-ink mb-4">Response Commitments</h4>
                  <p className="text-sm text-ink-muted leading-relaxed mb-4">
                    We review all enquiries thoroughly. For hospital and institutional briefs, we prepare an initial response or call within two working days.
                  </p>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}