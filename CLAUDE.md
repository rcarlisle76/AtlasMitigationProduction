# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev              # Dev server → http://localhost:3000 (Sanity Studio at /studio)
npm run build            # Production build
npm run lint             # ESLint
npm run validate-schemas # Validate schema.org JSON-LD components
```

No test suite is configured. TypeScript checking is done via `npm run build`.

---

## Architecture

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Sanity CMS v5 · Vercel

### Route Groups

Two route groups with separate layouts:

- `src/app/(site)/` — Main website. Layout wraps all pages with `<Header>`, `<Footer>`, `<MobileCallButton>`, and `<LocalBusinessSchema>`.
- `src/app/(studio)/studio/[[...tool]]/` — Sanity Studio embedded in the app with `basePath: "/studio"` (set in `sanity.config.ts`). No site chrome.

### Sanity Data Fetching Pattern

All Sanity data goes through `src/lib/sanity/fetch-with-fallback.ts`, never the client directly. Each fetch function:

1. Checks `NEXT_PUBLIC_SANITY_PROJECT_ID` env var — if absent or set to `"your-project-id"`, returns local data immediately
2. Queries Sanity; if response is empty, falls back to local data
3. On error, warns and returns local data

This means the site works fully without env vars using local data from `src/data/`.

**Service pages are an exception** — they only use local data (`src/data/services.ts`) with no Sanity integration. Service content is hardcoded in TypeScript.

### Data Flow Summary

| Content Type | Primary Source | Fallback |
|---|---|---|
| Blog posts | Sanity `blogPost` | `src/data/blog-posts.ts` |
| Gallery items | Sanity `galleryItem` | `src/data/gallery.ts` |
| Panorama images | Sanity `panoramaImage` | `src/data/gallery.ts` |
| Testimonials | Sanity `testimonial` | `src/data/testimonials.ts` |
| Services | `src/data/services.ts` only | — |
| Locations | `src/data/locations.ts` only | — |

GROQ queries are centralized in `src/lib/sanity/queries.ts`. The Sanity client in `src/lib/sanity/client.ts` sets `revalidate: 60` in production and `0` in dev.

### SEO Schema Components

`src/components/seo/` contains JSON-LD schema.org components rendered as `<script type="application/ld+json">`:
- `LocalBusinessSchema` — injected in the (site) layout, present on every page
- `ServiceSchema` + `FAQSchema` + `HowToSchema` + `BreadcrumbSchema` — on each service page
- `ReviewSchema` + `AggregateRatingSchema` — on homepage
- `ArticleSchema` — available for blog posts

### Styling Conventions

- Tailwind CSS v4 (PostCSS plugin, not the Tailwind v3 config file)
- Custom color tokens used throughout: `atlas-primary` (brand blue), `atlas-secondary` (dark navy)
- UI primitives in `src/components/ui/` follow shadcn/ui patterns (CVA + Radix)
- `cn()` utility from `src/lib/utils.ts` for conditional class merging

### Sanity CMS

| Setting | Value |
|---|---|
| Project ID | `prkqtff7` |
| Dataset | `production` |
| Manage | https://www.sanity.io/manage/project/prkqtff7 |

Required env vars (Vercel dashboard + `.env.local` locally):
```
NEXT_PUBLIC_SANITY_PROJECT_ID=prkqtff7
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
```

The hosted `atlas-mitigation.sanity.studio` has stale config — always use the Vercel-embedded studio at `/studio`.

### Deployment

- Live: https://atlas-mitigation-testing.vercel.app
- Vercel auto-deploys on push to `main`
- `console.*` calls are stripped in production builds (`compiler.removeConsole` in `next.config.ts`)
