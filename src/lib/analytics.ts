declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __oworksGaLoaded?: boolean;
  }
}

const RAW_GA_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() || "";
const GA_MEASUREMENT_ID = /^(G|AW|GT)-[A-Z0-9]+$/i.test(RAW_GA_ID) ? RAW_GA_ID : "";

let gaInitialized = false;

function scheduleIdle(task: () => void) {
  if (typeof window === "undefined") return;
  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  };
  if (typeof win.requestIdleCallback === "function") {
    win.requestIdleCallback(task, { timeout: 2500 });
  } else {
    window.setTimeout(task, 1200);
  }
}

function ensureGtagQueue() {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }
}

/**
 * Initializes GA4 only when VITE_GA_MEASUREMENT_ID is supplied, deferring
 * gtag/js script loading until after window.load and browser idle.
 */
export function initAnalytics() {
  if (typeof window === "undefined" || !GA_MEASUREMENT_ID || gaInitialized) return;
  gaInitialized = true;

  ensureGtagQueue();
  window.gtag?.("js", new Date());
  window.gtag?.("config", GA_MEASUREMENT_ID, {
    send_page_view: false,
  });

  const injectGtagScript = () => {
    if (window.__oworksGaLoaded) return;
    window.__oworksGaLoaded = true;
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    document.head.appendChild(script);
  };

  if (document.readyState === "complete") {
    scheduleIdle(injectGtagScript);
  } else {
    window.addEventListener("load", () => scheduleIdle(injectGtagScript), { once: true });
  }
}

export function trackEvent(eventName: string, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined" || !GA_MEASUREMENT_ID) return;
  ensureGtagQueue();
  window.gtag?.("event", eventName, params);
}

export function trackPageView(pagePath: string, pageTitle?: string) {
  if (typeof window === "undefined" || !GA_MEASUREMENT_ID) return;
  const cleanPath = pagePath.split("#")[0] || "/";
  trackEvent("page_view", {
    page_path: cleanPath,
    page_location: `${window.location.origin}${cleanPath}`,
    page_title: pageTitle ?? document.title,
  });
}

export function trackGenerateLead(meta: {
  enquiryType?: string;
  desiredTiming?: string;
  indicativeInvestment?: string;
}) {
  trackEvent("generate_lead", {
    form_name: "contact_enquiry",
    enquiry_type: meta.enquiryType || "unspecified",
    desired_timing: meta.desiredTiming || "unspecified",
    indicative_investment: meta.indicativeInvestment || "unspecified",
  });
}

export function trackEmailClick(sourcePath: string) {
  trackEvent("click_email", {
    contact_method: "email",
    page_path: sourcePath,
  });
}

export function trackPhoneClick(sourcePath: string) {
  trackEvent("click_phone", {
    contact_method: "phone",
    page_path: sourcePath,
  });
}

export function trackWhatsAppClick(sourcePath: string) {
  trackEvent("click_whatsapp", {
    contact_method: "whatsapp",
    page_path: sourcePath,
  });
}

export function trackCtaClick(ctaLabel: string, targetPath: string, sourcePath: string) {
  trackEvent("cta_click", {
    cta_label: ctaLabel.slice(0, 80),
    target_path: targetPath,
    page_path: sourcePath,
  });
}

export function trackSocialClick(network: string, sourcePath: string) {
  trackEvent("social_click", {
    social_network: network,
    page_path: sourcePath,
  });
}

/**
 * Passive document-level delegated listener for non-PII contact, CTA, and social interactions.
 */
export function setupInteractionTracking(): () => void {
  if (typeof document === "undefined") return () => {};

  const handleClick = (event: MouseEvent) => {
    if (!GA_MEASUREMENT_ID) return;
    const anchor = (event.target as Element | null)?.closest("a[href]") as HTMLAnchorElement | null;
    if (!anchor) return;

    const rawHref = anchor.getAttribute("href") || "";
    const currentPath = window.location.pathname || "/";
    const lowerHref = rawHref.toLowerCase();

    if (lowerHref.startsWith("mailto:")) {
      trackEmailClick(currentPath);
      return;
    }

    if (lowerHref.startsWith("tel:")) {
      trackPhoneClick(currentPath);
      return;
    }

    if (lowerHref.includes("wa.me/") || lowerHref.includes("whatsapp.com")) {
      trackWhatsAppClick(currentPath);
      return;
    }

    if (
      lowerHref.includes("linkedin.com") ||
      lowerHref.includes("instagram.com") ||
      lowerHref.includes("youtube.com") ||
      lowerHref.includes("twitter.com") ||
      lowerHref.includes("x.com")
    ) {
      let host = "external";
      try {
        host = new URL(rawHref).hostname.replace(/^www\./, "");
      } catch {
        host = "social";
      }
      trackSocialClick(host, currentPath);
      return;
    }

    if (rawHref.startsWith("/contact")) {
      const label = (anchor.textContent || "Contact CTA").trim().replace(/\s+/g, " ");
      trackCtaClick(label, rawHref, currentPath);
    }
  };

  document.addEventListener("click", handleClick, { passive: true });
  return () => document.removeEventListener("click", handleClick);
}
