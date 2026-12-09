# VOLTERRA ENERGY — Phase 2.2: Complete Homepage Composition & Wireframe

Expands `03-homepage-wireframe.md` (Phase 1) with concrete grid, height, and proportion
specification per section. Measurements are design targets for implementation, not yet-built
pixels — they will be validated against real content and real asset dimensions in Phase 4.

| # | Section | Surface | Height target | Grid | Key proportion |
|---|---|---|---|---|---|
| 01 | Cinematic hero | Dark (Midnight, full-bleed visual) | 100svh | Full-bleed visual + centered/lower-third content block, max-width 90rem | Headline max 16ch per line, matching the tight-tracked display convention from the reference |
| 02 | Brand introduction | Light (Ivory) | auto, ~60–70vh | 12-col, asymmetric 5/7 split | Statement side gets the narrower column (5/12) for emphasis, image/visual the wider (7/12) |
| 03 | The future of energy | Dark (Midnight) | ~80vh | Centered, max-width 48rem text column over full-bleed muted visual | Text-to-visual ratio ~30/70 (visual dominant, text is a caption-scale interlude) |
| 04 | Residential solutions | Light | auto | 12-col, 6/6 split, image left | — |
| 05 | Commercial solutions | Light (raised/paper variant for rhythm) | auto | 12-col, 6/6 split, image right (mirrored from §04) | — |
| 06 | Energy Ecosystem Explorer | Dark (Midnight) | auto, generously tall (~100vh+ on desktop) | Full-width diagram, no side padding beyond the standard gutter | Given real room per your Phase 1 approval — not a card squeeze |
| 07 | EV charging | Light | auto | 3-up card row (residential / commercial / charger types teaser) rather than another split — visual rhythm variety | — |
| 08 | Battery storage | Light (raised) | auto | 6/6 split, mirrored from §07's card row for rhythm | — |
| 09 | Project gallery | Light | auto, track height ~34rem | Full-bleed horizontal track, standard gutter top/bottom only | Items at `clamp(280px, 30vw, 440px)` width — same proven sizing logic as Case Study 01 |
| 10 | How it works (pinned timeline) | Dark (Midnight) | pinned for one viewport-height scroll distance | Full-width horizontal track, 5 steps | Direct reuse of Case Study 01's `.process-pin` proportions |
| 11 | Technology & innovation | Light | auto, ~70vh | 12-col, 5/7 split (visual wide side, reversed from §02 for variety) | — |
| 12 | Why Volterra | Light (raised) | auto | 4-up card row, desktop; 1-col stack, mobile | — |
| 13 | Consultation CTA | Dark (Midnight) | auto, ~90vh | Centered, max-width 36rem for the form card | Form card itself is `--paper` surface even on a dark section (contrast island, same device Case Study 01 uses for its estimate form) |
| 14 | Footer | Dark (Midnight, same value as body text — see design-system doc) | auto | 12-col, 4-col link layout + bottom bar | — |

## Section-transition rhythm

Reading top to bottom: **dark → light → dark → light → light → dark → light → light → light →
dark → light → light → dark → dark(footer)**. Deliberately not strictly alternating (sections
04–05 and 07–09 run light-to-light in a row) — unbroken alternation starts to feel mechanical at
14 sections; grouping 2–3 light sections before a dark break reads calmer and more intentional,
closer to how a well-paced editorial longform piece groups its chapters.

## Full-bleed vs. contained

Sections 01 (hero), 06 (explorer), 09 (gallery), and 10 (process) are full-bleed/edge-to-edge.
Every other section is contained to a `max-width: 90rem` centered column with responsive side
gutters (`clamp(1.5rem, 4vw, 4rem)`) — same content-width convention as Case Study 01's
`.wrap-cinema`, reused for consistency, renamed appropriately for this project's own component
system (see `11-component-layout-system.md`).
