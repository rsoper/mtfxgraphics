---
name: "MTFX Graphics — Motorsport & Print System"
description: "High-contrast motorsport and custom print design system built around electric racing blue, racing red, sharp 2px edges, and bold condensed display type."
---

## Overview

MTFX Graphics is a full-service custom graphics shop producing race car vinyl wraps, commercial fleet branding, custom t-shirts, embroidered hats, and die-cut stickers. The design language channels pit-lane precision and shop-floor authenticity: crisp light-mode surfaces anchored by electric racing blue (`#00177F` / `#0026B8`) and racing red (`#BB0013` / `#DC141E`), sharp 2px corners, high-contrast 2px structural borders, zero drop shadows, and condensed display typography paired with clean geometric body copy and monospace spec tags.

## Colors

The palette draws directly from the MTFX Graphics logo: deep electric racing blue for primary actions and brand authority, racing red for high-visibility accents and motorsport highlights, and cool-tinted neutral surfaces for crisp contrast without glare.

- **Primary:** Electric racing blue for primary CTAs, active navigation states, and key brand anchors.
- **Secondary:** Racing red for high-priority highlights, track/rush callouts, and interactive accents.
- **Surfaces:** Cool off-white (`#FBF8FF`) and crisp white (`#FFFFFF`) cards separated by 2px borders and tonal shifts rather than shadows.

```yaml
colors:
  brand-blue: "#0026B8"
  brand-red: "#DC141E"
  light:
    primary: "#00177F"
    on-primary: "#FFFFFF"
    primary-container: "#0026B8"
    on-primary-container: "#FFFFFF"
    secondary: "#BB0013"
    on-secondary: "#FFFFFF"
    secondary-container: "#E51D23"
    on-secondary-container: "#FFFFFF"
    tertiary: "#560800"
    on-tertiary: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    background: "#FBF8FF"
    on-background: "#1A1B23"
    surface: "#FBF8FF"
    surface-dim: "#DAD9E4"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F2FE"
    surface-container: "#EEECF8"
    surface-container-high: "#E8E7F3"
    surface-container-highest: "#E3E1ED"
    on-surface: "#1A1B23"
    surface-variant: "#E1E1F3"
    on-surface-variant: "#444654"
    outline: "#757686"
    outline-variant: "#C5C5D7"
    inverse-surface: "#2F3039"
    inverse-on-surface: "#F1EFFB"
  dark:
    primary: "#BBC3FF"
    on-primary: "#001D94"
    primary-container: "#0026B8"
    on-primary-container: "#FFFFFF"
    secondary: "#FFB4AB"
    on-secondary: "#690006"
    secondary-container: "#CE0016"
    on-secondary-container: "#FFDCD8"
    background: "#12131B"
    on-background: "#E3E1ED"
    surface: "#12131B"
    surface-container-lowest: "#0D0E15"
    surface-container-low: "#1A1B23"
    surface-container: "#1E1F27"
    surface-container-high: "#292932"
    on-surface: "#E3E1ED"
    on-surface-variant: "#C5C5D7"
    outline: "#8F8FA0"
    outline-variant: "#444654"
```

## Typography

**Oswald** (700) delivers condensed, high-impact motorsport headlines with tight tracking. **DM Sans** handles all body copy, service descriptions, and form controls with clean legibility. **IBM Plex Mono** styles technical material specs (`3M IJ180`, `Avery 1105`, turnaround times, pricing tiers) using `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Oswald"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 60px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Oswald"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Oswald"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Oswald"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Oswald"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "DM Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

Desktop uses a 12-column max-width (`1280px`) editorial shop showcase with a sticky left service navigation rail (`260px`–`280px`) and a right scrolling build, pricing, and quote feed. All spacing follows a strict 4px/8px grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Zero drop shadows. Hierarchy is established exclusively through 2px solid structural borders (`outline-variant` or `on-surface` for active/featured states) and crisp tonal surface steps (`surface` -> `surface-container-lowest` -> `surface-container-low`).

## Shapes

Sharp 2px motorsport edges across cards, buttons, inputs, and badges. Nothing is pill-shaped except status dots; interactive controls stay crisp and architectural.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 2px
  md: 4px
  lg: 4px
  full: 9999px
```

## Motion & Micro-interaction

Fast, mechanical transitions with zero bounce. Hover states snap in `100ms` via color and border shifts; drawer or tab transitions settle in `200ms`.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Direct, shop-floor authentic voice: **"Track-ready liveries. Fleet-grade vinyl. Merch that holds up."**
- **Capitalisation:** Uppercase condensed `Oswald` for major section headings and badges; sentence case for body copy and form labels.
- **Terminology:** Use real shop specs (`3M IJ180mC`, `Avery Dennison 1105`, `DTF & Screen Print`, `3D Puff Embroidery`, `UV-Laminated Die-Cut`).
- **Action Labels:** Verb-first outcomes (`Request Custom Quote`, `Explore Wrap Specs`, `View Build Details`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
