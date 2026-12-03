import { Head } from "vite-react-ssg";
import {
  DEFAULT_LOCALE,
  DEFAULT_OG_IMAGE,
  INDEXABLE_ROBOTS,
  SITE_NAME,
  normalizeCanonicalUrl,
  type RouteSeoMeta,
} from "@/seo/seo.config";

export interface SeoProps extends Partial<RouteSeoMeta> {
  title: string;
  description: string;
  path: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  preloadHero?: {
    href: string;
    srcSet?: string;
    sizes?: string;
    type?: string;
  };
}

export function Seo({
  title,
  description,
  path,
  canonicalPath,
  robots = INDEXABLE_ROBOTS,
  ogType = "website",
  imageUrl = DEFAULT_OG_IMAGE.url,
  imageAlt = DEFAULT_OG_IMAGE.alt,
  jsonLd,
  preloadHero,
}: SeoProps) {
  const isNoIndex = robots.toLowerCase().includes("noindex");
  const effectiveCanonicalPath = canonicalPath ?? path;
  const canonicalUrl =
    isNoIndex && !canonicalPath ? undefined : normalizeCanonicalUrl(effectiveCanonicalPath);
  const ogUrl = normalizeCanonicalUrl(canonicalPath ?? path);

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      {path === "/" && (
        <link
          rel="preload"
          as="image"
          href="/hero-poster.webp"
          type="image/webp"
          {...({ fetchpriority: "high" } as Record<string, string>)}
        />
      )}
      {preloadHero && (
        <link
          rel="preload"
          as="image"
          href={preloadHero.href}
          {...(preloadHero.srcSet ? { imageSrcSet: preloadHero.srcSet } : {})}
          {...(preloadHero.sizes ? { imageSizes: preloadHero.sizes } : {})}
          {...(preloadHero.type ? { type: preloadHero.type } : {})}
          {...({ fetchpriority: "high" } as Record<string, string>)}
        />
      )}

      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={ogUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:alt" content={imageAlt} />
      <meta property="og:image:width" content={String(DEFAULT_OG_IMAGE.width)} />
      <meta property="og:image:height" content={String(DEFAULT_OG_IMAGE.height)} />
      <meta property="og:locale" content={DEFAULT_LOCALE} />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={imageAlt} />

      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Head>
  );
}
