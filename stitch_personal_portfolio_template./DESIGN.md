---
name: Crafted Devfolio
colors:
  surface: '#131315'
  surface-dim: '#131315'
  surface-bright: '#39393b'
  surface-container-lowest: '#0e0e10'
  surface-container-low: '#1b1b1d'
  surface-container: '#201f21'
  surface-container-high: '#2a2a2c'
  surface-container-highest: '#353437'
  on-surface: '#e5e1e4'
  on-surface-variant: '#e1bfb7'
  inverse-surface: '#e5e1e4'
  inverse-on-surface: '#313032'
  outline: '#a88a82'
  outline-variant: '#59413b'
  surface-tint: '#ffb5a1'
  primary: '#ffb5a1'
  on-primary: '#601400'
  primary-container: '#f1643c'
  on-primary-container: '#541000'
  inverse-primary: '#ad330e'
  secondary: '#ffb95f'
  on-secondary: '#472a00'
  secondary-container: '#ee9800'
  on-secondary-container: '#5b3800'
  tertiary: '#5edf7a'
  on-tertiary: '#003914'
  tertiary-container: '#13a74a'
  on-tertiary-container: '#003210'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdbd1'
  primary-fixed-dim: '#ffb5a1'
  on-primary-fixed: '#3b0900'
  on-primary-fixed-variant: '#882000'
  secondary-fixed: '#ffddb8'
  secondary-fixed-dim: '#ffb95f'
  on-secondary-fixed: '#2a1700'
  on-secondary-fixed-variant: '#653e00'
  tertiary-fixed: '#7bfc94'
  tertiary-fixed-dim: '#5edf7a'
  on-tertiary-fixed: '#002108'
  on-tertiary-fixed-variant: '#005320'
  background: '#131315'
  on-background: '#e5e1e4'
  surface-variant: '#353437'
  surface-carbon: '#0E0E10'
  surface-carbon-elevated: '#141417'
  surface-carbon-subtle: '#1C1917'
  paper-cream: '#FFF7D6'
  paper-cream-muted: '#F5EED0'
  tape-cream: rgba(255, 247, 214, 0.45)
  charcoal-ink: '#18181B'
  code-green: '#40C463'
  amber-highlight: '#F59E0B'
  terracotta-accent: '#E85D36'
  slate-line: '#2E2E35'
typography:
  display-hero:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  code-base:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 20px
  badge-label:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
  hand-drawn-accent:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: -0.01em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  space-xxs: 4px
  space-xs: 8px
  space-sm: 12px
  space-md: 16px
  space-lg: 24px
  space-xl: 32px
  space-2xl: 48px
  space-3xl: 64px
  space-4xl: 96px
  gutter: 24px
  container-max: 860px
---

## Brand & Style

This design system blends deep-space software craftsmanship with an analog, workshop-inspired playfulness. Drawing from tactile skeuomorphism, developer brutalism, and editorial warmth, it bridges the gap between high-level systems engineering and personal humanity. The interface establishes a dark, carbon-washed canvas overlaid with textured light paper surfaces, washi tape fixtures, wooden clothespins, tactile pushpins, and hand-drawn micro-doodles alongside rigorous code metrics.

The audience consists of tech leads, founders, engineering collaborators, and design-minded developers who value authenticity, obsessive attention to detail, and a vibrant personal narrative over sterilized corporate templates. The visual personality communicates technical mastery without taking itself too seriously—curious, meticulous, and unmistakably handcrafted.

## Colors

The palette operates on a dual-layer logic:
1. **The Canvas Foundation:** Anchored in `#0E0E10` and `#141417`, providing a deep carbon backdrop that absorbs glare and frames foreground artifacts like an engineer's workbench in a dim studio.
2. **The Tactile Artifacts:** Contrasting `#FFF7D6` (buttery warm parchment) and `#F5EED0` for cards, clipped polaroids, and resume sheets. Typography within paper containers uses `#18181B` charcoal ink to guarantee crisp reading contrast.
3. **The Semantic Signals:** High-octane terracotta (`#E85D36`) highlights interactive states and primary links. Warm amber (`#F59E0B`) accents markers, badges, and status pins. GitHub green (`#40C463`) signals live commits, health status, and technical velocity.

## Typography

Typographic hierarchy couples the neutral precision of **Inter** with the structural rigidity of **JetBrains Mono**.

- **Display & Headlines:** Set in Inter with tight negative tracking (`-0.02em` to `-0.03em`) to mimic modern editorial tech journals. Section titles pair standard heavy sans weights with colored inline highlight words styled in cursive/handwritten rendering or warm terracotta italics to reinforce the informal workshop spirit.
- **Body:** Inter provides readable, fatigue-free paragraphs across both deep-carbon dark modes and paper-cream card inserts.
- **Labels & Code:** JetBrains Mono drives all technical metrics, project tech stacks, timestamps, command-line snippets, and badge pills, grounding artistic layouts with software rigor.

