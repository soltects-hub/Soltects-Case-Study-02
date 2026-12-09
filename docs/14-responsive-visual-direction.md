# VOLTERRA ENERGY — Phase 2.7: Desktop & Mobile Visual Direction

Per the brief: mobile is a deliberate, separately-composed experience for every non-trivial
section, not an automatic reflow. Breakpoints tested at implementation (Phase 7): 375, 390, 768,
1024, 1440, 1920px — matching the brief's exact list.

## Hero (§01)

- **Desktop**: full 3D scene, large two-line display headline, horizontal CTA + scroll indicator.
- **Mobile**: 3D scene either simplified (lower poly count/fewer particles, decided empirically
  against real performance numbers in Phase 7) or replaced by the static illustrated fallback by
  default — mobile GPUs and thermal budgets are a real constraint the brief explicitly flags
  ("work on mobile" is a hard requirement, not optional). Headline drops to a single scaled
  display size, CTA becomes full-width, scroll indicator remains (it's cheap and useful on touch).

## Energy Ecosystem Explorer (§06)

- **Desktop**: all four nodes visible simultaneously in a connected layout; selecting one animates
  the connecting path.
- **Mobile**: nodes stack vertically as an accordion-style list (one visible/expanded at a time) —
  the connecting-line animation becomes a simpler vertical connector between stacked items rather
  than attempting the desktop's spatial layout at a width that can't support it. This is a real
  redesign of the interaction, not a shrunk copy, per the brief's explicit instruction.

## "How it works" pinned timeline (§10)

- **Desktop**: horizontally pinned, scroll-scrubbed.
- **Mobile**: pinning is dropped entirely (matching Case Study 01's own tested, proven fallback
  pattern) — steps stack vertically in normal document flow, fully readable without any pin/scrub
  mechanic. This isn't a compromise; it's the correct mobile pattern, already validated.

## Project gallery (§09)

- **Desktop**: pointer-drag horizontal scroll + visible prev/next buttons.
- **Mobile**: native touch/swipe scrolling (no custom drag handler fighting the OS's own
  momentum scrolling) — same decision already proven correct in Case Study 01's gallery
  component.

## Custom cursor

- **Desktop only.** Entirely absent on any `pointer: coarse` device — not hidden via CSS, not
  instantiated in JS at all. Touch devices get standard native tap feedback plus the project's own
  deliberate hover-state styling on touch (`:active` states tuned to feel responsive on tap, since
  touch has no hover).

## Navigation

- **Desktop**: minimal inline nav + persistent consultation CTA, both always visible.
- **Mobile**: nav collapses to the full-screen overlay menu; the consultation CTA button **stays
  visible in the collapsed header bar** (not hidden behind the hamburger) — per
  `11-component-layout-system.md`'s rule that the one persistent CTA survives every breakpoint.

## Typography scaling

Fluid (`clamp()`-based) throughout, confirmed in `10-typography-color-specifications.md` — no
fixed breakpoint-jump font sizes anywhere, so there's no "awkward middle width" where type looks
wrong, the exact failure mode observed in the reference's own 768px nav bug (audit §3/§7).
