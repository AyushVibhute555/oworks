import { Link } from "react-router-dom";
import { OptimizedImage } from "@/components/shared/OptimizedImage";

const navLinks = [
  { name: "Work", path: "/work" },
  { name: "Healthcare", path: "/partnerships" },
  { name: "Capabilities", path: "/services" },
  { name: "Pricing", path: "/pricing" },
  { name: "About", path: "/about" },
  { name: "Industries", path: "/industries" },
  { name: "Careers", path: "/careers" },
  { name: "Insights", path: "/insights" },
  { name: "Contact", path: "/contact" },
];

const legalLinks = [
  { name: "Privacy notice", path: "/privacy" },
  { name: "Terms of service", path: "/terms" },
];

const socialLinks = [
  { name: "LinkedIn", url: "https://linkedin.com" },
  { name: "Instagram", url: "https://instagram.com" },
  { name: "YouTube", url: "https://youtube.com" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-cream-dark border-t border-divider">
      <div className="container-editorial py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Company & Description */}
          <div className="md:col-span-5">
            <Link
              to="/"
              aria-label="Oworks home"
              className="transition-opacity duration-300 hover:opacity-70 inline-block mb-4"
            >
              <OptimizedImage src="/Oworks_Black.png" alt="Oworks" className="h-10 md:h-50 w-auto object-contain" />
            </Link>
            <p className="text-base text-ink-light font-serif mb-4">
              Oworks Marketing Tech Pvt Ltd
            </p>
            <p className="text-sm text-ink-muted max-w-sm leading-relaxed mb-6">
              Healthcare communication, brand, films, digital and experience. Based in Bengaluru.
            </p>
            <div className="text-xs text-ink-muted space-y-1.5">
              <p>985, 13th Cross, 21st Main Rd, Banashankari 2nd Stage, Bengaluru, Karnataka 560070</p>
              <p>
                <a href="mailto:connect@oworks.in" className="hover:text-ink transition-colors underline underline-offset-2">
                  connect@oworks.in
                </a>
                {" · "}
                <a href="tel:+917892039090" className="hover:text-ink transition-colors">
                  +91 789 203 9090
                </a>
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation" className="md:col-span-4 md:col-start-7">
            <p className="eyebrow mb-4 text-xs uppercase tracking-wider text-ink-muted">Navigation</p>
            <div className="grid grid-cols-2 gap-y-3 gap-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-ink-light transition-colors duration-300 hover:text-ink"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </nav>

          {/* Connect & Legal */}
          <div className="md:col-span-2">
            <p className="eyebrow mb-4 text-xs uppercase tracking-wider text-ink-muted">Connect</p>
            <ul className="space-y-3 mb-6">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ink-light transition-colors duration-300 hover:text-ink"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <p className="eyebrow mb-3 text-xs uppercase tracking-wider text-ink-muted">Legal</p>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-xs text-ink-muted transition-colors duration-300 hover:text-ink"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-divider flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-xs text-ink-muted">
            © {currentYear} Oworks Marketing Tech Pvt Ltd. All rights reserved.
          </p>
          <p className="text-xs text-ink-muted">
            Bengaluru | Karnataka
          </p>
        </div>
      </div>
    </footer>
  );
}
