# VOLTERRA ENERGY — Phase 2.8: Technical Architecture & Implementation Roadmap (confirmed)

Supersedes `07-technical-architecture-roadmap.md`'s "repository not yet created" status — the
repository now exists (`soltects-hub/Soltects-Case-Study-02`), attached to this session with push
access, cloned, empty except for this `docs/` planning set. No site code has been written or
committed, per your explicit "do not begin full website coding yet."

## Stack (unchanged from Phase 1 decision)

Static, zero-build HTML/CSS/JS. New dependency: Three.js (hero scene only), vendored locally the
same way GSAP was for Case Study 01. Reused: GSAP 3 + ScrollTrigger and the proven interaction
primitives named throughout this doc set.

## Planned repository layout

```
site/
  index.html, residential-solar.html, commercial-solar.html, ev-charging.html,
  battery-storage.html, energy-management.html, about.html, contact.html,
  privacy-policy.html, terms.html, 404.html
  projects/index.html, projects/{slug}.html
  css/tokens.css        VOLTERRA tokens — the CSS block in docs/10 goes here verbatim
  css/base.css
  css/volt.css           Component system described in docs/11
  js/main.js, js/volt.js, js/ecosystem-explorer.js, js/calculator.js,
     js/three-hero.js, js/gallery.js, js/process.js
  js/vendor/gsap/, js/vendor/three/
  images/                Phase 3 output
  worker/index.js, wrangler.toml   Cloudflare demo-API endpoint, same zero-retention
                                    pattern already proven for Case Study 01
docs/                    This Phase 1 + Phase 2 planning set (01–15), continuing
                          sequentially through later phases exactly as Case Study 01 did
```

## Repository isolation — confirmed

This session now has push access to exactly two repositories: `Soltects-Case-Study-01` and
`Soltects-Case-Study-02`. All VOLTERRA work happens in the latter only. Case Study 01,
`soltects-hub/Soltects` (the main production site), and both Baraka Events repositories are not
touched by anything in this plan and were not read, cloned, or modified while preparing it.

## Roadmap status

| Phase | Status |
|---|---|
| 1 — Reference audit | Done, approved |
| 2 — Creative direction | **This response, awaiting approval** |
| 3 — Visual asset creation | Not started |
| 4 — Homepage development | Not started |
| 5 — Remaining pages | Not started |
| 6 — Interactive features | Not started |
| 7 — Responsive optimization | Not started |
| 8 — Quality assurance | Not started |
| 9 — Portfolio documentation | Not started |
| 10 — Deployment readiness | Not started |

## What happens at Phase 2 approval

This Phase 2 response (docs 08–15) is committed to the repository as-is once sent, so the design
record exists in version control regardless of how long review takes — matching the same
practice already used for Case Study 01's own planning documents. No site code is written until
you explicitly approve and ask for Phase 3/4 to begin.
