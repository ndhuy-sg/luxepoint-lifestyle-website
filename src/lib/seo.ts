import type { Metadata } from "next";
import { absoluteUrl, contact, site, SITE_URL } from "./site";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
};

/** Shared social card image (1200×630). Page-level openGraph replaces the root one, so it is set explicitly. */
export const SOCIAL_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "LuxePoint Lifestyle – Travel Concierge Solution: engaging customers at every touchpoint.",
};

/** Per-page metadata: title, description, canonical URL and social cards. */
export function pageMetadata({ title, description, path, keywords }: PageSeo): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      url: path,
      title: `${title} | ${site.name}`,
      description,
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: [SOCIAL_IMAGE.url],
    },
  };
}

type JsonLdObject = Record<string, unknown>;

/** Serialises JSON-LD safely for a <script> tag (escapes "<" to prevent injection). */
export const serializeJsonLd = (data: JsonLdObject | JsonLdObject[]) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

export const ORG_ID = `${SITE_URL}/#organization`;

export function organizationJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.name,
    url: SITE_URL,
    logo: absoluteUrl(site.logo),
    description: site.description,
    slogan: site.slogan,
    email: contact.email,
    telephone: contact.phoneE164,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.street,
      addressLocality: contact.address.locality,
      addressCountry: contact.address.country,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: contact.email,
      availableLanguage: ["English", "Vietnamese"],
    },
  };
}

export function websiteJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: site.name,
    url: SITE_URL,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  offers: string[];
}): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Vietnam" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: opts.name,
      itemListElement: opts.offers.map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
  };
}
