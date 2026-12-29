import { useEffect, useRef, type ReactNode } from "react";
import { ReactLenis, type LenisRef } from "lenis/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Global Lenis smooth-scrolling wrapper matching Home's feel (lerp 0.05, wheelMultiplier 0.8),
 * synced with GSAP ScrollTrigger across all routes while preserving native scroll inside modals and chat.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const update = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(update);

    const lenis = lenisRef.current?.lenis;
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
    }

    return () => {
      gsap.ticker.remove(update);
      lenis?.off("scroll", ScrollTrigger.update);
    };
  }, []);

  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={{
        lerp: 0.05,
        wheelMultiplier: 0.8,
        smoothWheel: true,
        autoRaf: false,
        anchors: { offset: -96 },
        prevent: (node) =>
          Boolean(node.closest(".rcb-chat-window") || node.closest('[role="dialog"]')),
      }}
    >
      {children}
    </ReactLenis>
  );
}
