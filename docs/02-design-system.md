# VOLTERRA ENERGY — Phase 1: Visual Identity & Design System

## 1. Brand wordmark

```
VOLTERRA
ENERGY
```

Two-line lockup, always in this exact case and stacking — "VOLTERRA" as the larger/primary
line, "ENERGY" smaller underneath, tight letter-spacing on both (mirroring the reference's
tightly-tracked display type, §5 of the audit). Never rendered as a single line ("Volterra
Energy") in primary brand placements (header, hero, footer); a single-line fallback is
acceptable only in constrained contexts (browser tab title, social share cards).

## 2. Color system — reconciling the brief's draft palette against the reference

The brief's starting palette (Midnight Forest, Volt Lime, Warm Ivory, Stone Grey) is kept, but
refined using the *structural logic* observed on the real reference (§6 of the audit) — a dark
ink base doing double duty as both body-text color and a dark-section background, one confident
accent used deliberately rather than decoratively, and a light warm-neutral field rather than
pure white — **not** Ivy's literal hues (navy/orange/mint), which would contradict "do not use
their proprietary... identity" even informally.

**One deliberate change from the brief's draft, backed by a real contrast calculation (below):**
Stone Grey (`#8A9993`) as originally proposed fails WCAG AA for all text use against Warm Ivory —
2.68:1, below even the 3:1 "large text" floor. It's kept as a *decorative* color (borders,
dividers, muted icon strokes) but a new, darker **Stone Text** value is added for anywhere Stone
Grey's role was "secondary/caption text."

