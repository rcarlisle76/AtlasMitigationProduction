---
name: SEO Audit Findings — May 2026
description: Full prioritized SEO audit of Atlas Mitigation site conducted 2026-05-08
type: project
---

Audit date: 2026-05-08
Auditor: Senior Google SEO Strategist agent

## Critical Issues

1. Homepage metadata geographic mismatch — title says "Acworth GA" but physical address is Powder Springs GA. All 7 service page meta titles also say "Acworth GA." Need to pick one anchor city and standardize.

2. Homepage metadata still shows Atlanta-area content (correct) but ReviewSchema only pulls from 3 local testimonials — too thin for Google's aggregateRating trust signals.

3. Location pages have ZERO LocalBusiness schema. Only BreadcrumbSchema is injected. No GBP-linked entity schema on city pages.

4. Service pages have image placeholder divs — no real before/after images. This is a major E-E-A-T gap (no visual proof of work).

5. About page has placeholder "Team Member" names — no real staff bios, photos, or credentials shown. Critical E-E-A-T gap for YMYL-adjacent restoration content.

6. AggregateRatingSchema component exists but is NOT used anywhere on the site. ReviewSchema on homepage only calculates rating from 3 fallback testimonials.

## High Issues

7. Location pages missing FAQSchema — huge PAA/featured snippet opportunity for "[city] water damage restoration" queries.

8. Location pages missing ServiceSchema — each city page is an opportunity to create entity association between the service and the city.

9. No sitemap.xml found (not checked directly but not referenced in robots or layout). Need to verify.

10. "smoke-damage-cleanup" service referenced in fire-damage relatedServices but not linked from service area section on service pages (only lists 8 cities, all hardcoded, misses Powder Springs, Dallas, Decatur, Buckhead, Downtown Atlanta, Lawrenceville, Sandy Springs).

11. Blog article author is "Atlas Mitigation Team" with no individual byline — weak E-E-A-T for informational content.

12. Footer links "Terms of Service" to /terms — page does not appear to exist.

13. Instagram and LinkedIn social links in Footer are href="#" — broken/placeholder.

14. Location testimonials section uses hardcoded placeholder text ("Customer Name", "Excellent service!") — not real reviews.

## Medium Issues

15. No service+location intersection pages (e.g., /services/water-damage-restoration/marietta) — major local SEO gap.

16. Blog category filter uses query params (?category=) but no canonical handling per category — potential duplicate content.

17. HowToSchema on service pages lacks totalTime property — missed opportunity for rich result enhancement.

18. ServiceSchema uses @type "Service" not "HomeAndConstructionBusiness" subtype or more specific restoration type.

19. No OG images defined — all pages fall back to summary card with no image URL specified.

20. Contact page has two address cards (physical + mailing) — NAP inconsistency risk if search engines index two addresses for the same entity.

## Low Issues

21. LocalBusinessSchema uses @type "HomeAndConstructionBusiness" — consider adding sameAs for GBP URL.

22. Google verification meta tag present in root layout (good) but no GSC sitemap submission confirmed.

23. Blog categories link as ?category= query params — not crawlable category pages with their own canonical URLs.

24. BreadcrumbSchema is correctly implemented on service and location pages.
