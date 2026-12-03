import type { Client } from "@/data/clients";

interface ClientCardThumbnailProps {
  client: Pick<Client, "name" | "heroImage" | "brandColours">;
  sizes?: string;
  loading?: "eager" | "lazy";
  className?: string;
}

/**
 * Computes high-contrast text color (#FAF8F5 vs #1A1A1A) against a hex background colour.
 */
function getContrastInk(hex?: string): string {
  if (!hex || !/^#[0-9a-f]{6}$/i.test(hex)) return "#FAF8F5";
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.48 ? "#1A1A1A" : "#FAF8F5";
}

export function ClientCardThumbnail({
  client,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  loading = "lazy",
  className = "",
}: ClientCardThumbnailProps) {
  if (client.heroImage) {
    return (
      <div className={`w-full h-full bg-[#F3EFE8] p-3 md:p-4 flex items-center justify-center overflow-hidden ${className}`}>
        <img
          src={client.heroImage.src}
          srcSet={client.heroImage.srcset}
          sizes={sizes}
          width={client.heroImage.width}
          height={client.heroImage.height}
          alt={client.heroImage.alt}
          loading={loading}
          decoding="async"
          className="w-full h-full object-contain drop-shadow-sm transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const bgColor = client.brandColours[0] ?? "#231F20";
  const accentColor = client.brandColours[1];
  const inkColor = getContrastInk(bgColor);

  return (
    <div
      className={`w-full h-full flex items-center justify-center px-6 py-8 relative select-none transition-transform duration-700 ease-editorial group-hover:scale-[1.02] ${className}`}
      style={{ backgroundColor: bgColor, color: inkColor }}
    >
      {accentColor && (
        <span
          aria-hidden="true"
          className="absolute top-0 right-0 w-16 h-1.5"
          style={{ backgroundColor: accentColor }}
        />
      )}
      <span className="font-serif text-xl sm:text-2xl md:text-[1.65rem] text-center leading-snug tracking-tight">
        {client.name}
      </span>
    </div>
  );
}
