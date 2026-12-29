import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLenis } from "lenis/react";

export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (hash) {
      const id = hash.replace(/^#/, "");
      const timer = window.setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          if (lenis) {
            lenis.scrollTo(target, { offset: -96 });
          } else {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      }, 80);
      return () => window.clearTimeout(timer);
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, lenis]);

  return null;
}
