---
name: Atlas Mitigation Project Status and Open Issues
description: Known issues, incomplete content, and launch blockers discovered in the May 2026 audit
type: project
---

## Critical Issues Found in May 2026 Audit

**Geo/Brand Mismatch (Critical):**
- Homepage metadata title reads "Fire & Water Damage Restoration Acworth GA" — correct
- Hero body copy references "Acworth, Marietta, Kennesaw, and the greater Atlanta metro area" — correct
- BUT: homepage serviceAreas array has `{ city: "Powder Springs", slug: "acworth" }` — slug is wrong, should be "powder-springs"
- LocalBusinessSchema url hardcoded to `https://atlasmitigation.com` — fine once domain is live

**Contact Form Not Wired:**
- `contact-form.tsx` uses `await new Promise(resolve => setTimeout(resolve, 1500))` — fake submission, no API endpoint. Form data is silently discarded. This is a P0 lead generation blocker.

**Gallery Images Missing:**
- `gallery.ts` references `/gallery/before-1.jpg` through `/gallery/before-15.jpg` and `/gallery/after-1.jpg` through `/gallery/after-15.jpg` — only 4 real before/after pairs exist in public/gallery/ (water-damage-1, fire-damage-2, mold-3, storm-damage-4). 11 of 15 projects have broken image paths.
- Homepage gallery section explicitly shows "Image Placeholder" text — visible to users.
- Service page hero images are all placeholder divs.
- Blog post featured images are all placeholder divs.

**About Page Team Section:**
- All three team members show "Team Member" as name with generic icon — placeholder content visible to users.

**Location Page Testimonials:**
- All 14 location pages show hardcoded placeholder testimonial text: "Excellent service! They responded quickly..." with "Customer Name" — fake content visible on every city page.

**Terms of Service Page Missing:**
- Footer links to `/terms` — no page exists (will 404).

**Instagram/Social Links Incomplete:**
- Footer Instagram and LinkedIn href="#" — dead links.

**test-search page:**
- `/test-search` is a dev page that should not be indexed or accessible in production.

**Blog featured images:**
- All blog posts render a placeholder div instead of an actual image.

**What's blocking custom domain launch:**
1. Contact form has no backend — leads are lost
2. Homepage metadata still says "Acworth GA" in absolute title (acceptable but not ideal for Powder Springs HQ)
3. GSC not set up on atlasmitigation.com yet
4. No sitemap.xml verified (need to confirm next-sitemap or App Router auto-sitemap)

**Why:** These were found in the May 2026 sprint backlog audit.
**How to apply:** Prioritize contact form backend and gallery images as P0 before any public launch or ad spend.
