import type { NextConfig } from "next";

/**
 * Two build targets share this config:
 * - Default (`npm run build`): a Node.js server for `next start` — used on EC2.
 * - Static export (`npm run build:static`, sets STATIC_EXPORT=1): plain HTML in `out/` — used on Cloudflare.
 *
 * `cacheComponents` is intentionally off: every page is static, and its segment-config rules
 * (`dynamic = "force-static"`) are required by the static export of sitemap/robots/manifest.
 */
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStaticExport && {
    output: "export",
    // Cloudflare serves files as-is; there is no Next.js image optimizer at runtime.
    images: { unoptimized: true },
  }),
};

export default nextConfig;
