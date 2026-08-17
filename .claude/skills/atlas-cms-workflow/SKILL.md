---
name: atlas-cms-workflow
description: Use when adding or migrating content on the Atlas Mitigation site (blog posts, gallery photos, before/after case studies, service areas), when adding a new Sanity content type, when working on SEO metadata across pages, or when deploying changes to production. Covers the Sanity CMS architecture, local-fallback pattern, schema/Studio wiring checklist, seed script pattern, and the commit-push-verify deploy workflow used on this project.
---

# Atlas Mitigation — CMS & Deploy Workflow

This project (Next.js 16 App Router + Sanity CMS + Vercel) follows a
**Sanity-primary, local-fallback** content pattern. Read this before adding
content types, migrating hardcoded data into the CMS, or shipping changes.

## Content architecture

Every content type has three parts, always in sync:

1. **Sanity schema** — `sanity/schemas/<type>.ts`, registered in
   `sanity/schemas/index.ts`
2. **GROQ query** — `src/lib/sanity/queries.ts`
3. **Fetch-with-fallback function** — `src/lib/sanity/fetch-with-fallback.ts`,
   which checks `isSanityConfigured()`, tries the Sanity query, and falls
   back to local data in `src/data/*.ts` on empty result or error

**Existing types:** `blogPost`, `galleryItem` (before/after pairs),
`panoramaImage` (360° tours), `fieldPhoto` (single documentary photos,
supports an optional `caseStudy` grouping field), `testimonial`, `service`,
`location`, `siteSettings`. `service` and `location` are intentionally
**local-data-only** — no Sanity equivalent, don't add one without asking.

### Local dev must be connected to Sanity to test realistically

Without a `.env.local` (gitignored, not committed), the dev server only ever
uses local fallback data and **never actually exercises the Sanity path** —
this looks identical to the real thing but silently diverges from
production. Create `.env.local` with:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=prkqtff7
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
```

Restart the dev server after creating/changing it (Turbopack sometimes needs
a full restart, not just hot-reload, to pick up Studio schema/structure
changes).

## Adding a new Sanity content type — checklist

Missing any of these steps leaves the type "half-wired" — it'll work via
API but be invisible or broken in the UI. This bit us twice already:

1. Define the schema in `sanity/schemas/<type>.ts`
2. Register it in `sanity/schemas/index.ts`
3. **Add it to the Studio sidebar** — `sanity.config.ts`'s `structureTool`
   uses a hand-curated list (`S.documentTypeListItem(...)`), it does NOT
   auto-list every schema type. Forgetting this step means documents exist
   and the API works, but there's no menu item to browse/create them in
   Studio.
4. Add a GROQ query in `queries.ts` (dereference any `reference` fields you
   need, e.g. `location-> { city, state }` — a query that returns raw
   `_ref` instead of the resolved fields silently breaks display text)
5. Add a `getAll<Type>()` + `transformSanity<Type>()` pair in
   `fetch-with-fallback.ts`. Don't fabricate placeholder values (`"N/A"`,
   hardcoded `", GA"`, fake durations) when Sanity fields are empty/null —
   filter them out or leave them blank instead.
6. Wire the fetch into the actual page (server component fetches, passes
   data down as props to a client component) — nothing renders until this
   step.

## Migrating hardcoded local data into Sanity

Pattern used for both the storm-response blog post and the 41 field photos:
a one-off script in `scripts/seed-*.mjs` using `@sanity/client` directly
(not through Next.js), uploading images via `client.assets.upload()` then
creating documents via `client.create()`. Run with the token passed inline,
never written to a file:

```bash
SANITY_API_TOKEN='<token>' node scripts/seed-whatever.mjs
```

Get a token (Editor permission) from
`sanity.io/manage/project/prkqtff7/settings/api`. Ask the user for it fresh
each time rather than assuming one is available — treat it like any other
credential, don't persist it.

## SEO metadata pattern

Every page's `metadata` export must use `buildOpenGraph()` /
`buildTwitter()` from `src/lib/seo/metadata.ts`, not a hand-rolled object.
**Next.js does not deep-merge `openGraph`/`twitter` across the root layout
and a page's own metadata export** — a page that sets either key at all
replaces the whole object, silently dropping `siteName`/`locale`/`type`/
`url` inherited from the root layout. The helper restores those fields.

## Blog content: two different renderers, don't mix them up

- **Local fallback posts** (`src/data/blog-posts.ts`) use a plain string
  with a lightweight custom parser (`renderContentBlock` in
  `blog/[slug]/page.tsx`) — supports `##`/`###` headings, `- ` / `1. `
  lists, `**bold**` paragraphs, and `![alt](src)` for embedded images.
- **Real Sanity-authored posts** use Portable Text (block array), rendered
  via `src/components/sanity/PortableText.tsx`.

`isPortableText = Array.isArray(post.content)` in the page component
decides which renderer runs.

## Check for dormant components before building new UI

Components get built, then never wired to a page, and sit unused. Found
twice already: `BeforeAfterSlider` and the `getAllGalleryItems()` fetch
both existed fully working, just not imported anywhere. Before writing new
gallery/UI code, grep `src/components/` for something that already does it.

## Local testing notes

- Freshly-uploaded Sanity images are slow to optimize in Next dev mode the
  first time they're requested (large originals, on-the-fly transform, no
  cache yet) — this can make the browser automation tab appear to hang or
  time out on screenshots. It's not a bug; wait a few seconds and retry,
  don't chase it as a rendering error. Production's Vercel image CDN
  doesn't have this problem.
- Gate every change with `npx tsc --noEmit` and `npm run build` before
  calling it done.
- To restart the dev server on Windows: find and kill the process on
  port 3000 first (`netstat -ano | grep ':3000' | grep LISTENING`, then
  `taskkill //F //PID <pid>`), then `npm run dev` again — otherwise the old
  process holds the port and the new one silently fails or picks a
  different port.

## Commit & deploy workflow

- Only commit/push when the user explicitly asks.
- Vercel auto-deploys on push to `main` — there is no separate deploy step.
- After pushing, **verify the deployment rather than assuming it worked**,
  especially for pushes with large binary payloads (image uploads can make
  `git push` take minutes — run it in the background with a long timeout).
  Verify via:
  ```
  mcp__claude_ai_Vercel__list_deployments
    projectId: prj_lU0XUj42HdpRXMeaBTt8LC2a6tOI
    teamId:    team_0Jcc5YvQjHnGqoN7hYIIw8Ew
  ```
  Match the top deployment's `githubCommitSha` against the pushed commit
  and check `state` is `READY` (not `BUILDING`/`ERROR`).
- The live Studio (`/studio` on the production URL) and local Studio
  (`localhost:3000/studio`) point at the **same Sanity dataset** — content
  changes in Studio appear on both immediately regardless of deploy status.
  Only schema/code changes (new fields, new sidebar entries, new pages)
  need an actual deploy to show up live.
