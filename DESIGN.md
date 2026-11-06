---
name: Orbitecs
description: A precision digital workshop in mineral paper, graphite, brushed silver, and restrained cobalt.
colors:
  accent: "#2d4bea"
  paper: "#f6f6f4"
  ink: "#17191c"
  muted: "#595d64"
  line: "#d9dadd"
  white: "#ffffff"
  inset-paper: "#f9f9f8"
typography:
  display:
    fontFamily: "Sora, sans-serif"
    fontSize: "clamp(52px, 6.2vw, 88px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-.04em"
  headline:
    fontFamily: "Sora, sans-serif"
    fontSize: "clamp(35px, 4vw, 54px)"
    fontWeight: 600
    lineHeight: 1.16
    letterSpacing: "-.035em"
  title:
    fontFamily: "Sora, sans-serif"
    fontSize: "clamp(26px, 2.6vw, 36px)"
    fontWeight: 500
    lineHeight: 1.28
    letterSpacing: "-.03em"
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  focus: "4px"
  control: "12px"
  panel: "16px"
  circle: "50%"
spacing:
  compact: "12px"
  regular: "16px"
  content: "24px"
  roomy: "28px"
  separation: "36px"
  desktop-gutter: "56px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "16px 23px"
  button-header:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "12px 23px"
  text-link:
    textColor: "{colors.ink}"
    padding: "0 0 6px"
  tab:
    textColor: "{colors.muted}"
    padding: "24px"
  tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    padding: "24px"
  flow-node:
    backgroundColor: "{colors.inset-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    height: "114px"
  flow-node-intelligence:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.white}"
    rounded: "{rounded.panel}"
    height: "114px"
---

# Design System: Orbitecs

## Overview

**Creative North Star: "Taller digital de precisión"**

Orbitecs combines a clear mineral-paper reading surface with graphite typography, a brushed-metal focal object, and fine circular construction lines. The result feels deliberate and capable: large geometric headlines introduce an idea, while compact process diagrams make the idea concrete. Cobalt is an occasional signal inside the machinery, rather than a blanket brand wash.

Depth comes from material, layering, and visible movement. Native scrolling drives separate layers at different speeds; the content remains available while it moves. The original black PNG logo is an identity asset, preserved at its original proportions. This record describes the implemented public landing page; it does not import the unrelated global component-library palette into the landing system.

**Key Characteristics:**

- Mineral paper and graphite provide the reading field.
- Sora headlines contrast with straightforward Inter body copy.
- Thin rules and circular geometry connect otherwise open layouts.
- Cobalt identifies intelligence, focus, and progress.
- Visible parallax gives objects and information distinct planes.

## Colors

The palette is neutral and material, with one clear cobalt accent.

### Primary

- **Cobalt signal** (`accent`): identifies the intelligence node, the active AI step, keyboard focus, and scroll progress. The ordinary commercial CTA remains graphite.

### Neutral

- **Mineral paper** (`paper`): the main reading surface.
- **Graphite ink** (`ink`): headlines, primary buttons, selected tabs, and high-contrast text.
- **Working graphite** (`muted`): supporting descriptions and secondary navigation information.
- **Silver rule** (`line`): section separators, tab boundaries, and ordered-list divisions.
- **Clean white** (`white`): navigation, footer, document surfaces, and text on solid controls.
- **Inset paper** (`inset-paper`): diagram nodes and the illustrative-example badge.

The foundation region uses a darker graphite surface with pale periwinkle accents. These are a local inverse treatment of the same material world; they do not establish a second accent family.

### Named Rules

**The Cobalt Signal Rule.** Reserve saturated cobalt for intelligence, focus, and progress; keep ordinary primary actions graphite.

## Typography

**Display Font:** Sora, with a sans-serif fallback, loaded through `next/font` and applied to headings.

**Body Font:** Inter, with a sans-serif fallback, loaded by the root layout.

**Character:** Geometric headings carry the visual weight. Body text is calmer and more spacious, so process explanations remain readable beside moving diagrams. There is no fixed modular ratio: the implemented scale uses fluid headings and stable body sizes.

### Hierarchy

- **Display:** the largest, boldest tier introduces the page. On small screens it changes to a narrower fluid range and slightly looser leading.
- **Headline:** section-level statements use the shared headline tier, with locally adjusted ranges for foundation, process, FAQ, and contact.
- **Title:** case-study examples use the fluid title tier; process titles are smaller and remain medium weight.
- **Body:** descriptions generally sit at the body tier with generous leading. Text blocks commonly stop between 370 and 570 pixels rather than filling an entire wide column.
- **Label:** actions use semibold Inter. Navigation uses medium weight; utility labels remain subordinate rather than becoming new headline tiers.

### Named Rules

**The Geometric Voice Rule.** Use Sora for actual headings and Inter for explanation and controls; express hierarchy through scale and weight rather than invented uppercase eyebrows.

## Layout

The page uses an open, ruled composition rather than a repeating card grid. The outer desktop container reaches 1440 pixels, including its side gutters; inner full-width regions align to 1328 pixels. The hero splits into near-equal columns, while editorial sections pair an introduction with examples, lists, or disclosures. Section space is generous and contracts with the viewport.

