# VOLTERRA ENERGY — Phase 2.4: Component & Layout System

Naming convention: `-volt` suffix for this project's component classes (parallel to Case Study
01's `-cinema` suffix), so the two portfolio projects' CSS never collide if ever referenced
side by side, and so component intent is identifiable at a glance in markup.

## Spacing & grid

8px baseline scale, identical structure to Case Study 01 for cross-project engineering
consistency: `--space-1` (0.5rem) through `--space-8` (6.5rem). Content container:
`.wrap-volt { max-width: 90rem; margin-inline: auto; padding-inline: clamp(1.5rem, 4vw, 4rem); }`.
Section block padding: `clamp(5rem, 4rem + 6vw, 10rem)` — roughly 1.4× Case Study 01's section
padding, per the "more air" direction in `08-visual-design-direction.md`.

## Section system

`.section-volt` base class with three surface variants: `--ivory` (default), `--ivory-raised`
(the `--paper` card-surface variant used for visual rhythm between consecutive light sections —
see homepage composition §05/§08/§12), `--midnight` (dark). Each variant sets its own text-color
default so child elements never need manual color overrides.

## Buttons

- `.btn-volt--solid`: pill, `--lime` fill, `--ink` text, `--lime-deep` on hover, scale-down
  (0.97) on active press — identical interaction physics to Case Study 01's button press, reused
  deliberately (users' muscle memory, zero reason to redesign a solved micro-interaction).
- `.btn-volt--outline`: pill, transparent fill, 1.5px border in the current section's ink color
  (`--midnight` on light, `--ivory` on dark), fills with a 8%-opacity tint of that same color on
  hover (not a lime tint — outline buttons stay neutral, lime is reserved for solid/primary
  actions only, keeping the single-accent rule meaningful rather than diluted).
- Minimum touch target 48×48px on every button, every breakpoint — carried forward as a hard
  requirement, not a suggestion.

## Cards

- `.card-volt`: `--paper` surface, `--radius-lg` (24px), `--shadow-soft`, generous internal
  padding (`--space-5` minimum).
- `.card-volt--dark`: `--midnight-soft` surface for use on `--midnight` sections, `--shadow-deep`.
- `.card-volt--selectable` (Ecosystem Explorer nodes): adds a left-border accent that's
  `--stone`/muted by default, animates to `--lime` + filled dot when active/selected — direct
  structural reuse of the pattern observed on Ivy's `/bess` page, built as a real connected
  diagram rather than a static list (per your Phase 1 approval to extend it).

## Navigation

`.nav-volt`: fixed header, transparent-over-hero transitioning to `--ivory` + soft shadow on
scroll past 64px (same proven threshold/mechanism as Case Study 01's `.header-cinema`). Minimal
link set (5–6 items max, per the brief's "minimalist navigation" requirement) plus a single
persistent "Book a Consultation" pill CTA, always visible, never hidden inside a hamburger menu
even on mobile (the consultation CTA is the one nav element that should survive every
breakpoint unreduced). Full-screen overlay menu on open (mobile and, optionally, desktop too for
brand consistency) — direct reuse of the `.nav-overlay` engineering pattern from Case Study 01.

## Forms (Consultation flow)

Multi-step, residential/commercial branching at step one — structurally identical to Case Study
01's estimate form engineering (`estimate-form.js`'s generic step-indexed controller works
unmodified for any step count/field set, confirmed reusable by design). Zero data retention per
your Phase 1-carried integrity requirement — same Cloudflare Worker pattern already built and
tested for Case Study 01 (validate, return a simulated-success disclosure, store nothing).

## Diagram / data-visualization components

- `.ecosystem-volt`: the Solar → Storage → EV → Usage explorer (full spec in
  `12-animation-interaction-specifications.md`).
- `.process-volt`: the pinned "How it works" timeline, direct reuse of `.process-pin`'s proven
  CSS/JS mechanics, renamed.
- `.gallery-volt`: the draggable project gallery, direct reuse of `gallery.js`'s pointer-events
  drag mechanics (already debugged once in Case Study 01 — no reason to re-encounter the same
  GSAP-Draggable DOM-restructuring bug by starting from scratch).
