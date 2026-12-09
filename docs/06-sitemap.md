# VOLTERRA ENERGY — Phase 1: Complete Sitemap

```
/                              Homepage (14-section narrative, see 03-homepage-wireframe.md)
/residential-solar.html        Page 02 — Residential Solar
/commercial-solar.html         Page 03 — Commercial Solar
/ev-charging.html              Page 04 — EV Charging
/battery-storage.html          Page 05 — Battery Storage
/energy-management.html        Page 06 — Energy Management
/projects/index.html           Page 07 — Projects (editorial gallery hub)
/projects/{slug}.html          Page 07 detail — individual project detail pages
                                (count/slugs TBD once concept "projects" are defined in Phase 3;
                                 each explicitly labeled a conceptual demonstration, per brief §7)
/about.html                    Page 08 — About Volterra
/contact.html                  Page 09 — Contact / Consultation
/privacy-policy.html           Legal
/terms.html                    Legal
/404.html                      Error page
/sitemap.xml                   Generated from the above
/robots.txt                    Disallows /api/ only, matching Case Study 01's pattern
```

Thirteen page types minimum (matching Case Study 01's scope precedent), with the Projects
section being the one area whose exact page count depends on how many conceptual project
examples Phase 3 ends up producing — this will be finalized once the gallery asset count is
known, not guessed now.

## Internal linking logic

- Every service page (02–06) links to `/contact.html` with a pre-selected inquiry type
  (residential vs. commercial) where that distinction applies — same proven UX pattern as Case
  Study 01's storm/insurance-claim branching.
- Homepage sections 04–08 (wireframe) each link out to their corresponding dedicated page — the
  homepage summarizes, the dedicated pages go deep, avoiding duplicate competing content for SEO.
- Footer carries the full site map on every page (Services / Company / Legal columns), matching
  the already-proven footer pattern.

## SEO scaffolding (per brief §10)

Each page gets: a unique title/meta description, a canonical URL using a clearly-marked
placeholder domain (e.g. `https://www.volterraenergy.example/...`, following the exact same
placeholder-domain convention already established and documented in Case Study 01, pending a
real domain approval), Open Graph tags, and structured data where genuinely applicable —
`Organization`/`LocalBusiness`-equivalent schema is **not** used with invented address/review
data; only schema fields backed by real, approved brand facts get populated (service descriptions,
service area as a general region claim, not a fabricated street address).
