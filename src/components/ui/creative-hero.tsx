"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Volume2, VolumeX } from "lucide-react";

const BRAND_FACE = '"Bona Nova", "Trykker", serif';

export default function CreativeHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const ambientCanvasRef = useRef<HTMLCanvasElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(console.error);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = ambientCanvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let lastDraw = 0;

    const drawAmbient = (now: number) => {
      if (
        now - lastDraw >= 90 &&
        canvas.offsetParent !== null &&
        video.readyState >= 2
      ) {
        try {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        } catch {
          // Ignore transient decode errors
        }
        lastDraw = now;
      }
      rafId = window.requestAnimationFrame(drawAmbient);
    };

    rafId = window.requestAnimationFrame(drawAmbient);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    const nextMuted = !isMuted;
    if (video) {
      video.muted = nextMuted;
      if (!nextMuted) {
        video.volume = 1;
        if (video.paused) {
          video.play().catch(console.error);
        }
      }
    }
    setIsMuted(nextMuted);
  };

  return (
    <section
      className="relative w-full h-[100dvh] min-h-[320px] md:landscape:h-screen lg:h-screen bg-[#070708] overflow-hidden flex items-center justify-center"
      style={{ fontFamily: BRAND_FACE }}
    >
      {/* Live ambient cinema backdrop on mobile/portrait so 16:9 sits seamlessly inside full-screen hero */}
      <canvas
        ref={ambientCanvasRef}
        width={32}
        height={18}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover scale-125 blur-3xl opacity-75 pointer-events-none md:landscape:hidden lg:hidden"
      />

      {/* Dark vignette scrim for crisp header & scroll indicator contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/25 to-black/80 pointer-events-none md:landscape:hidden lg:hidden"
      />

      {/* Video Stage — full-width uncropped 16:9 on mobile/portrait, fullscreen edge-to-edge on desktop */}
      <div className="relative z-10 w-full aspect-video max-h-full md:landscape:aspect-auto md:landscape:h-full lg:aspect-auto lg:h-full overflow-hidden bg-black border-y border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.85)] md:landscape:border-0 md:landscape:shadow-none lg:border-0 lg:shadow-none">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="metadata"
          poster="/hero-poster.webp"
          className="w-full h-full object-contain md:landscape:object-cover lg:object-cover"
        >
          <source src="/oworks-showreel.webm" type="video/webm" />
          <source src="/oworks-showreel.mp4" type="video/mp4" />
        </video>

        {/* Sound Toggle Button — small, bottom-left corner of the video */}
        <button
          type="button"
          onClick={toggleSound}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          aria-pressed={!isMuted}
          title={isMuted ? "Turn sound on" : "Mute sound"}
          className="absolute bottom-2.5 left-2.5 sm:bottom-3.5 sm:left-3.5 md:landscape:bottom-6 md:landscape:left-6 lg:bottom-6 lg:left-6 z-20 inline-flex items-center justify-center w-8 h-8 md:landscape:w-9 md:landscape:h-9 lg:w-9 lg:h-9 rounded-full bg-black/60 hover:bg-black/80 active:scale-95 text-white backdrop-blur-md border border-white/25 shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5 md:landscape:w-4 md:landscape:h-4 lg:w-4 lg:h-4" strokeWidth={1.75} />
          ) : (
            <Volume2 className="w-3.5 h-3.5 md:landscape:w-4 md:landscape:h-4 lg:w-4 lg:h-4" strokeWidth={1.75} />
          )}
        </button>
      </div>

      {/* Subtle Scroll Cue on Portrait Mobile/Tablet */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        aria-hidden="true"
        className="block landscape:hidden lg:hidden absolute bottom-6 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1.5 text-white/60"
        >
          <ArrowDown className="w-4 h-4" strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
}
