/**
 * Site-wide configuration and contact details.
 * Content is sourced from the "About LuxePoint Lifestyle" company profile.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://luxepoint.vn"
).replace(/\/$/, "");

export const site = {
  name: "LuxePoint Lifestyle",
  tagline: "Travel Concierge Solution",
  slogan: "Engaging customers at every touchpoint",
  description:
    "Travel concierge solution combining exclusive airport privileges with loyalty points redemption — engaging customers at every touchpoint.",
  locale: "en_US",
  logo: "/images/luxepoint-lifestyle-logo.jpg",
  copyrightYear: 2026,
} as const;

export const contact = {
  email: "info@luxepoint.vn",
  phoneDisplay: "(+84) 906 291 812",
  phoneHref: "tel:+84906291812",
  phoneE164: "+84906291812",
  address: {
    street: "No. 174 Thai Ha St., Dong Da Dist.",
    locality: "Hanoi",
    country: "VN",
    display: "No. 174 Thai Ha St., Dong Da Dist., Hanoi",
  },
} as const;

export type NavItem = { href: string; label: string };

export const mainNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/airport-privileges", label: "Airport Privileges" },
  { href: "/loyalty-redemption", label: "Loyalty Redemption" },
  { href: "/team", label: "Team & Contact" },
];

export const footerNav: NavItem[] = [
  { href: "/about", label: "About us" },
  { href: "/airport-privileges", label: "Airport Privileges & Services" },
  { href: "/loyalty-redemption", label: "Loyalty Points Redemption" },
  { href: "/team", label: "Our team" },
];

export const CONTACT_HREF = "/team#contact";

const EMAIL_BODY = [
  "Hello LuxePoint team,",
  "",
  "Company: ",
  "Your name: ",
  "Phone: ",
  "",
  "What we would like to discuss: ",
  "",
  "Thank you.",
].join("\r\n");

/** Builds a mailto: link to the company inbox with an optional subject and outline. */
export function mailto(subject?: string, withOutline = false): string {
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (withOutline) params.push(`body=${encodeURIComponent(EMAIL_BODY)}`);
  return `mailto:${contact.email}${params.length ? `?${params.join("&")}` : ""}`;
}

export const absoluteUrl = (path = "/") =>
  `${SITE_URL}${path === "/" ? "" : path}`;
