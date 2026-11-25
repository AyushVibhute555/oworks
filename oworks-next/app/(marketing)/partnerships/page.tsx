import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ArrowRight, Check } from "lucide-react";

export default function PartnershipsPage() {
  return (
    <div className="flex flex-col gap-[64px] lg:gap-[112px] pb-[64px] lg:pb-[112px]">
      {/* Intro */}
      <section className="pt-[48px] lg:pt-[80px] px-5 lg:px-10 max-w-[1200px] mx-auto w-full">
        <ScrollReveal>
          <h1 className="text-[34px] lg:text-[64px] font-semibold leading-[1.1] tracking-tight mb-8 max-w-3xl">
            A clear scope. A team that stays with it.
          </h1>
          <p className="text-[18px] lg:text-[20px] text-ink-muted leading-[1.6] max-w-3xl">
            Choose a monthly programme, a focused project or a review before you begin. We tailor the priorities to your healthcare organisation and agree the work before production starts.
          </p>
        </ScrollReveal>
      </section>

      {/* Monthly Plans */}
      <section className="px-5 lg:px-10 max-w-[1200px] mx-auto w-full">
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 items-start">
            
            {/* Focus */}
            <div className="p-8 bg-surface border border-line rounded-sm">
              <h3 className="text-[20px] font-semibold mb-2">Focus</h3>
              <p className="text-[24px] mb-4 font-medium">₹60,000<span className="text-sm text-ink-muted font-normal">/month</span></p>
              <p className="text-ink-muted text-sm pb-6 border-b border-line mb-6 h-12">One specialty or a focused communication programme</p>
              
              <ul className="space-y-4 mb-8 min-h-[220px]">
                <li className="flex gap-3 text-sm"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0"/> Monthly plan</li>
                <li className="flex gap-3 text-sm"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0"/> One four-hour shoot</li>
                <li className="flex gap-3 text-sm"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0"/> Four short videos</li>
                <li className="flex gap-3 text-sm"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0"/> Four designed posts</li>
                <li className="flex gap-3 text-sm"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0"/> Instagram and Facebook scheduling</li>
                <li className="flex gap-3 text-sm"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0"/> Monthly summary</li>
              </ul>
              
              <Button href="/contact?plan=focus" variant="secondary" className="w-full border border-line">Explore Focus</Button>
            </div>

            {/* Healthcare Partner */}
            <div className="p-8 bg-surface border-2 border-ink rounded-sm shadow-sm relative md:-mt-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-ink text-surface text-xs font-semibold px-4 py-1 rounded-full whitespace-nowrap">
                Recommended for ongoing communication
              </div>
              <h3 className="text-[20px] font-semibold mb-2">Healthcare Partner</h3>
              <p className="text-[24px] mb-4 font-medium">₹85,000<span className="text-sm text-ink-muted font-normal">/month</span></p>
              <p className="text-ink-muted text-sm pb-6 border-b border-line mb-6 h-12">An ongoing hospital communication programme</p>
              
              <ul className="space-y-4 mb-8 min-h-[220px]">
                <li className="flex gap-3 text-sm"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0"/> Monthly plan</li>
                <li className="flex gap-3 text-sm"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0"/> One four-hour shoot</li>
                <li className="flex gap-3 text-sm"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0"/> Eight short videos</li>
                <li className="flex gap-3 text-sm"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0"/> Four designed posts</li>
                <li className="flex gap-3 text-sm"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0"/> Instagram and Facebook scheduling</li>
                <li className="flex gap-3 text-sm"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0"/> One monthly review and report</li>
              </ul>
              
              <Button href="/contact?plan=healthcare-partner" variant="primary" className="w-full">Discuss this partnership</Button>
            </div>

            {/* Campaign Partner */}
            <div className="p-8 bg-surface border border-line rounded-sm">
              <h3 className="text-[20px] font-semibold mb-2">Campaign Partner</h3>
              <p className="text-[24px] mb-4 font-medium">₹1,20,000<span className="text-sm text-ink-muted font-normal">/month</span></p>
              <p className="text-ink-muted text-sm pb-6 border-b border-line mb-6 h-12">A hospital with an agreed campaign priority and more production needs</p>
              
              <ul className="space-y-4 mb-8 min-h-[220px]">
                <li className="flex gap-3 text-sm"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0"/> Monthly plan</li>
                <li className="flex gap-3 text-sm"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0"/> One four-hour shoot</li>
                <li className="flex gap-3 text-sm"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0"/> Twelve short videos</li>
                <li className="flex gap-3 text-sm"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0"/> Six designed posts</li>
                <li className="flex gap-3 text-sm"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0"/> One quarterly campaign message and rollout plan</li>
                <li className="flex gap-3 text-sm"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0"/> Scheduling, review and report</li>
              </ul>
              
              <Button href="/contact?plan=campaign-partner" variant="secondary" className="w-full border border-line">Plan your campaign</Button>
            </div>
            
          </div>
          
          <div className="text-sm text-ink-muted max-w-4xl p-6 bg-surface border border-line rounded-sm">
            <p>Prices exclude applicable taxes. The listed filming allowance applies to Bengaluru or a scheduled Kalaburagi production circuit, at one location. Other travel is quoted before booking. Advertising spend, website builds, printing, interiors, events, PR, long-form films and extra versions are quoted separately.</p>
          </div>
        </ScrollReveal>
      </section>

      {/* Clarity Review */}
      <section className="px-5 lg:px-10 max-w-[1200px] mx-auto w-full">
        <ScrollReveal>
          <div className="bg-surface border border-line p-8 lg:p-12 rounded-sm max-w-4xl">
            <h2 className="text-[24px] font-semibold mb-2">Clarity Review — ₹25,000</h2>
            <p className="text-ink-muted text-[16px] mb-8">Know what to fix before you spend more. We review your positioning, public communication and priority touchpoints, then give you a focused 90-day action plan.</p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="font-semibold text-sm mb-3">Fixed scope:</h4>
                <ul className="space-y-2 text-sm text-ink-muted">
                  <li>• One leadership interview</li>
                  <li>• Desk review of one website and up to three public channels</li>
                  <li>• A positioning summary</li>
                  <li>• Five priorities</li>
                  <li>• A 90-day plan</li>
                  <li>• One presentation</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-3">Details:</h4>
                <ul className="space-y-2 text-sm text-ink-muted">
                  <li>• Target ten working days after access and inputs</li>
                  <li>• Excludes an on-site audit, ad-account forensic analysis and implementation</li>
                  <li>• Taxes extra</li>
                </ul>
              </div>
            </div>
            <Button href="/contact?plan=clarity-review" variant="secondary" className="border border-line">Start with a Clarity Review</Button>
          </div>
        </ScrollReveal>
      </section>

    </div>
  );
}
