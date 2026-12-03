import React from "react";
import { Link } from "react-router-dom";
import { OptimizedImage } from "@/components/shared/OptimizedImage";

export interface ClientLogo {
  name: string;
  slug: string;
  src: string;
  sizeClass: string;
}

export const CLIENT_LOGOS: ClientLogo[] = [
  {
    name: "Shree Aaraike Hospital",
    slug: "shree-aaraike-hospital",
    src: "/logos/Shree Aaraike Hospital logo.png",
    sizeClass: "max-h-[42px] sm:max-h-[46px] md:max-h-[50px] max-w-[145px] sm:max-w-[170px]",
  },
  {
    name: "Adarsh Hospital",
    slug: "adarsh-hospital",
    src: "/logos/Adarsh Hospital.png",
    sizeClass: "max-h-[30px] sm:max-h-[32px] md:max-h-[36px] max-w-[160px] sm:max-w-[185px]",
  },
  {
    name: "Sadbhava Hospital",
    slug: "sadbhava-hospital",
    src: "/logos/Sadbhava Hospital logo.png",
    sizeClass: "max-h-[34px] sm:max-h-[38px] md:max-h-[42px] max-w-[155px] sm:max-w-[180px]",
  },
  {
    name: "Bilva Hospital",
    slug: "bilva-hospital",
    src: "/logos/bilva hospital logo.png",
    sizeClass: "max-h-[40px] sm:max-h-[44px] md:max-h-[48px] max-w-[145px] sm:max-w-[170px]",
  },
  {
    name: "Brain and Minds Hospital",
    slug: "brain-and-minds-hospital",
    src: "/logos/brain and mind logo.png",
    sizeClass: "max-h-[38px] sm:max-h-[42px] md:max-h-[46px] max-w-[140px] sm:max-w-[160px]",
  },
  {
    name: "Brainix",
    slug: "brainix",
    src: "/logos/brainix logo.png",
    sizeClass: "max-h-[38px] sm:max-h-[42px] md:max-h-[46px] max-w-[135px] sm:max-w-[160px]",
  },
  {
    name: "Kamareddy Hospital",
    slug: "kamareddy-hospital",
    src: "/logos/Kamareddy Hospital logo.png",
    sizeClass: "max-h-[38px] sm:max-h-[42px] md:max-h-[46px] max-w-[145px] sm:max-w-[170px]",
  },
  {
    name: "Basaveshwar Hospital",
    slug: "basaveshwar-hospital",
    src: "/logos/Basaveshwar hospital logo.png",
    sizeClass: "max-h-[50px] sm:max-h-[56px] md:max-h-[62px] max-w-[95px] sm:max-w-[115px]",
  },
  {
    name: "Janani Hospital",
    slug: "janani-hospital",
    src: "/logos/javani hospital logo.webp",
    sizeClass: "max-h-[28px] sm:max-h-[30px] md:max-h-[34px] max-w-[165px] sm:max-w-[190px]",
  },
  {
    name: "Atharva Chest Hospital",
    slug: "atharva-chest-hospital",
    src: "/logos/Atharva Chest Hospital logo.webp",
    sizeClass: "max-h-[38px] sm:max-h-[42px] md:max-h-[46px] max-w-[145px] sm:max-w-[170px]",
  },
];

interface ClientMarqueeProps {
  speed?: number; // duration in seconds
  className?: string;
  pauseOnHover?: boolean;
}

export const ClientMarquee: React.FC<ClientMarqueeProps> = ({
  speed = 36,
  className = "",
  pauseOnHover = true,
}) => {
  // Duplicate array 3 times for completely seamless looping without any gaps
  const items = [...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <div
      className={`w-full overflow-hidden py-8 relative select-none ${className}`}
    >
      {/* Left/Right soft gradient fades */}
      <div className="pointer-events-none absolute top-0 left-0 h-full w-16 md:w-32 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="pointer-events-none absolute top-0 right-0 h-full w-16 md:w-32 bg-gradient-to-l from-white to-transparent z-10" />

      <div
        className={`flex items-center animate-client-marquee ${
          pauseOnHover ? "hover:[animation-play-state:paused]" : ""
        }`}
        style={{
          animationDuration: `${speed}s`,
        }}
      >
        {items.map((client, idx) => (
          <div
            key={`${client.name}-${idx}`}
            className="flex-shrink-0 px-6 sm:px-10 md:px-12 flex items-center justify-center group"
          >
            {/* Standardized visual bounding box with clickable link to case study */}
            <Link
              to={`/work/${client.slug}`}
              title={`View ${client.name} case study`}
              className="w-[150px] sm:w-[175px] md:w-[195px] h-[60px] sm:h-[68px] md:h-[74px] flex items-center justify-center transition-all duration-300 group-hover:scale-105"
            >
              <OptimizedImage
                src={client.src}
                alt={`${client.name} logo`}
                loading="lazy"
                className={`w-auto object-contain opacity-90 transition-all duration-300 ease-editorial group-hover:opacity-100 ${client.sizeClass}`}
              />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};
