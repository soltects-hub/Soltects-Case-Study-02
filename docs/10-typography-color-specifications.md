# VOLTERRA ENERGY — Phase 2.3: Typography & Color Specifications (Locked)

This supersedes the open questions left in `02-design-system.md`. Everything below reflects your
Phase 1 approval and is the authoritative spec for implementation.

## Typography

**Display typeface — final pick: Space Grotesk.** A genuine modern geometric sans-serif,
free (SIL Open Font License, via Google Fonts — no licensing cost or risk, consistent with the
"avoid unnecessary dependencies" principle already applied throughout Case Study 01), variable-
weight, and specifically designed to pair with Manrope (both are geometric-constructed sans
faces from closely related design lineages, so the display/body pairing reads as intentional
rather than mismatched). This is the recommendation to build from; a licensed alternative (Söhne,
General Sans) remains a drop-in upgrade path later if a paid license is ever wanted, but nothing
about the system depends on that — Space Grotesk ships from day one.

**Body typeface**: Manrope — confirmed per your approval.

| Role | Desktop size | Mobile size | Weight | Letter-spacing | Line-height |
|---|---|---|---|---|---|
| Hero display (H1) | `clamp(3.25rem, 2.6rem+5.5vw, 7rem)` | scales down to ~2.5rem at 375px | 600 | -0.03em | 0.98 |
| Section head (H2) | `clamp(2.25rem, 1.9rem+2.8vw, 3.75rem)` | ~1.9rem at 375px | 600 | -0.02em | 1.03 |
| Subsection (H3) | `clamp(1.4rem, 1.25rem+1.2vw, 2rem)` | ~1.3rem | 600 | -0.01em | 1.1 |
| Body | 1.0625rem | 1rem | 400–500 | normal | 1.65 |
| Eyebrow/label | 0.8125rem | 0.75rem | 700 | 0.14em, uppercase | 1.2 |
| Numerals (process steps, stats) | `clamp(2.5rem, 2rem+2vw, 4rem)` | scales proportionally | 600, tabular-nums | -0.01em | 1 |
| Nav links | 0.9375rem | n/a (collapses to overlay menu) | 500 | 0.01em | normal |

Fluid type throughout (`clamp()`), same technique already proven in Case Study 01 — no fixed
media-query breakpoint jumps for font size, so text scales continuously rather than stepping.

## Color — final token table (CSS custom properties, ready to drop into `tokens.css` in Phase 4)

```css
:root {
  /* Core palette — approved Phase 1 */
  --ink: #0B1413;            /* Headline text, maximum-emphasis copy */
  --midnight: #101B1A;       /* Body text AND dark-section/footer background (dual role) */
  --midnight-soft: #16211F;  /* Raised card surface on a dark section */
  --lime: #C5E86C;           /* Single accent — fills only, never text on light */
  --lime-deep: #A9CC4E;      /* Lime hover/active state */
  --ivory: #F4F3ED;          /* Primary light field */
  --paper: #FFFFFF;          /* Card surfaces on Ivory */
  --stone: #8A9993;          /* Decorative only — borders, dividers, disabled fills. NEVER text. */
  --stone-text: #5C6965;     /* Accessible secondary/caption text — approved Phase 1 */
  --focus-ring: #2F6F6A;

  /* Derived, for implementation convenience */
  --ivory-raised: #FFFFFF;             /* alias of --paper, named for section-variant clarity */
  --midnight-border: rgba(244,243,237,0.12); /* hairline borders/dividers on dark sections */
  --ivory-border: #E4E2D8;             /* hairline borders/dividers on light sections */
  --shadow-soft: 0 20px 60px rgba(11,20,19,0.08);
  --shadow-deep: 0 30px 80px rgba(11,20,19,0.28); /* for cards on dark sections */
}
```

## Usage rules (restated precisely, since they're load-bearing for accessibility)

1. `--lime` / `--lime-deep` are **fills**: button backgrounds, active-state borders/dots,
   underline/progress-bar fills, chip backgrounds. Paired text on top of a lime fill is always
   `--ink` or `--midnight` (12.68:1, computed and verified in Phase 1).
2. `--lime` as **text color is permitted only on a dark background** (`--midnight` /
   `--midnight-soft`) — e.g., one highlighted word inside a headline on a dark hero/section
   (12.68:1 on Midnight, computed). Never lime text on `--ivory` or `--paper` (1.25:1 — fails
   outright).
3. `--stone` never carries text, at any size, in any weight. `--stone-text` is the only grey
   used for copy, and only on light (`--ivory`/`--paper`) backgrounds — its ratio against
   `--midnight` has not been computed and should not be assumed safe for dark-on-dark use; on dark
   sections, secondary text uses a reduced-opacity `--ivory` (e.g. `rgba(244,243,237,0.7)`)
   instead, mirroring the reference's own pattern of translucency over desaturation for muted
   text on dark surfaces.
4. Section surface always maps 1:1 to a named variant — `--ivory` (light default), `--paper` on
   `--ivory` (raised card), `--midnight` (dark default), `--midnight-soft` on `--midnight` (raised
   card on dark). No ad hoc one-off background colors anywhere in implementation.
