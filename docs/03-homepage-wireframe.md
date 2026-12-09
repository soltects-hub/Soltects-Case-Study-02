# VOLTERRA ENERGY — Phase 1: Homepage Layout & Section-by-Section Wireframe

Fourteen sections, per the brief's suggested storytelling order. Each is given a distinct
composition — no repeated card-grid template — per the brief's explicit instruction. "Cinematic"
elements (full-bleed imagery, large display type, generous negative space) are original VOLTERRA
creative direction; they are not drawn from the reference, which — per the audit — does not use
them.

**01 — Cinematic hero.** Full-viewport. Large original visual centerpiece (see visual-asset plan
§1: an architectural solar-integrated residence, premium editorial treatment) with a subtle dark
scrim for text legibility. VOLTERRA wordmark top-left, minimal nav top-right, large two-line
display headline ("POWERING WHAT'S NEXT." as the closing line, treated as the brand statement —
large, in `--lime` against the dark scrim), a one-line supporting statement, a single pill CTA
("Book a Consultation"), scroll indicator bottom-center. No lead-capture form in the hero itself
(a deliberate departure from the reference, appropriate for a luxury/brand-led opening rather than
a conversion-first B2B SaaS hero).

**02 — Brand introduction.** Asymmetric split: large pull-quote-style statement on one side
("Energy infrastructure, designed like architecture" or similar — final copy TBD), a short
supporting paragraph and a single original visual (solar geometry illustration, see asset plan
§7) on the other. Establishes brand voice before any product content.

**03 — The future of energy.** Full-bleed editorial statement section — large centered or
left-aligned type over a muted abstract clean-energy visual (asset plan §6), minimal supporting
copy. A tone-setting interlude, not a feature list.

**04 — Residential solutions.** Split layout: premium residential-architecture image (asset plan
§1) opposite a concise service description + 3 feature bullets + "Explore Residential Solar" CTA
linking to Page 02.

**05 — Commercial solutions.** Mirrored split (image/text sides reversed from §04 for visual
rhythm), premium commercial-rooftop image (asset plan §2), service description + CTA to Page 03.

**06 — Interactive energy ecosystem.** The Energy Ecosystem Explorer feature (brief §8A) lives
here, full-width, given real room rather than being squeezed into a card. Solar → Battery Storage
→ EV Charging → Energy Usage, each a selectable node; selecting one reveals its explanation and
visually highlights its connection to the others. Structurally informed by the reference's `/bess`
selectable-card pattern (§4 of the audit) but built as an actually-connected diagram, with
connecting lines/paths that visually animate toward the selected node — the one place in this
project where going meaningfully beyond the reference's real capability is justified and asked for.

**07 — EV charging.** Split or three-up layout introducing EV infrastructure (residential +
commercial), linking to Page 04. Original minimalist EV-charging-station visual (asset plan §3).

**08 — Battery storage.** Similar treatment to §07, battery-storage visual (asset plan §4),
linking to Page 05.

**09 — Interactive project gallery.** Horizontal, draggable gallery (brief §8D) — same proven
interaction pattern as Case Study 01's gallery component, re-themed, not re-invented from scratch
engineering-wise. Every image explicitly labeled per the integrity rules (§12 of the brief) —
"conceptual demonstration" unless genuine project evidence exists (it doesn't, for a new concept
brand), so every gallery image is clearly captioned as illustrative.

**10 — How it works.** The Installation Process interactive timeline (brief §8E): Consultation →
Site Assessment → System Design → Installation Planning → Installation → Monitoring & Support.
Presented as a horizontal pinned sequence (direct engineering reuse of Case Study 01's
`.process-pin` pattern — proven, tested, no need to reinvent) with original icon/illustration per
step rather than photography.

**11 — Technology and innovation.** Energy Management & Optimization service introduction (ties
to Page 06), paired with an abstract "connected ecosystem" visual (asset plan §6/§8) and brief
supporting copy on monitoring/optimization.

**12 — Why Volterra.** Policy/value-proposition cards (same honest pattern as Case Study 01's
"Why Fieldstone" section — real, verifiable commitments, e.g. transparent system sizing, licensed
installation partners, monitoring included — never fabricated credentials, certifications, or
customer counts, per brief §12).

**13 — Consultation CTA.** Full-width, dark (`--midnight`) section. Large restated brand
statement + the entry point into the multi-step Consultation Form (brief §8F) — residential vs.
commercial inquiry branching at step one, exactly mirroring the proven "is this storm/insurance
related?" branching pattern already validated in Case Study 01's quote form.

**14 — Premium footer.** Dark, full-bleed. VOLTERRA wordmark + one-line mission statement, site
map link columns (Services, Company, Legal), a visible, unambiguous concept-site disclosure
(same pattern as Case Study 01's `.concept-banner`/footer disclosure), and a closing brand line
("POWERING WHAT'S NEXT.") echoing the hero.

## Responsive note

Every section above gets a deliberate mobile composition during Phase 7, not an automatic reflow
— in particular §06 (ecosystem explorer) and §10 (process timeline) need real mobile-specific
redesign (stacked/swipeable instead of pinned-horizontal), matching the brief's explicit "no
desktop-only features that become unusable on mobile" requirement and Case Study 01's own
precedent (its pinned sections already have a tested `prefers-reduced-motion`/no-JS vertical
fallback to adapt from).
