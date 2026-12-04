import { useEffect, useRef, useState } from "react";
import { Pause, Play, PlayCircle, Volume2, VolumeX } from "lucide-react";

/**
 * Interactive video showcase box playing Oworks' showreel alongside the Films & Documentaries section.
 */
export function FilmShowreelBox() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {
      setIsPlaying(false);
    });
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    const nextMuted = !isMuted;
    if (video) {
      video.muted = nextMuted;
      if (!nextMuted) {
        video.volume = 1;
        if (video.paused) {
          video
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        }
      }
    }
    setIsMuted(nextMuted);
  };

  return (
    <div className="aspect-video bg-neutral-900 relative group overflow-hidden border border-white/10 shadow-2xl">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        preload="metadata"
        poster="/hero-poster.webp"
        onClick={togglePlay}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        aria-label="Oworks showreel film"
        className="w-full h-full object-cover cursor-pointer"
      >
        <source src="/oworks-showreel.webm" type="video/webm" />
        <source src="/oworks-showreel.mp4" type="video/mp4" />
      </video>

      {/* Bottom readability scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 pointer-events-none"
      />

      {/* Center play affordance shown when paused */}
      {!isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label="Play showreel video"
          className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors hover:bg-black/40"
        >
          <PlayCircle className="w-20 h-20 text-white/95 drop-shadow-lg" strokeWidth={1.25} />
        </button>
      )}

      {/* Playback & audio controls */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause showreel video" : "Play showreel video"}
          title={isPlaying ? "Pause video" : "Play video"}
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 active:scale-95 text-white backdrop-blur-md border border-white/25 transition-all"
        >
          {isPlaying ? <Pause className="w-4 h-4" strokeWidth={1.75} /> : <Play className="w-4 h-4" strokeWidth={1.75} />}
        </button>
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute showreel video" : "Mute showreel video"}
          aria-pressed={!isMuted}
          title={isMuted ? "Turn sound on" : "Mute sound"}
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 active:scale-95 text-white backdrop-blur-md border border-white/25 transition-all"
        >
          {isMuted ? <VolumeX className="w-4 h-4" strokeWidth={1.75} /> : <Volume2 className="w-4 h-4" strokeWidth={1.75} />}
        </button>
      </div>

      {/* Caption bar */}
      <div className="absolute bottom-5 left-6 right-6 z-10 flex justify-between text-xs sm:text-sm uppercase tracking-widest text-white/90 pointer-events-none">
        <span>Institutional Film</span>
        <span>Research &amp; Production</span>
      </div>
    </div>
  );
}
