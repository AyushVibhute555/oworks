import type { ImgHTMLAttributes } from "react";

interface ImageDimensions {
  width: number;
  height: number;
}

const IMAGE_DIMENSIONS: Record<string, ImageDimensions> = {
  "/logos/Adarsh Hospital.png": { width: 380, height: 103 },
  "/logos/Adarsh Hospital.webp": { width: 380, height: 103 },
  "/logos/Atharva Chest Hospital logo.webp": { width: 380, height: 159 },
  "/logos/Basaveshwar hospital logo.png": { width: 380, height: 397 },
  "/logos/Basaveshwar hospital logo.webp": { width: 380, height: 397 },
  "/logos/bilva hospital logo.png": { width: 380, height: 165 },
  "/logos/bilva hospital logo.webp": { width: 380, height: 165 },
  "/logos/bilva wellness logo.png": { width: 190, height: 87 },
  "/logos/bilva wellness logo.webp": { width: 190, height: 87 },
  "/logos/brain and mind logo.png": { width: 140, height: 60 },
  "/logos/brain and mind logo.webp": { width: 140, height: 60 },
  "/logos/brainix logo.png": { width: 377, height: 179 },
  "/logos/brainix logo.webp": { width: 377, height: 179 },
  "/logos/javani hospital logo.webp": { width: 380, height: 85 },
  "/logos/Kamareddy Hospital logo.png": { width: 380, height: 148 },
  "/logos/Kamareddy Hospital logo.webp": { width: 380, height: 148 },
  "/logos/Sadbhava Hospital logo.png": { width: 380, height: 125 },
  "/logos/Sadbhava Hospital logo.webp": { width: 380, height: 125 },
  "/logos/Shree Aaraike Hospital logo.png": { width: 380, height: 185 },
  "/logos/Shree Aaraike Hospital logo.webp": { width: 380, height: 185 },
  "/Oworks_Black.png": { width: 625, height: 211 },
  "/Oworks_Black.webp": { width: 625, height: 211 },
  "/Oworks_Black_Logo.png": { width: 625, height: 149 },
  "/Oworks_Black_Logo.webp": { width: 625, height: 149 },
  "/placeholder.jpg": { width: 1200, height: 1200 },
  "/placeholder.webp": { width: 1200, height: 1200 },
  "/HOME PARTNERSHIP/Medical Content Planning Studio.png": { width: 1672, height: 941 },
  "/HOME PARTNERSHIP/Medical Content Planning Studio.webp": { width: 1672, height: 941 },
  "/HOME PARTNERSHIP/Modern Medical Video Studio Setup.png": { width: 1672, height: 941 },
  "/HOME PARTNERSHIP/Modern Medical Video Studio Setup.webp": { width: 1672, height: 941 },
  "/HOME PARTNERSHIP/3rd one.jpg": { width: 236, height: 157 },
  "/HOME PARTNERSHIP/3rd one.webp": { width: 236, height: 157 },
  "/Service/Brand and Launch Systems.jpg": { width: 736, height: 1104 },
  "/Service/Brand and Launch Systems.webp": { width: 736, height: 1104 },
  "/Service/Digital and Content Systems.jpg": { width: 736, height: 1308 },
  "/Service/Digital and Content Systems.webp": { width: 736, height: 1308 },
  "/Service/Films and Documentaries.png": { width: 720, height: 900 },
  "/Service/Films and Documentaries.webp": { width: 720, height: 900 },
  "/Service/Healthcare Communication Partnerships.jpg": { width: 736, height: 736 },
  "/Service/Healthcare Communication Partnerships.webp": { width: 736, height: 736 },
  "/Service/Spaces Signage and Experience.jpg": { width: 736, height: 1104 },
  "/Service/Spaces Signage and Experience.webp": { width: 736, height: 1104 },
};

function safeDecode(uri: string): string {
  try {
    return decodeURI(uri);
  } catch {
    return uri;
  }
}

function toWebpPath(path: string): string {
  return path.replace(/\.(png|jpe?g)$/i, ".webp");
}

export interface OptimizedImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src: string;
  pictureClassName?: string;
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  loading = "lazy",
  decoding = "async",
  pictureClassName = "contents",
  ...rest
}: OptimizedImageProps) {
  const decodedSrc = safeDecode(src);
  const dims = IMAGE_DIMENSIONS[decodedSrc];
  const isLocalRaster =
    decodedSrc.startsWith("/") && /\.(png|jpe?g)$/i.test(decodedSrc);
  const webpSrc = isLocalRaster ? toWebpPath(decodedSrc) : null;

  const imgElement = (
    <img
      src={encodeURI(decodedSrc)}
      alt={alt}
      width={width ?? dims?.width}
      height={height ?? dims?.height}
      loading={loading}
      decoding={decoding}
      {...rest}
    />
  );

  if (!webpSrc) {
    return imgElement;
  }

  return (
    <picture className={pictureClassName}>
      <source srcSet={encodeURI(webpSrc)} type="image/webp" />
      {imgElement}
    </picture>
  );
}