## Layout & Spacing

The layout is built around a single-column, center-aligned editorial parchment thread capped at an optimal reading width of `860px`, allowing content to read like a continuous developer sketchbook.

- **Vertical Rhythm:** Main sections (Intro/Summary, Contributions, Experience, Pinned Projects) are divided by deliberate `64px` to `96px` blocks of negative space, interspersed with tactile separator lines or subtle vector line doodles.
- **Horizontal Clothesline & Corkboard Rail:** For horizontal collections (such as pinned polaroids or cards), elements spill out into a horizontal swipe rail on mobile and an organized flex/grid alignment on desktop with slight rotational skews (`-1.5deg` to `+1.8deg`) to reinforce the pinned physical metaphor.
- **Responsive Behavior:** 
  - Mobile (`<640px`): Container padding locks to `16px`, polaroid rotations flatten to `0deg` for readability, and horizontal overflow rails utilize momentum scrolling with snap points.
  - Desktop (`>=1024px`): Pinned items exhibit physical offsets, interactive hover lifts, and full clothesline wire hangings.

## Elevation & Depth

Depth is tactile and grounded in physical desk metaphors rather than digital glow or synthetic glassmorphism.

- **Paper Stack Shadows:** Cream cards (`#FFF7D6`) cast warm, low-opacity, double-layered drop shadows (`0 8px 24px -4px rgba(0, 0, 0, 0.45), 0 2px 6px -1px rgba(0, 0, 0, 0.3)`) creating the illusion that real index cards are pinned above a carbon studio table.
- **Physical Anchors:** Clothespins, red pushpins, and frosted tape strips provide focal points of visual weight. Tape elements utilize semi-translucent fills with subtle diagonal corner clip-paths.
- **Interactive Lift:** Upon hover, physical cards rotate toward neutral (`0deg`), lift on the Y-axis by `-4px`, and deepen their ambient contact shadow to simulate picking up a physical notecard.

## Shapes

The shape system is restrained and grounded:
- Base corner radius is `4px` (`0.25rem`) to `6px`, giving polaroids, notecards, and code blocks sharp, paper-cut edges.
- Buttons and interactive badge pills adopt slightly rounded borders (`rounded-md`, `6px`) or full pills (`9999px`) to create clear differentiation between rectangular physical papers and digital action controls.
- Tape strips feature raw, straight cuts or jagged terminal edges.

## Components

### Buttons & Interactive Badges
- **Primary Pill:** Pill-shaped (`rounded-full`) with a dark carbon border (`#2E2E35`), charcoal fill, and terracotta `#E85D36` text/icons. On hover, background shifts to subtle carbon tint with a soft terracotta rim glow.
- **Badge Tags:** JetBrains Mono `11px` tags with `2px 8px` padding. Built with low-saturation backgrounds (e.g. `rgba(245, 158, 11, 0.1)`) and crisp borders (`#F59E0B`), used for tech stacks (e.g., `FastAPI`, `DuckDB`, `MCP`).

### Polaroid & Clothesline Cards
- **Construction:** Paper-cream substrate (`#FFF7D6`) framed with `12px` padding on sides/top and `20px` at the bottom.
- **Visual Fixtures:** Each card features either a digital wooden clothespin SVG clamped at the top edge or a glossy red pushpin icon at the top center.
- **Media Window:** Internal screenshots/photos sit in an inner `#141417` rounded container with `1px` inner borders.
- **Action Footers:** Bottom margin contains project links with monochrome GitHub and external launch icons that turn terracotta on focus.

### Experience Notecard Sheet
- **Construction:** Large `#FFF7D6` paper sheet held by translucent tape strips (`tape-cream`) at the top corners.
- **Content:** Timeline elements use dark charcoal typography (`#18181B`), expandable accordions with smooth height transitions, and terracotta subheadings for positions and locations.

### Activity Grid (GitHub Heatmap)
- **Container:** Dark carbon box (`#141417`) bounded by a hairline border (`#1C1917`).
- **Cells:** Rounded `2px` squares utilizing a 4-tier green scale (`#161b22`, `#0e4429`, `#006d32`, `#26a641`, `#39d353`), crowned by JetBrains Mono metric readouts and commit counts.

### Hand-Drawn Doodles & Indicators
- Vector cat illustrations, scroll indicator arrows, and decorative squiggles in `#E2E8F0` at `40%` opacity to provide warm human micro-delights without blocking core portfolio content.