import Link from "next/link";
import { Button } from "@/components/ui/Button";

const FOOTER_LINKS = {
  Services: [
    { label: "Brand and marketing", href: "/services/healthcare-branding" },
    { label: "Films and video", href: "/services/healthcare-video-production" },
    { label: "Websites and digital", href: "/services/healthcare-websites" },
    { label: "Spaces and essentials", href: "/services/healthcare-brand-experience" },
  ],
  Work: [
    { label: "Selected work", href: "/work" },
    { label: "Films", href: "/films" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Partnerships", href: "/partnerships" },
    { label: "Insights", href: "/insights" },
    { label: "Careers", href: "#" }, // Update if vacancies exist
  ],
};

export function Footer() {
  return (
    <footer className="bg-surface border-t border-line mt-24">
      <div className="max-w-[1200px] mx-auto px-5 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          
          <div className="lg:col-span-2">
            <Link href="/" className="text-xl font-semibold tracking-tight">
              Oworks
            </Link>
            <p className="mt-6 text-ink-muted text-[16px] max-w-sm">
              Healthcare branding, marketing and experience partner. Based in Bengaluru, working across Kalyan Karnataka.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-[16px] mb-6">Services</h3>
            <ul className="space-y-4">
              {FOOTER_LINKS.Services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-ink-muted hover:text-ink transition-colors text-[16px]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[16px] mb-6">Work</h3>
            <ul className="space-y-4">
              {FOOTER_LINKS.Work.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-ink-muted hover:text-ink transition-colors text-[16px]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[16px] mb-6">Company</h3>
            <ul className="space-y-4">
              {FOOTER_LINKS.Company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-ink-muted hover:text-ink transition-colors text-[16px]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-line flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="text-ink-muted text-[16px]">
            <p>[VERIFY email] · [VERIFY phone] · [VERIFY office/hours]</p>
          </div>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-ink-muted hover:text-ink transition-colors text-[16px]">Privacy</Link>
            <Link href="/terms" className="text-ink-muted hover:text-ink transition-colors text-[16px]">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
