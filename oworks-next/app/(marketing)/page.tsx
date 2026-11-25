import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-[64px] lg:gap-[112px] pb-[64px] lg:pb-[112px]">
      
      {/* Section 1 — Hero */}
      <section className="pt-[48px] lg:pt-[80px] px-5 lg:px-10 max-w-[1200px] mx-auto w-full">
        <ScrollReveal>
          <div className="max-w-3xl">
            <p className="text-ink-muted text-[16px] mb-6">Healthcare branding, marketing and experience</p>
            <h1 className="text-[34px] lg:text-[64px] font-semibold leading-[1.1] tracking-tight mb-8">
              Your healthcare brand, in capable hands.
            </h1>
            <p className="text-[18px] lg:text-[20px] text-ink-muted leading-[1.6] max-w-2xl mb-10">
              We bring brand strategy, video storytelling and marketing into one accountable partnership—so you can focus on patients, staff and your hospital.
            </p>
            <p className="text-[16px] text-ink mb-10">Based in Bengaluru. Working across Kalyan Karnataka.</p>
            
            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <Button href="/contact" variant="primary">Discuss your priorities</Button>
              <Button href="/work" variant="secondary" className="group">
                See our healthcare work <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2} className="mt-16 lg:mt-24">
          <div className="w-full aspect-video bg-line rounded-sm overflow-hidden relative group">
            {/* Using a placeholder since we don't have real assets yet */}
            <div className="absolute inset-0 bg-ink/5" />
            <div className="absolute bottom-6 left-6 text-ink-muted text-sm bg-surface/80 backdrop-blur-sm px-3 py-1.5 rounded-sm">
              Real Oworks filming or hospital work
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 2 — Confidence */}
      <section className="px-5 lg:px-10 max-w-[1200px] mx-auto w-full">
        <ScrollReveal>
          <div className="border-t border-line pt-16">
            <h2 className="text-[20px] font-medium mb-2">Over five years of focused healthcare work.</h2>
            <p className="text-ink-muted text-[16px] mb-2">Brand identities, hospital launches, doctor education and everyday communication.</p>
            <p className="text-ink-muted text-[16px] mb-12">For hospitals, specialist practices and healthcare businesses.</p>
            
            <div className="flex flex-wrap gap-x-12 gap-y-8 items-center opacity-60 grayscale">
              {/* Placeholders for logos */}
              <span className="text-xl font-medium tracking-tight">Sadbhava</span>
              <span className="text-xl font-medium tracking-tight">Bilva</span>
              <span className="text-xl font-medium tracking-tight">Kamareddy</span>
              <span className="text-xl font-medium tracking-tight">Shree Aaraike</span>
              <span className="text-xl font-medium tracking-tight">Adarsh</span>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 3 — The owner problem */}
      <section className="px-5 lg:px-10 max-w-[1200px] mx-auto w-full">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            <div>
              <h2 className="text-[32px] lg:text-[40px] font-semibold leading-[1.2] tracking-tight mb-6">
                Your hospital needs a clear voice. You need fewer things to chase.
              </h2>
            </div>
            <div>
              <p className="text-[18px] lg:text-[20px] text-ink-muted leading-[1.6] mb-10">
                Different vendors. Last-minute content. Repeated corrections. We bring the priorities, people and production into one plan, with a coordinator who keeps the work moving.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                  <span className="text-[18px]">A plan built around your hospital</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                  <span className="text-[18px]">Production scheduled around your team</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                  <span className="text-[18px]">Clear scope and approvals</span>
                </li>
              </ul>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 4 — Selected work */}
      <section className="px-5 lg:px-10 max-w-[1200px] mx-auto w-full">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-[32px] lg:text-[40px] font-semibold leading-[1.2] tracking-tight mb-6">Healthcare work with a purpose.</h2>
              <p className="text-[18px] lg:text-[20px] text-ink-muted leading-[1.6]">
                See how we turn a hospital's priorities into identities, films and communication people can understand.
              </p>
            </div>
            <Button href="/work" variant="secondary" className="group shrink-0">
              Explore our work <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { client: "Shree Aaraike", title: "Building a consistent launch identity." },
              { client: "Sadbhava", title: "Connecting the brand across hospital touchpoints." },
              { client: "Adarsh", title: "Making specialty communication clear." }
            ].map((work, i) => (
              <Link key={i} href="/work" className="group block outline-none rounded-sm">
                <div className="aspect-[4/3] bg-line mb-6 rounded-sm overflow-hidden relative transition-transform duration-200 group-hover:-translate-y-[2px] group-focus-visible:ring-2 ring-accent shadow-sm group-hover:shadow-md" />
                <h3 className="font-medium text-[18px] mb-2">{work.client}</h3>
                <p className="text-ink-muted text-[16px]">{work.title}</p>
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Section 5 — Services */}
      <section className="px-5 lg:px-10 max-w-[1200px] mx-auto w-full bg-surface py-16 lg:py-24 rounded-sm border border-line">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16 px-6 lg:px-12">
            <h2 className="text-[32px] lg:text-[40px] font-semibold leading-[1.2] tracking-tight max-w-xl">
              The right support, around one clear strategy.
            </h2>
            <Button href="/services" variant="secondary" className="group shrink-0">
              Explore services <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 px-6 lg:px-12">
            <div>
              <h3 className="text-[20px] font-semibold mb-4">Brand and marketing</h3>
              <p className="text-[16px] text-ink-muted leading-[1.6]">Make your position clear. Bring your identity, campaigns and everyday communication into one direction.</p>
            </div>
            <div>
              <h3 className="text-[20px] font-semibold mb-4">Films and video</h3>
              <p className="text-[16px] text-ink-muted leading-[1.6]">Explain expertise through doctor education, hospital stories and carefully planned production.</p>
            </div>
            <div>
              <h3 className="text-[20px] font-semibold mb-4">Websites and digital</h3>
              <p className="text-[16px] text-ink-muted leading-[1.6]">Help people understand your services and take the next step through a clear website and coordinated digital presence.</p>
            </div>
            <div>
              <h3 className="text-[20px] font-semibold mb-4">Spaces and essentials</h3>
              <p className="text-[16px] text-ink-muted leading-[1.6]">Carry your brand into signage, print and staff essentials, with specialist partners for production and technical delivery.</p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 6 — Video strength */}
      <section className="px-5 lg:px-10 max-w-[1200px] mx-auto w-full">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div className="order-2 lg:order-1 aspect-video bg-line rounded-sm relative group w-full overflow-hidden">
               <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-16 h-16 rounded-full bg-surface flex items-center justify-center text-ink shadow-sm cursor-pointer hover:scale-105 transition-transform">
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                 </div>
               </div>
               <div className="absolute bottom-4 right-4 text-surface text-sm bg-ink/80 backdrop-blur-sm px-2 py-1 rounded-sm">03:45</div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-[32px] lg:text-[40px] font-semibold leading-[1.2] tracking-tight mb-6">Real expertise deserves a well-told story.</h2>
              <p className="text-[18px] lg:text-[20px] text-ink-muted leading-[1.6] mb-10">
                We plan the questions, prepare the shoot and shape the edit. Your authorised clinical team reviews the facts. The result is clear, thoughtful video made for the audience you need to reach.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                <Button href="/films" variant="secondary" className="group">
                  Watch selected films <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button href="/contact" variant="secondary" className="group text-ink-muted">
                  Discuss a film
                </Button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 7 — Partnerships */}
      <section className="px-5 lg:px-10 max-w-[1200px] mx-auto w-full">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-[32px] lg:text-[40px] font-semibold leading-[1.2] tracking-tight mb-6">Know how the partnership starts.</h2>
              <p className="text-[18px] lg:text-[20px] text-ink-muted leading-[1.6]">
                Choose a focused monthly plan or a defined project. We agree the priorities, production allowance and review process before work begins.
              </p>
            </div>
            <Button href="/partnerships" variant="secondary" className="group shrink-0">
              Compare partnerships <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-8 bg-surface border border-line rounded-sm md:order-2 shadow-sm ring-1 ring-ink/5">
              <div className="text-xs font-semibold tracking-wide uppercase text-accent mb-4">Recommended</div>
              <h3 className="text-[20px] font-semibold mb-2">Healthcare Partner</h3>
              <p className="text-[24px] mb-8 font-medium">₹85,000<span className="text-sm text-ink-muted font-normal">/month</span></p>
              <p className="text-ink-muted text-sm pb-8 border-b border-line mb-8">An ongoing hospital communication programme</p>
              <Button href="/partnerships" variant="primary" className="w-full">Discuss this partnership</Button>
            </div>
            
            <div className="p-8 bg-surface border border-line rounded-sm md:order-1">
              <h3 className="text-[20px] font-semibold mb-2 mt-8">Focus</h3>
              <p className="text-[24px] mb-8 font-medium">₹60,000<span className="text-sm text-ink-muted font-normal">/month</span></p>
              <p className="text-ink-muted text-sm pb-8 border-b border-line mb-8">One specialty or a focused communication programme</p>
              <Button href="/partnerships" variant="secondary" className="w-full border border-line">Explore Focus</Button>
            </div>

            <div className="p-8 bg-surface border border-line rounded-sm md:order-3">
              <h3 className="text-[20px] font-semibold mb-2 mt-8">Campaign Partner</h3>
              <p className="text-[24px] mb-8 font-medium">₹1,20,000<span className="text-sm text-ink-muted font-normal">/month</span></p>
              <p className="text-ink-muted text-sm pb-8 border-b border-line mb-8">A hospital with an agreed campaign priority and more production needs</p>
              <Button href="/partnerships" variant="secondary" className="w-full border border-line">Plan your campaign</Button>
            </div>
          </div>

          <div className="text-sm text-ink-muted max-w-4xl">
            <p>Prices exclude applicable taxes. The listed filming allowance applies to Bengaluru or a scheduled Kalaburagi production circuit, at one location. Other travel is quoted before booking. Advertising spend, website builds, printing, interiors, events, PR, long-form films and extra versions are quoted separately.</p>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 8 — Process & closing */}
      <section className="px-5 lg:px-10 max-w-[1200px] mx-auto w-full">
        <ScrollReveal>
          <div className="border-t border-line pt-16 grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-[32px] font-semibold leading-[1.2] tracking-tight mb-12">A plan you can follow.<br/>A team you can reach.</h2>
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-[11px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-line before:to-transparent">
                {[
                  { step: "Understand", desc: "We begin with your hospital, audience and most important priority." },
                  { step: "Plan", desc: "We agree the scope, calendar and people responsible for approvals." },
                  { step: "Produce", desc: "We create the work and coordinate the approved rollout." },
                  { step: "Review", desc: "We report what was delivered, what the available data shows and what to do next." }
                ].map((item, i) => (
                  <div key={i} className="relative flex items-start gap-6">
                    <div className="w-6 h-6 rounded-full bg-surface border-2 border-line flex-shrink-0 z-10 mt-1" />
                    <div>
                      <h3 className="font-medium text-[18px] mb-2">{item.step}</h3>
                      <p className="text-ink-muted">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-ink-muted mt-12 bg-surface p-6 border border-line rounded-sm">
                AI supports research, transcription and production workflows. Our team checks the work, and your authorised reviewers approve clinical content.
              </p>
            </div>
            <div className="lg:pl-12 lg:border-l border-line flex flex-col justify-center">
              <h2 className="text-[32px] lg:text-[40px] font-semibold leading-[1.2] tracking-tight mb-6">What does your healthcare brand need next?</h2>
              <p className="text-[18px] lg:text-[20px] text-ink-muted leading-[1.6] mb-10">
                Tell us the priority. We will help you define a clear next step.
              </p>
              <div>
                <Button href="/contact" variant="primary">Discuss your priorities</Button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

    </div>
  );
}