| Token | Hex | Role | Contrast (computed) |
|---|---|---|---|
| `--ink` | `#0B1413` | Headline text, maximum-emphasis copy | 16.81:1 on Ivory (AAA) |
| `--midnight` | `#101B1A` | Body text *and* dark-section/footer background (dual role, like the reference) | 15.82:1 on Ivory (AAA) |
| `--midnight-soft` | `#16211F` | Raised card surface on a dark section | — (surface, not text) |
| `--lime` | `#C5E86C` | Primary accent — CTA fills, highlighted headline words, active/selected states | 12.68:1 **as a fill with `--ink`/`--midnight` text on top**; 1.25:1 if used as text on Ivory — **never use as text color on a light background** |
| `--lime-deep` | `#A9CC4E` | Lime hover/active state (darker, so a lime button visibly darkens on press, not lightens) | 9.58:1 on Midnight |
| `--ivory` | `#F4F3ED` | Primary light field / page background | base |
| `--paper` | `#FFFFFF` | Card surfaces sitting on Ivory (needs to read as a distinct raised layer) | — (surface) |
| `--stone` | `#8A9993` | Decorative only: borders, dividers, inactive icon strokes, disabled-state fills | 2.68:1 on Ivory — **not for text** |
| `--stone-text` | `#5C6965` | Secondary/muted/caption text wherever Stone Grey's "quiet text" role is needed | 5.16:1 on Ivory (AA) |
| `--focus-ring` | `#2F6F6A` *(carried from Case Study 01's accessible teal focus-ring value — reused deliberately for a visible, non-lime, non-color-blind-ambiguous focus indicator)* | Keyboard-focus outline, all interactive elements | computed separately per use; chosen specifically because it reads clearly against both Ivory and Midnight |

**Explicit accessibility rules** (derived from the computed ratios above, not assumed):
1. `--lime` is a **fill color**, never a text color on `--ivory` or `--paper`. On those
   backgrounds, lime appears only as a button/chip/underline *fill*, always paired with `--ink`
   or `--midnight` text on top of it.
2. On a dark section (`--midnight` background), `--lime` and `--lime-deep` *are* legible as text
   (12.68:1 / 9.58:1) — this is where "highlighted headline word in lime" lives, matching the
   reference's own pattern of an accent-colored headline word, just on a dark section rather than
   light.
3. `--stone` never carries text under any circumstance; `--stone-text` is the only grey used for
   copy.

## 3. Typography

**Display typeface**: a premium, confident geometric/grotesk sans with tight native tracking at
large sizes — in the spirit of the reference's Safiro, but a distinct, licensable choice for
VOLTERRA (not Safiro itself, which is Ivy's actual brand font). Recommend **"Söhne"** or
**"General Sans"** as the display face if a licensed/premium option is wanted, or **"Space
Grotesk"** (open, free, genuinely distinctive, has the right geometric confidence) if the project
should stay dependency-light like Case Study 01. Final pick deferred to your approval — flagging
the free-vs-licensed tradeoff explicitly rather than picking silently.

**Body typeface**: **Inter** (same choice as Case Study 01, for consistency across the Soltects
portfolio and because it's an excellent, free, highly legible UI/body face) — deliberately not
Manrope, so VOLTERRA doesn't read as a literal copy of the reference's font pairing.

| Role | Size (desktop) | Weight | Letter-spacing | Line-height |
|---|---|---|---|---|
| Hero display (H1) | `clamp(3.5rem, 3rem+6vw, 7.5rem)` | 600–700 | -0.02em to -0.03em (tight, matching the reference's -2.94px at 84px ≈ -3.5% tracking) | ~0.95–1.0 |
| Section head (H2) | `clamp(2.25rem, 2rem+3vw, 4rem)` | 600 | -0.015em | 1.02 |
| Subsection (H3) | `clamp(1.5rem, 1.3rem+1.5vw, 2.25rem)` | 600 | -0.01em | 1.1 |
| Body | 1rem–1.0625rem | 400–500 | normal | 1.6 |
| Eyebrow/label | 0.8125rem | 700 | 0.14em, uppercase | 1.2 |
| Numerals (stats, step numbers) | large, distinct weight from body | 600, tabular-nums | normal | 1 |

## 4. Spacing, radius, elevation

8px baseline grid (consistent with Case Study 01's token system, for shared portfolio
maintainability): `--space-1` through `--space-8` (0.5rem → 6.5rem). Generous section padding
(`clamp(5rem, 4rem+6vw, 10rem)` block) — more vertical breathing room than Case Study 01's
cinematic system, since VOLTERRA's positioning is explicitly more luxury/minimalist.

- Radius: large, soft corners — `--radius-lg: 24px` for cards/panels, fully pill (`9999px`) for
  buttons, matching the reference's pill-button convention and translating well to a premium feel.
- Elevation: a single soft, diffuse shadow value for raised cards on Ivory
  (`0 20px 60px rgba(11,20,19,0.08)`), no harsh drop shadows — consistent with the "clean but
  visually engaging" brief.

## 5. Components (initial set, to detail further once the homepage wireframe is approved)

- **Button — primary**: pill, `--lime` fill, `--ink` text, `--lime-deep` on hover/press.
- **Button — outline**: pill, transparent fill, 1.5px `--midnight` (on light) or `--ivory` (on
  dark) border, inherits text color.
- **Nav**: minimal, transparent-over-hero transitioning to solid `--ivory`/blur on scroll (same
  proven pattern as Case Study 01's `.header-cinema`, reused for engineering consistency across
  the Soltects portfolio, not visually identical).
- **Card — light**: `--paper` surface on `--ivory` background, soft shadow, generous internal
  padding.
- **Card — dark/selectable** (for the Energy Ecosystem Explorer, directly informed by the
  reference's `/bess` page pattern): `--midnight-soft` surface, `--lime` left-border + filled dot
  on the active state, grey/inactive dot otherwise.
- **Floating persistent CTA**: bottom-corner pill, proven pattern from both the reference and
  Case Study 01 — reused deliberately.

## 6. What's deferred to your approval before Phase 3 (asset creation) begins

- Final display-font pick (premium/licensed vs. free/open — see §3).
- Whether VOLTERRA uses one accent color (lime only) or introduces a second accent in the spirit
  of the reference's two-tone system (e.g., a warm copper/amber as a secondary accent alongside
  lime) — current recommendation is **lime-only**, for a more minimalist/restrained luxury feel
  per the brand-personality brief, but this is a real design decision worth your explicit sign-off
  rather than a silent default.
