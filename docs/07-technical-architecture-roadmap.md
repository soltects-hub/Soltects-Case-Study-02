# VOLTERRA ENERGY — Phase 1: Technical Architecture & Development Roadmap

## Stack decision

Same foundation as Case Study 01, reused deliberately rather than re-litigated: **static,
zero-build-step HTML/CSS/JS**, no framework. This isn't inertia — it's the right call again for
the same reasons documented in Case Study 01 (full control over markup/performance, zero
build-tool risk, trivial Cloudflare/Vercel deployment, nothing to go stale). The one new addition
is **Three.js**, vendored locally the same way GSAP was for Case Study 01 (install via npm into a
scratch dir, copy the built file in, document the license — Three.js is MIT-licensed, no concern
there).

**New dependencies for this project**: Three.js (hero 3D scene only). **Reused from Case Study
01's proven system**: GSAP 3 + ScrollTrigger, the reveal/parallax/pin primitives, the draggable
gallery pattern, the before/after-style interaction pattern (repurposed for a "system
before/after" or similar comparison if useful), the multi-step form pattern, the floating-CTA and
cookie-consent components (restyled, not re-engineered).

## Repository

`soltects-hub/Soltects-Case-Study-02` — **a request to create this repository was blocked by this
session's own safety controls** (repository creation was flagged as an action needing your direct
action rather than an autonomous one). See the summary at the end of this response for exactly
what's needed to unblock it. Everything in this Phase 1 response exists as local planning
documents right now, ready to go into that repository's `docs/` the moment it exists.

## File architecture (planned, mirrors Case Study 01's structure for portfolio consistency)

```
site/
  index.html, residential-solar.html, commercial-solar.html, ev-charging.html,
  battery-storage.html, energy-management.html, about.html, contact.html,
  privacy-policy.html, terms.html, 404.html
  projects/index.html, projects/{slug}.html
  css/tokens.css          VOLTERRA design tokens (02-design-system.md, as CSS custom properties)
  css/base.css            Shared component system
  js/main.js              Nav, forms, shared interactions
  js/three-hero.js         3D hero scene (isolated, lazy-loaded, independently fallback-able)
  js/ecosystem-explorer.js Energy Ecosystem Explorer component
  js/calculator.js         Solar Savings Calculator component
  js/vendor/gsap/          Vendored GSAP + ScrollTrigger
  js/vendor/three/         Vendored Three.js
  images/                  Generated visual assets (Phase 3)
  api/                     Demo consultation-form endpoint(s) — see integrity note below
docs/
  01-reference-audit.md ... 07-technical-architecture-roadmap.md  (this Phase 1 deliverable)
  (continuing the same numbered-docs convention as Case Study 01)
```

## Consultation form — integrity requirement from the brief (§8F)

"Do not collect, store or transmit personal information" is a *stricter* requirement than Case
Study 01's original demo forms (which validated and logged a little non-PII metadata to Vercel's
runtime logs) — it matches exactly the stricter standard already built and shipped for Case Study
01's **Cloudflare Worker** endpoint (zero logging, simulated-success response, explicit on-page
disclosure). That exact pattern — not Case Study 01's original Vercel-function pattern — is the
right starting template for VOLTERRA's consultation form backend, reused directly rather than
designed from scratch.

## Interactive features — engineering notes

- **Energy Ecosystem Explorer**: SVG-based diagram + GSAP for connecting-line draw-in animation;
  no WebGL needed here (reserve Three.js for the hero only, per the brief's "avoid unnecessary
  dependencies").
- **Solar Savings Calculator**: plain JS, client-side only, no backend call — inputs (bill
  amount, property type, ZIP, usage assumption) feed a transparent, visible formula with assumptions
  shown inline, not a black-box number. Every output is explicitly ranged ("illustrative estimate,
  not a quote") per brief §8B — this is a content/disclosure requirement as much as an engineering
  one.
- **EV Charger Explorer**: content-driven tabs/cards (reuses the `explorer-cinema` tab pattern
  already built for Case Study 01), populated only with real, generic, unbranded charger
  categories (Level 1/Level 2/DC fast, in general terms) — never invented specific product specs.
- **Project Gallery**: direct reuse of Case Study 01's gallery component (pointer-events
  drag-to-scroll, proven and bug-fixed already).

## Development roadmap (brief §13, with status)

| Phase | Status |
|---|---|
| 1 — Reference audit | **This response.** |
| 2 — Creative direction | **This response** (design system, §02 of this doc set). |
| 3 — Visual asset creation | Not started — waiting on your design-direction approval. |
| 4 — Homepage development | Not started. |
| 5 — Remaining pages | Not started. |
| 6 — Interactive features | Not started. |
| 7 — Responsive optimization | Not started. |
| 8 — Quality assurance | Not started. |
| 9 — Portfolio documentation | Not started. |
| 10 — Deployment readiness | Not started. |

Phases 3 onward do not begin until you've reviewed and approved the direction in this Phase 1
response, per your own explicit instruction.

## Quality targets (carried from brief §11, unchanged — restated here as the standing bar every
later phase is measured against)

Lighthouse Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+, on every page, with
the 3D hero scene active — not a "3D off" best-case number. Verified with actual Lighthouse runs
and actual Playwright-driven interaction tests at implementation time, exactly as done throughout
Case Study 01 — never asserted without a real run backing it up.
