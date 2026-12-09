# VOLTERRA ENERGY — Phase 1: Reference Audit (ivy-energy.com)

Soltects Case Study 02. Every observation below was captured directly from the live site
(`https://www.ivy-energy.com/`) with a real headless browser across three viewports
(1440×900, 768×1024, 390×844), not inferred from the brief or from memory. Screenshots and
computed-style extraction are the evidence base; anything not directly observed is marked
**not verified**.

## 1. What the site actually is

`ivy-energy.com` is **a B2B SaaS marketing site for multifamily-property solar/storage/EV
billing software** ("Ivy automates tenant-level solar and EV billing for multifamily
portfolios... Turn onsite energy into predictable NOI"), based in San Diego, CA. It is not a
premium consumer-facing clean-energy or EV-infrastructure brand site. This matters because it
sets expectations correctly: the reference is strong on **clarity, trust signaling, and
conversion mechanics** for a B2B financial-software buyer (property owners/operators), not on
cinematic spectacle. VOLTERRA's brief asks for a more premium/luxury register than this
reference actually has — see §6 for how the audit and the creative direction diverge, by design,
per your decision.

**Confirmed absent** (checked directly, not assumed): no `<canvas>` elements on any page
checked (home, `/bess`), `window.gsap` is `undefined`, no Three.js/WebGL, no custom cursor
implementation, no scroll library (Lenis/Locomotive) detected. The motion on this site, where it
exists at all, is almost certainly plain CSS transitions — nothing to reverse-engineer as a
"sophisticated GSAP/ScrollTrigger system" because there isn't one to find.

## 2. Page architecture observed

Internal links discovered from the homepage's own navigation/footer: `/`, `/billing`, `/bess`,
`/solutions`, `/noi-simulator`, `/owners-guide`, `/adaptive-billing`, `/blog`, `/contact`,
`/legal`, `/privacy-policy`, `/tenant-subscriber-terms-of-service`. Nav bar items visible:
**Solar Billing, BESS, Development Services, Case Studies, Adaptive Billing** (styled with a
dashed outline — likely a "new/beta" visual treatment), plus two role-based account buttons,
**Clients** and **Tenants** (dropdown-style, dark navy and orange respectively).

Pages directly inspected: homepage (`/`) and `/bess` (Battery Energy Storage page). Both share
the identical header/footer chrome and the same visual system (color, type, button styles,
card treatment) — confirms a single shared design system across pages, not one-off per-page
styling.

## 3. Homepage — section-by-section

**Header** — Fixed/sticky, white background, left-aligned "#ivy" wordmark (hashtag-prefixed
logotype, orange hashtag + black "ivy" in lowercase), centered nav links, right-aligned
"Clients ⌄" (dark pill) and "Tenants ⌄" (orange pill) role-selector buttons. At 768px tablet
width, this nav **visibly breaks** — "Solar Billing" and "Development Services" wrap to two
lines, nav items crowd awkwardly against the account buttons, with no hamburger-menu collapse at
that breakpoint (only at narrower mobile widths does it switch to a hamburger icon). This is a
genuine responsive-design flaw in the reference, worth noting since VOLTERRA should avoid it —
collapse to a mobile menu earlier, not later.

**Hero** — Two-column split at desktop: left column has a small eyebrow-less flow straight into
a large two-line headline ("Turn energy into / **predictable NOI.**", second line in the orange
accent color), a one-line subhead, three icon+text feature rows in soft white cards with
pastel-tinted icon chips (orange/blue/mint), a single pill-shaped primary CTA ("Get my free NOI
assessment →"), and a small trust-badge row (Yardi · RealPage · Entrata integration logos as
text, a shield icon + "SOC 2 practices", a globe icon + "Multi-state portfolios"). The right
column is **not an image or 3D visual** — it's a live lead-capture form card ("Portfolio NOI
Assessment") with a thin mint progress bar, a "~5 SEC / Trusted by 400+ communities" badge row,
and five form fields (First/Last name, Work email, Phone, Company, Portfolio size dropdown)
ending in a solid-green submit button. **This is the single biggest structural divergence from a
premium/cinematic brand hero** — the reference prioritizes immediate lead capture over visual
spectacle. VOLTERRA's brief explicitly wants a cinematic/visual hero instead, which is the right
call for a luxury-positioned brand (see Phase 1 design system).

**Mid-page sections** (confirmed to exist via footer link inventory and homepage scroll, exact
content of each not individually screenshotted beyond hero/footer): feature/product sections
referencing Solar Billing, BESS, Development Services, and Adaptive Billing (these map to the
same-named nav items — i.e., the homepage largely summarizes and links out to dedicated product
pages, a common B2B SaaS pattern, rather than telling one continuous narrative in a single long
scroll).

**Newsletter band** — A light card (white) sitting on the page's light-gray background, large
bold headline ("Stay current on solar billing and multifamily NOI."), short supporting line, a
single email input + dark "Subscribe" button, right-aligned on desktop.

**Footer** — Full-bleed dark navy (`rgb(15,28,46)` / `#0F1C2E` — notably the *exact same* color
used for body text elsewhere on the page, an inverted color relationship worth carrying into
VOLTERRA's own palette logic). White "#ivy" wordmark + one-paragraph description + full mailing
address + phone number (left column); three link columns — **Products** (Solar Billing, BESS,
Adaptive Billing, Development Services), **Resources** (Case Studies, NOI Simulator, Owner's
Guide, Resource Library), **Company** (Contact, Legal, Privacy Policy, Terms of Service). Below a
divider: four trust badges in a single row (SOC 2 compliant, Data security practices, U.S. Patent
granted, Multi-state portfolios) each with a small outline icon. Final bottom row: a small
teal/mint dot-grid logomark + "Powered by Ivy · © 2026 Ivy Energy, Inc." on the left, "All
systems metered. All revenue accounted for." (a nice closing tagline) on the right.

**Floating persistent CTA** (fixed to the viewport, present on scroll at every breakpoint
checked): a pill badge ("$5M+ NOI generated · 400+ communities") next to a solid **green**
"Get my free NOI assessment →" button, bottom-right corner — note this uses the *secondary*
green accent, not the primary orange used for in-content CTAs. This is a legitimate, worth-
copying interaction pattern (a persistent, low-friction conversion anchor) — directly comparable
to the "floating CTA" already built for Case Study 01.

## 4. `/bess` page (Battery Energy Storage)

Same header/footer. Hero follows the same two-column split pattern but swaps the form card for
a genuinely interesting **interactive explainer diagram**: a real aerial photograph of a
multifamily property with a labeled "The property" pill overlay, beside a column of five
selectable cards (**Solar** — active/selected state shown with an orange left border and filled
dot; **Storage**, **Tenant load**, **Utility rates**, **Grid programs** — inactive, gray dot),
and below them a full-width dark info panel that expands to explain the currently-selected
card's role ("Solar — When the property produces energy, and how much of it would otherwise be
exported at low value."). This is a real, functioning data-explainer UI pattern — clearly the
closest thing on the whole site to the brief's "Energy Ecosystem Explorer" concept — but it is a
**static click-to-select card list**, not an animated flow diagram, and there is no evidence of
any connecting-line animation, particle/flow visualization, or 3D element. A background faint
diagonal grid pattern sits behind the whole hero (subtle, decorative, CSS-only, not a canvas).

## 5. Typography — actual computed values

| Role | Value (as rendered) |
|---|---|
| Display / H1 | `Safiro, "DM Sans", system-ui, sans-serif` — 84px, weight 600, line-height 82.32px (tighter than font size — large headlines are set with negative leading), letter-spacing **-2.94px** (noticeably tight tracking on big display type) |
| Body / nav | `Manrope, system-ui, sans-serif` — 16px, line-height 24px (1.5×), normal letter-spacing |
| Primary CTA button | 17px, weight 600, fully pill-shaped (`border-radius: 9999px`), horizontal padding 26px |

Safiro is a distinctive, premium-feeling geometric display face (not a default system font —
likely a licensed/custom brand font); Manrope is a free, widely-available Google Font used for
everything else. **Not verified**: exact weight/size values for H2/H3/nav-specific sizing beyond
what's listed — those would need per-element extraction if finer resolution is wanted later.

## 6. Color — actual measured values

| Token | Value | Where observed |
|---|---|---|
| Primary accent (CTA, highlighted headline word) | `rgb(247,124,75)` → `#F77C4B` | In-content buttons, orange headline word, dashed-outline nav badge |
| Secondary accent (persistent/floating CTA, success states) | `rgb(37,177,119)` → `#25B177` | Floating CTA button, "~5 SEC" pill background, dot-grid footer logomark |
| Ink / body text / footer background | `rgb(15,28,46)` → `#0F1C2E` | Body text color *and*, separately, the footer's full background — same value doing double duty |
| Headline black | `rgb(17,27,33)` → `#111B21` | H1 color specifically (very slightly different from body text ink — both read as near-black) |
| Page background | `rgb(249,250,251)` → `#F9FAFB` | Default body background (very light, cool-toned off-white/gray, not pure white) |
| Card surfaces | White (`#FFFFFF`, visually confirmed) | Feature-row cards, form card |
| Icon-chip tints | Soft pastel orange / soft pastel blue / soft pastel mint (exact hex not extracted — visually estimate `#FCDFC9`-ish, `#D9E8FB`-ish, `#D7F0E1`-ish respectively) — **estimate, not measured** | Hero feature-row icon backgrounds |

Pattern worth naming explicitly: **two warm/cool accent colors on a cool-neutral base** (warm
orange for primary action, cool mint-green for secondary/trust/success), set against navy ink and
an off-white/light-gray field — not the olive/lime-green palette the brief's own starting
proposal (`Volt Lime #C5E86C`) suggested. The brief's draft palette does not match the actual
reference; see the design-system document for the reconciliation.

## 7. Responsive behavior — actually tested, not assumed

- **390px mobile**: content fully reflows to single column, no horizontal overflow
  (`scrollWidth` measured exactly 390, matching viewport). Header collapses to a hamburger icon
  (confirmed present). Content order changes meaningfully: the lead-capture form card, which sits
  beside the hero text on desktop, is pushed below the trust-badge row on mobile — a legitimate,
  deliberate reordering (form isn't first priority on a small screen), not just a shrunk desktop
  layout.
- **768px tablet**: as noted in §3, the header has a real layout bug here — nav items wrap and
  crowd rather than collapsing to the mobile hamburger pattern. This is useful negative evidence:
  VOLTERRA's own nav breakpoints should collapse earlier (e.g., switch to the mobile pattern by
  900–1024px) to avoid repeating this exact failure.
- **1440px desktop**: as documented throughout this audit.

## 8. What could not be verified / was out of scope for this pass

- Hover-state styling (button color shifts, link underline animations, card lift-on-hover) was
  **not captured** — static computed-style extraction doesn't show `:hover` states, and no
  interaction-triggered screenshot pass was run this phase. If finer hover-state fidelity matters
  later, a follow-up pass with simulated `:hover` pseudo-class forcing would be needed.
  **Not verified.**
  - Pages not visited: `/billing`, `/solutions`, `/noi-simulator`, `/owners-guide`,
  `/adaptive-billing`, `/blog`, `/contact`, legal pages. Given the consistent shared design
  system across the two pages actually checked, it's a reasonable (but unconfirmed) assumption
  the remaining pages follow the same visual language — **not independently verified**.
- 1024px and 1920px viewports specified in the brief's later QA section were not part of this
  reference audit (that breakpoint list applies to testing VOLTERRA itself, not auditing Ivy) —
  noted for completeness, not a gap in this document.
- No video assets, no animated GIFs, and no lazy-loading/progressive-image behavior were observed
  or specifically tested for on either page checked.

## 9. Direct implementation-relevant takeaways

1. A genuinely interactive selectable-card diagram (like `/bess`) is real, buildable, and already
   validated as a legitimate pattern — VOLTERRA's "Energy Ecosystem Explorer" can use this as a
   structural starting point, then go further (connecting-line animation, smoother transitions)
   since the brief explicitly authorizes original advanced motion beyond what Ivy itself has.
2. The floating persistent CTA pattern is proven and directly reusable (Case Study 01 already
   has an equivalent component to adapt from).
3. The two-tone accent-color system (warm action color + cool trust/secondary color on a navy-
   ink/off-white-field base) is a real, coherent, premium-adjacent pattern worth keeping as the
   structural logic for VOLTERRA's palette, even though the actual hues will change.
4. The reference's responsive nav bug at 768px is a specific, concrete thing to avoid.
5. Everything "3D," "custom cursor," and "sophisticated GSAP choreography" in VOLTERRA's brief is
   **net new creative work**, not a reverse-engineering task — there's nothing of that kind on the
   reference to copy or adapt, confirmed by direct inspection.
