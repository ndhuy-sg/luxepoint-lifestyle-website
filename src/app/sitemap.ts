import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

/** Last content update; bump when page content changes. */
const LAST_MODIFIED = "2026-11-29";

const routes: { path: string; priority: number; changeFrequency: "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/airport-privileges", priority: 0.9, changeFrequency: "monthly" },
  { path: "/loyalty-redemption", priority: 0.9, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "yearly" },
  { path: "/team", priority: 0.7, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified: LAST_MODIFIED,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}

// Required for the static export (Cloudflare); harmless for the Node.js build.
export const dynamic = "force-static";
