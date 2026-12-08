import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "LuxePoint",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0E3B52",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}

// Required for the static export (Cloudflare); harmless for the Node.js build.
export const dynamic = "force-static";
