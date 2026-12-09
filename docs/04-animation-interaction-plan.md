# VOLTERRA ENERGY — Phase 1: Animation & Interaction Plan

Per your decision: none of this is reverse-engineered from the reference (confirmed to have no
GSAP/3D/custom-cursor system — audit §1). This is original VOLTERRA creative direction, built on
the same engineering foundation already proven in Case Study 01, extended deliberately further
where the luxury positioning justifies it.

## Tooling decision

**GSAP 3 + ScrollTrigger**, vendored locally exactly as in Case Study 01 (same licensing
already documented and cleared there — standard no-charge license, no new legal review needed).
**Three.js**, added new for this project specifically for the hero's 3D centerpiece — the one
genuinely new dependency, justified by the brief's explicit 3D requirement and used narrowly (one
scene, not a 3D framework sprinkled throughout). No Lenis/Locomotive smooth-scroll library —
Case Study 01 deliberately avoided scroll-hijacking libraries and that reasoning still applies;
native scroll stays native.

## A. Intro animations
- Wordmark reveal: VOLTERRA / ENERGY lines fade+rise in sequence (first line, then second,
  ~80ms stagger), same mechanism as Case Study 01's `data-reveal-cinema="rise"` primitive.
- Hero headline: word-by-word or line-by-line staggered reveal, GSAP `fromTo` + ScrollTrigger-free
  (plays once on load, not scroll-gated, since it's the very first thing seen).
- 3D centerpiece entrance: progressive reveal — low-poly/placeholder frame visible immediately,
  full scene fades/resolves in once loaded (see §3D below for the full loading contract).
- First-section transition: smooth opacity/transform handoff into section 02, no hard cut.

## B. Scroll animations
- Reused, proven primitives from Case Study 01: fade-rise and clip-path mask reveals
  (`data-reveal-cinema`), subtle parallax (`data-parallax`, capped at 0.85–0.95× scroll speed —
  same restraint principle, "motion should be fluid and restrained," applies here too).
- New for this project: a **progressive diagram animation** for the Energy Ecosystem Explorer
  (wireframe §06) — connecting lines between nodes draw in (SVG `stroke-dashoffset` animation,
  GSAP-driven, not Three.js) as a node is selected or scrolled into view.
- Sticky/pinned storytelling: exactly one deliberate pinned section (the "How it works" timeline,
  wireframe §10), same restraint rule as Case Study 01 ("pinning used once, deliberately").

## C. Micro-interactions
- Button hover: lime fill darkens to `--lime-deep` (not a layered glow/gradient trick — simple,
  premium, confident).
- Animated arrows on links/buttons (small horizontal translate on hover, CSS-only, no JS needed).
- Card hover: subtle lift (`translateY(-4px)` + shadow deepen), applied consistently across every
  card type for a unified motion language (brief's explicit "consistent motion language"
  requirement).
- Navigation indicator: active/current-section underline or dot, animates position on scroll
  (ScrollTrigger-driven active-state tracking, not just `:hover`).

## D. Section transitions
- Background color/tone handoffs between light (`--ivory`) and dark (`--midnight`) sections use a
  short cross-fade on the outgoing/incoming section's edge rather than a hard color-swap line —
  gives the "elegant transition frame" the brief asks for without inventing a gimmick.

## E. Interactive cursor
Since the reference has no custom cursor to reverse-engineer, this is 100% original VOLTERRA
work, built conservatively per the brief's own caution ("remain subtle, accessible and
functional"):
- A small circular cursor-follower (CSS transform + `requestAnimationFrame`-smoothed position,
  not a heavy library), default state nearly invisible.
- Contextual label states: "Explore" (hovering the ecosystem explorer), "View Project" (gallery
  items), "Discover" (service cards), "Close" (open overlays/lightboxes).
- **Hard rule, non-negotiable per the brief**: `pointer: coarse` (touch) devices get zero custom
  cursor code — native tap targets and touch feedback only. Detected once via `matchMedia` at
  page load, not re-checked per interaction (touch capability doesn't change mid-session on a
  given device). `prefers-reduced-motion` also disables the follower's smoothing animation
  (position updates instantly, not via eased interpolation) even on devices that keep it.

## 3D hero visual — load contract (per brief §4, "3D visual direction")

A single, purposeful scene — **not** generic rotating geometry. Leading concept: an abstracted,
low-poly architectural roofline with a solar-panel grid that catches a slow, subtle light sweep,
and/or a thin animated "energy flow" line tracing from roof → an implied battery node → an implied
EV node (echoing the brief's "connected energy ecosystem" language, rendered as a hero-scale
visual rather than the explorer diagram's literal UI form).

Mandatory technical contract, each item independently testable in Phase 7/8:
1. **Progressive load**: the 2D hero layout (wordmark, headline, CTA) renders and is fully usable
   immediately; the Three.js canvas loads asynchronously and fades in once ready — never blocks
   First Contentful Paint.
2. **Graceful fallback**: if WebGL is unavailable, or the 3D bundle fails to load, a static
   original illustration (from the same visual-asset pass, see asset plan §7) takes its place —
   same layout, no broken space.
3. **Mobile**: either a simplified/lower-poly scene or the static fallback by default on narrow
   viewports — decided empirically in Phase 7 once real performance numbers exist, not assumed
   now.
4. **`prefers-reduced-motion`**: scene renders in its resolved end-state with no continuous
   animation loop (same principle as Case Study 01's reduced-motion handling, applied to WebGL
   instead of CSS/GSAP).
5. **Performance budget**: target the 3D bundle (Three.js + scene assets) under roughly 300KB
   gzipped and tested against the Lighthouse Performance 90+ target *with the 3D scene active* —
   if it can't hit that target, the static fallback becomes the default experience and 3D becomes
   a progressive enhancement rather than the primary path. This will be measured, not assumed, in
   Phase 8.
