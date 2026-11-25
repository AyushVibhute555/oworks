"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "About", href: "/about" },
];

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-200",
        isScrolled
          ? "h-[60px] bg-bg/80 backdrop-blur-md border-b border-line"
          : "h-[72px] bg-bg"
      )}
    >
      <div className="max-w-[1200px] mx-auto px-5 lg:px-10 h-full flex items-center justify-between">
        <Link
          href="/"
          className="text-xl font-semibold tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
        >
          Oworks
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-[16px] transition-colors relative group outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm",
                pathname.startsWith(link.href)
                  ? "text-ink font-medium"
                  : "text-ink-muted hover:text-ink"
              )}
            >
              {link.label}
              <span
                className={cn(
                  "absolute -bottom-1 left-0 h-[1.5px] bg-ink transition-all duration-150",
                  pathname.startsWith(link.href) ? "w-full" : "w-0 group-hover:w-full"
                )}
              />
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href="/contact" variant="primary">
            Discuss your priorities
          </Button>
        </div>

        {/* Mobile menu button placeholder */}
        <button className="md:hidden p-2 -mr-2 text-ink">
          <span className="sr-only">Open menu</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        </button>
      </div>
    </header>
  );
}