At 1150 pixels, horizontal gutters contract to 36 pixels. At 850 pixels, the hero and main editorial pairs become single-column layouts, desktop navigation becomes a disclosure, and the process introduction stops being sticky. At 560 pixels, the main content uses 22-pixel gutters, the header uses 20 pixels, and the service summary becomes one column. The 365-pixel adjustment protects the compact header and hero. A 1600-pixel minimum query gives the hero additional vertical space.

Related text shares a motion wrapper: the services heading and introduction travel together. When opposing layers stack on mobile, the implementation reserves 100 pixels between case copy and demo, and 132 pixels between foundation copy and diagram. These are motion clearances for those compositions, not general spacing tokens. Preserve the clearance when changing text lengths or motion distance.

The header stays sticky. In-page destinations account for it with a 96-pixel scroll margin. Native scrolling stays intact; smooth anchor scrolling and the thin progress line complement it.

## Elevation & Depth

The system is predominantly flat: borders, tonal surfaces, and spacing distinguish containers. Brushed metal supplies physical depth without making every panel float. Circular outlines recur behind the hero and contact. A small shadow under the illustrative document is a local material cue, not a reusable elevation ladder.

Motion is visible in the shipped experience. Shared parallax maps a section's passage through the viewport into positive, neutral, and negative vertical displacement, smoothed with springs. The hero ring rotates and translates while its orbit and information layer move separately. Ambient ring movement runs while the hero is in view and the page is visible. Details and tab panels use short entry transitions; no playback-style control is present.

### Named Rules

**The Material Depth Rule.** Build depth with the metal object, fine orbit lines, tonal layers, and relative movement; retain flat reading surfaces.

## Shapes

Controls and foundation disclosures use gently rounded corners from the control token. Diagram nodes and example panels use the larger panel token. Fine circular outlines and circular step markers provide the repeated geometry; circular construction is native to this world. Content lists and tabs stay square-edged and ruled. Borders are generally a single pixel, with stronger tonal contrast used for state changes.

The original logo is served from `public/brand/orbitecs-logo.png`. Keep its black center, lettering, aspect ratio, and unmodified pixels; neither the circular motif nor the metal ring substitutes for it.

## Components

### Buttons

Confident graphite controls anchor the commercial actions.

- **Shape:** the control corner token, with an inline arrow and a generous target.
- **Primary:** graphite with white text. The shared button has a 56-pixel minimum height; the desktop hero enlarges its label and target to suit the display heading.
- **Hover:** graphite lightens, the button rises slightly, and the diagonal arrow moves outward. The header uses the same behavior in a more compact variant.
- **Focus:** a visible cobalt outline sits outside the control; the dark foundation uses a paler focus color.
- **Text action:** an underlined, semibold text link expands the gap before its arrow on hover. It inherits light text when placed on the inverse region.

### Chips

The illustrative-example badge is a functional disclosure, not a marketing eyebrow. Its pale surface, thin periwinkle border, and rounded silhouette identify a diagram as an example. The short foundation metadata items are plain text labels without interactive chip behavior.

### Cards / Containers

Containers represent specific process objects rather than generic content tiles. Flow nodes use inset paper, a fine border, centered SVG icons, and compact labels. The intelligence node changes to solid cobalt with white content. Example panels use a cool silver surface and contain a smaller white document. Foundation layers use outlined graphite surfaces that become lighter when opened.

### Navigation

The desktop header is white, with the unchanged black logo, medium-weight links, and a compact primary action. Link underlines grow from the left on hover. Mobile navigation uses a real button with expanded state; Escape closes it and returns focus to the trigger, and selecting a destination closes it. A keyboard skip link precedes the header.

### Case Explorer

Three equal-width tabs sit between thin rules. The selected tab becomes solid graphite with white content; unselected tabs lighten on hover. Arrow keys, Home, and End move selection and keyboard focus. The associated panel pairs explanatory copy with an illustrative process, and the two layers move at different speeds. Before enhancement, every example remains available.

### Disclosures

Foundation layers and FAQ rows use native `details` and `summary`. Foundation disclosures have rounded, bordered dark surfaces and a chevron that turns when open. FAQ rows remain flat, separated by rules, with a plus icon that rotates. Open content enters with a short vertical transition. There is no form-field system on this landing page; contact uses real anchor links.

## Do's and Don'ts

### Do:

- **Do** preserve the original PNG logo and its proportions.
- **Do** pair Sora headings with Inter explanation and controls.
- **Do** retain thin rules, open reading space, and circular construction geometry.
- **Do** keep related copy in one motion group and reserve space for moving layers on narrow screens.
- **Do** label illustrative diagrams clearly and preserve semantic tab and disclosure controls.

### Don't:

- **Don't** make cobalt the dominant background for ordinary content or primary commercial buttons.
- **Don't** turn every content block into a raised card.
- **Don't** replace the original logo with a redrawn approximation.
- **Don't** present a process diagram as a video or add a playback-style trigger to it.
