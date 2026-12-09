# VOLTERRA ENERGY — Phase 2.5: Animation & Interaction Specifications

Exact values. Reused primitives carry their proven Case Study 01 values unchanged (no reason to
re-tune a solved problem); new primitives get first-pass values here, to be confirmed empirically
once built (Phase 6/7), consistent with this project's standing rule of never asserting a timing
value without testing it.

## Reused primitives (exact values, unchanged from Case Study 01)

| Token | Value |
|---|---|
| `--ease-cinema` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `--ease` (general UI) | `cubic-bezier(0.2, 0.7, 0.2, 1)` |
| `--dur-fast` | 150ms |
| `--dur-base` | 250ms |
| `--dur-slow` | 600ms |
| `--dur-cinema` | 900ms |
| Fade-rise reveal | GSAP `fromTo`, `opacity 0→1` + `y 48px→0`, duration 0.9s, ease `power3.out`, ScrollTrigger `start: "top 85%"`, `toggleActions: "play none none none"` |
| Mask reveal | `clip-path: inset(0 0 100% 0) → inset(0 0 0% 0)`, duration 1.1s, ease `power4.inOut` |
| Parallax | `yPercent` scrub, speed range 0.85–0.95×, `scrollTrigger: { scrub: true }` |

## New: 3D hero scene

- Entrance: scene opacity 0→1 over 800ms once the Three.js scene reports first-frame-rendered,
  `ease-cinema` curve, synchronized with (not before) the 2D headline's own reveal so nothing
  feels like it's waiting on the other.
- Idle motion: slow continuous rotation/drift, full cycle ≥18s (intentionally slow — "subtle
  background movement" per the brief, never fast enough to compete with the headline for
  attention).
- Scroll-out: scene scale/opacity reduces slightly (not a hard cut) as the hero section leaves
  the viewport, `scrollTrigger: { scrub: true }`, same mechanism as the 2D parallax layers so the
  3D and 2D elements move in visually consistent lockstep.

## New: custom cursor

- Follower position: `requestAnimationFrame`-driven lerp toward the real cursor position, lerp
  factor 0.18 (produces a soft, premium trailing feel without noticeable lag) — `prefers-reduced-
  motion` sets this to 1 (instant, no smoothing).
- Label state transition: 150ms opacity/scale fade between states (`--dur-fast`), no bounce/spring
  — confident and quiet, matching the brand-personality brief.
- `pointer: coarse` devices: the entire cursor system is not instantiated (checked once via
  `matchMedia` at load, per `04-animation-interaction-plan.md` §E) — zero JS cost on touch
  devices, not just visually hidden.

## New: Energy Ecosystem Explorer

- Node selection: clicking a node (Solar/Storage/EV/Usage) sets its state to active; the
  connecting path between the previously-active and newly-active node animates via SVG
  `stroke-dashoffset` from full-offset to 0, duration 500ms, ease `power2.inOut`.
- The explanation panel height-animates open (not a hard show/hide), duration 350ms, `ease-cinema`.
- Auto-advance: none by default — this is a deliberately user-driven exploration, not an
  autoplaying carousel, consistent with "intelligent interactions" over decorative ones.

## New: "How it works" pinned timeline

Direct reuse of `.process-pin`'s mechanics (ScrollTrigger `pin: true`, horizontal `x` tween scrubbed
to scroll progress, progress-bar width tied to `self.progress`) — ported with VOLTERRA's own
numeral/typography styling, no mechanical changes needed.

## Reduced motion & no-JS (hard requirements, both independently tested at implementation time)

- `prefers-reduced-motion: reduce`: every GSAP tween, the 3D scene's idle rotation, and the
  cursor follower's smoothing are disabled; content renders in its final state immediately. Exact
  same `html.js-cinema`-style gating pattern as Case Study 01 (content visible by default; JS
  only hides-then-reveals once it has confirmed it can actually animate).
- No-JS: full content visible, no FOUC, exactly as verified for Case Study 01 — this is a
  pre-condition carried into VOLTERRA, not a new design, so it gets the same up-front CSS
  architecture from the start rather than being retrofitted.
