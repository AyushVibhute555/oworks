import type { Service } from "@/data/services";
import { WORK_INDEX_SEO, type Client } from "@/data/clients";
import { CLARITY_REVIEW, MONTHLY_PLANS, PROJECT_SERVICES } from "@/data/pricing";
import {
  HEALTHCARE_BRANDING_KEYWORDS,
  ORGANIZATION_FACTS,
  SITE_NAME,
  SITE_URL,
  normalizeCanonicalUrl,
} from "@/seo/seo.config";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function getOrganizationSchema() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_URL}/#organization`,
    name: ORGANIZATION_FACTS.name,
    alternateName: ORGANIZATION_FACTS.alternateName,
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: `${SITE_URL}/icon-512.png`,
      width: 512,
      height: 512,
      caption: SITE_NAME,
    },
    image: `${SITE_URL}/og-image.png`,
    description: ORGANIZATION_FACTS.description,
    founder: {
      "@type": "Person",
      name: ORGANIZATION_FACTS.founder,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: ORGANIZATION_FACTS.streetAddress,
      addressLocality: ORGANIZATION_FACTS.addressLocality,
      addressRegion: ORGANIZATION_FACTS.addressRegion,
      postalCode: ORGANIZATION_FACTS.postalCode,
      addressCountry: ORGANIZATION_FACTS.addressCountry,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: ORGANIZATION_FACTS.telephone,
      email: ORGANIZATION_FACTS.email,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Kannada", "Hindi"],
    },
    areaServed: ORGANIZATION_FACTS.areaServed,
  };
}

export function getWebSiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    alternateName: ORGANIZATION_FACTS.name,
    inLanguage: "en-IN",
    keywords: HEALTHCARE_BRANDING_KEYWORDS.join(", "),
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function getHomeSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [getOrganizationSchema(), getWebSiteSchema()],
  };
}

export function createBreadcrumbSchema(items: BreadcrumbItem[], pagePath?: string) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${normalizeCanonicalUrl(pagePath ?? items[items.length - 1]?.path ?? "/")}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: normalizeCanonicalUrl(item.path),
    })),
  };
}

export function getInnerPageSchema(
  breadcrumbs: BreadcrumbItem[],
  extraNodes: Record<string, unknown>[] = []
) {
  const leafPath = breadcrumbs[breadcrumbs.length - 1]?.path ?? "/";
  return {
    "@context": "https://schema.org",
    "@graph": [createBreadcrumbSchema(breadcrumbs, leafPath), ...extraNodes],
  };
}

export function getContactPageSchema() {
  return getInnerPageSchema(
    [
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ],
    [
      {
        "@type": "ContactPage",
        "@id": `${SITE_URL}/contact#webpage`,
        url: `${SITE_URL}/contact`,
        name: "Contact Oworks",
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#organization` },
      },
    ]
  );
}

export function getServicesIndexSchema(servicesList: Service[]) {
  return getInnerPageSchema(
    [
      { name: "Home", path: "/" },
      { name: "Capabilities", path: "/services" },
    ],
    servicesList.map((service) => ({
      "@type": "Service",
      "@id": `${SITE_URL}/services/${service.slug}#service`,
      name: service.name,
      serviceType: service.category,
      description: service.intro,
      url: `${SITE_URL}/services/${service.slug}`,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: ORGANIZATION_FACTS.areaServed,
    }))
  );
}

export function getServiceDetailSchema(service: Service) {
  return getInnerPageSchema(
    [
      { name: "Home", path: "/" },
      { name: "Capabilities", path: "/services" },
      { name: service.name, path: `/services/${service.slug}` },
    ],
    [
      {
        "@type": "Service",
        "@id": `${SITE_URL}/services/${service.slug}#service`,
        name: service.name,
        serviceType: service.category,
        description: service.intro,
        url: `${SITE_URL}/services/${service.slug}`,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: ORGANIZATION_FACTS.areaServed,
      },
    ]
  );
}

export function getWorkIndexSchema(clients: Client[]) {
  return getInnerPageSchema(
    [
      { name: "Home", path: "/" },
      { name: "Work", path: "/work" },
    ],
    [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/work#collection`,
        url: `${SITE_URL}/work`,
        name: WORK_INDEX_SEO.title,
        description:
          "Healthcare branding work by Oworks Marketing Tech for hospitals and clinics in Kalaburagi (Gulbarga), Bengaluru, Sindhanur and Kerala.",
        inLanguage: "en-IN",
        keywords: HEALTHCARE_BRANDING_KEYWORDS.join(", "),
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: {
          "@type": "ItemList",
          "@id": `${SITE_URL}/work#list`,
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          numberOfItems: clients.length,
          itemListElement: clients.map((client, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: client.name,
            url: `${SITE_URL}/work/${client.slug}`,
          })),
        },
      },
    ]
  );
}

export function getWorkDetailSchema(client: Client) {
  const imageUrl = client.ogImage.startsWith("http")
    ? client.ogImage
    : `${SITE_URL}${client.ogImage}`;

  return getInnerPageSchema(
    [
      { name: "Home", path: "/" },
      { name: "Work", path: "/work" },
      { name: client.name, path: `/work/${client.slug}` },
    ],
    [
      {
        "@type": "CreativeWork",
        "@id": `${SITE_URL}/work/${client.slug}#case-study`,
        name: client.h1,
        description: client.metaDescription,
        url: `${SITE_URL}/work/${client.slug}`,
        image: imageUrl,
        creator: { "@id": `${SITE_URL}/#organization` },
        about: {
          "@type": "Organization",
          name: client.name,
        },
        keywords: client.keywords.join(", "),
        ...(client.mentionsKannada ? { inLanguage: ["en", "kn"] } : {}),
      },
    ]
  );
}

export function getPricingPageSchema() {
  const offers = [
    ...MONTHLY_PLANS.map((plan) => ({
      "@type": "Offer",
      name: `${plan.name} Monthly Partnership`,
      description: `${plan.bestFor}. Includes: ${plan.included.join(", ")}.`,
      price: plan.priceNumeric,
      priceCurrency: "INR",
      url: `${SITE_URL}/pricing#${plan.slug}`,
    })),
    {
      "@type": "Offer",
      name: CLARITY_REVIEW.name,
      description: CLARITY_REVIEW.summary,
      price: CLARITY_REVIEW.priceNumeric,
      priceCurrency: "INR",
      url: `${SITE_URL}/pricing#clarity-review`,
    },
    ...PROJECT_SERVICES.map((proj) => ({
      "@type": "Offer",
      name: proj.name,
      description: `Defined starting scope: ${proj.definedScope.join(", ")}.`,
      price: proj.feeNumeric,
      priceCurrency: "INR",
      url: `${SITE_URL}/pricing#${proj.slug}`,
    })),
  ];

  return getInnerPageSchema(
    [
      { name: "Home", path: "/" },
      { name: "Pricing", path: "/pricing" },
    ],
    [
      {
        "@type": "Service",
        "@id": `${SITE_URL}/pricing#offer-catalog`,
        name: "Healthcare Marketing Plans and Pricing",
        provider: { "@id": `${SITE_URL}/#organization` },
        url: `${SITE_URL}/pricing`,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Oworks Healthcare Partnerships & Pricing Scopes",
          itemListElement: offers,
        },
      },
    ],
  );
}
