# LuxePoint Lifestyle — Website

Marketing website for **LuxePoint Lifestyle**, a travel concierge solution that combines airport privileges with loyalty points redemption.

Built with **Next.js 16 (App Router)**, **React 19** and **TypeScript**. Every page is statically prerendered.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About / Why us |
| `/airport-privileges` | Airport Privileges & Services (Gold & Diamond package, lounge network) |
| `/loyalty-redemption` | Loyalty Points Redemption (SkyJoy / SkyPoint) |
| `/team` | Team & Contact (email-only contact at `#contact`) |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (all pages prerendered)
npm start          # serve the production build
npm run lint
```

### Environment

Copy `.env.example` to `.env.local` and set the public site URL. It is used for canonical URLs, the sitemap, `robots.txt`, Open Graph tags and structured data.

```bash
NEXT_PUBLIC_SITE_URL=https://luxepoint.vn
```

## Deployment

Two build targets — see **[DEPLOY.md](DEPLOY.md)** (Vietnamese) for step-by-step guides:

| Target | Build | Output |
| --- | --- | --- |
| **Cloudflare** (static, recommended) | `npm run build:static` (`STATIC_EXPORT=1`) | `out/` served by Cloudflare Workers static assets |
| **AWS EC2** (Node.js server) | `npm run build` | `.next/`, run with `next start` behind Nginx |

Cloudflare:

- `wrangler.jsonc` — serves `out/` with `/about` → `about.html` and a 404 page; `npm run preview:cloudflare` / `npm run deploy:cloudflare`
- `public/_headers` — security headers and long-term caching for hashed assets
- Automatic deploys via Cloudflare Workers Builds connected to GitHub (build `npm run build:static`, deploy `npx wrangler deploy`)

AWS EC2:

- `.github/workflows/deploy.yml` — lint, type-check and both builds on every push and pull request; deploys `main` to EC2 over SSH once the `DEPLOY_ENABLED` variable and EC2 secrets are set
- `deploy/deploy.sh` — server-side deploy: fetch, install, build, restart, health check
- `deploy/luxepoint.service`, `deploy/nginx/luxepoint.conf` — systemd service and Nginx reverse proxy

## SEO

- Per-page `title`, `description`, canonical URL, Open Graph and Twitter cards (`src/lib/seo.ts`)
- `sitemap.xml`, `robots.txt` and web manifest generated from `src/app/sitemap.ts`, `robots.ts`, `manifest.ts`
- JSON-LD structured data: `Organization` and `WebSite` (all pages), `BreadcrumbList` (inner pages), `Service` (service pages), `Person` (team)
- Semantic HTML: one `<h1>` per page, ordered headings, landmark regions, breadcrumb navigation, accessible table
- Optimised images with `next/image` and self-hosted fonts with `next/font` (Be Vietnam Pro)
- Favicon, Apple touch icon and a 1200×630 social sharing image in `src/app/`

## Project structure

```
src/
  app/            routes, layout, global styles, metadata files
  components/     Header, Footer, PageHero, CtaBanner, NextSteps, CopyEmailButton, Icon, ui helpers
  content/        page content (company, airport, loyalty, team)
  lib/            site config (contact details, navigation) and SEO helpers
public/images/    logo and team photos
```

To update contact details or navigation, edit `src/lib/site.ts`. Page copy lives in `src/content/`.
