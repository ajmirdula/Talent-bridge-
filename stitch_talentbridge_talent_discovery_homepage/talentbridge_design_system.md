---
name: "TalentBridge"
description: "Playful, pastel-framed talent discovery platform pairing crisp navy typography with soft baby blue, peach, mint, lilac, and blush pink surfaces."
---

## Overview

TalentBridge is an approachable, energetic creative talent discovery platform where emerging creators showcase their craft and connect with real opportunities. The visual language pairs a vibrant **Electric Purple**, **Coral**, and **Golden Yellow** accent palette with **Soft White** surfaces and crisp **Dark Charcoal** ink.

The aesthetic blends **Corporate / Modern** clarity with **Tactile** warmth: generous rounded corners, crisp dark charcoal outlines, vibrant framed illustrations, and expressive sticker icons that make every section feel inviting without clutter.

## Colors

The palette anchors on **Electric Purple** (`#5B35D5`) for primary actions and bold display accents, **Coral** (`#FF6B6B`) for energetic secondary CTAs and highlights, and **Golden Yellow** (`#FFC857`) for warm stickers and badges, all grounded by **Soft White** (`#F8F7FF`) backgrounds and **Dark Charcoal** (`#202033`) typography and borders.

- **Electric Purple (`electric-purple`):** Primary brand accent, solid CTA buttons, and bold display numerals.
- **Coral (`coral`):** Secondary CTA fill, closing band surface, and warm highlight frames.
- **Golden Yellow (`golden-yellow`):** Sticker accents, category pills, and energetic highlights.
- **Soft White (`soft-white`):** Clean, airy page and section background.
- **Dark Charcoal (`dark-charcoal`):** High-contrast ink and crisp 2px outlines.

```yaml
colors:
  electric-purple: "#5B35D5"
  on-electric-purple: "#FFFFFF"
  coral: "#FF6B6B"
  on-coral: "#202033"
  golden-yellow: "#FFC857"
  on-golden-yellow: "#202033"
  soft-white: "#F8F7FF"
  on-soft-white: "#202033"
  dark-charcoal: "#202033"
  on-dark-charcoal: "#F8F7FF"
  purple-tint: "#EDE8FF"
  on-purple-tint: "#202033"
  coral-tint: "#FFE5E5"
  on-coral-tint: "#202033"
  yellow-tint: "#FFF2D6"
  on-yellow-tint: "#202033"
  navy: "#1A2B56"
  on-navy: "#FFFFFF"
  cream: "#FFFDF5"
  on-cream: "#1A2B56"
  lilac: "#E8DDFF"
  on-lilac: "#1A2B56"
  mint: "#D4F5E9"
  on-mint: "#1A2B56"
  peach: "#FFD8BE"
  on-peach: "#1A2B56"
  peach-detail: "#FFE0CC"
  on-peach-detail: "#1A2B56"
  baby-blue: "#D6EFFF"
  on-baby-blue: "#1A2B56"
  butter: "#FFF3C4"
  on-butter: "#1A2B56"
  blush-pink: "#FFD6E0"
  on-blush-pink: "#1A2B56"
  muted-grey: "#565469"
  bio-grey: "#555466"
  footer-blue: "#CFE3FF"
  footer-navy: "#0B1F3A"
  light:
    primary: "#430ABE"
    on-primary: "#FFFFFF"
    primary-container: "#5B35D5"
    on-primary-container: "#FFFFFF"
    secondary: "#AE2F34"
    on-secondary: "#FFFFFF"
    secondary-container: "#FF6B6B"
    on-secondary-container: "#202033"
    tertiary: "#553C00"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFC857"
    on-tertiary-container: "#202033"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F8F7FF"
    on-background: "#202033"
    surface: "#FFFFFF"
    surface-dim: "#DDD8E5"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F8F7FF"
    surface-container: "#F1EBF9"
    surface-container-high: "#ECE6F3"
    surface-container-highest: "#E6E0ED"
    on-surface: "#202033"
    surface-variant: "#E6DFF4"
    on-surface-variant: "#484555"
    outline: "#797586"
    outline-variant: "#CAC3D7"
    inverse-surface: "#202033"
    inverse-on-surface: "#F8F7FF"
    inverse-primary: "#CBBEFF"
  dark:
    primary: "#CBBEFF"
    on-primary: "#330099"
    primary-container: "#5B35D5"
    on-primary-container: "#D2C6FF"
    secondary: "#FFB3B0"
    on-secondary: "#68000F"
    secondary-container: "#901822"
    on-secondary-container: "#FF9E9B"
    tertiary: "#F4BE4E"
    on-tertiary: "#412D00"
    tertiary-container: "#725200"
    on-tertiary-container: "#FCC555"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#14121B"
    on-background: "#E6E0ED"
    surface: "#14121B"
    surface-dim: "#14121B"
    surface-bright: "#3A3842"
    surface-container-lowest: "#0F0D16"
    surface-container-low: "#1C1A24"
    surface-container: "#201E28"
    surface-container-high: "#2B2932"
    surface-container-highest: "#36333D"
    on-surface: "#E6E0ED"
    surface-variant: "#484555"
    on-surface-variant: "#CAC3D7"
    outline: "#938EA0"
    outline-variant: "#484555"
    inverse-surface: "#E6E0ED"
    inverse-on-surface: "#312F39"
    inverse-primary: "#623EDC"
```

## Typography

**Plus Jakarta Sans** brings bold, geometric modern energy to hero headlines and step numerals, while **Rubik** provides friendly, rounded legibility across navigation, body copy, pill tags, and buttons. **Red Hat Mono** is reserved for metadata or numerical tags when needed.

```yaml
typography:
  display-xl:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 58px
    fontWeight: 800
    lineHeight: 64px
    letterSpacing: -1.5px
  display-xl-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.5px
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 44px
    fontWeight: 800
    lineHeight: 50px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 30px
    fontWeight: 800
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 800
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Rubik"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Rubik"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Rubik"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Rubik"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Rubik"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Rubik"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Rubik"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Rubik"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Landing pages use full-bleed pastel section bands with a centered **Fixed-Max-Width Grid** (`max-w-7xl` / `1280px`) and generous horizontal padding (`24px` mobile, `48px` desktop). An 8px base spacing rhythm keeps internal card padding, pill gaps, and vertical section breathing room balanced.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal pastel bands** and **crisp 2px navy borders** on interactive pills, secondary buttons, and sticker-framed photos rather than heavy drop shadows. The sticky rounded navigation bar floats over page content with a clean white surface, subtle navy border, and soft ambient shadow.

## Shapes

Generous, friendly rounding defines the entire interface: full pill radii (`9999px`) for navigation bars, buttons, and category tags, and `24px`–`32px` rounded corners for hero photo frames and "How it works" step boxes.

```yaml
rounded:
  sm: 8px
  DEFAULT: 16px
  md: 20px
  lg: 24px
  xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel buoyant and responsive. Buttons and category pills lift subtly on hover (`transform`) and settle quickly on press, while floating hero stickers remain calm and grounded.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, encouraging, and direct—celebrating emerging creators without hype or corporate jargon.
- **Capitalisation:** Sentence case for headlines, subcopy, and buttons ("Discover hidden talent", "Join as talent", "See opportunities").
- **Terminology:** Refer to creators as "talent" and gigs/auditions as "opportunities".
- **Button labels:** Clear, inviting verb phrases ("Join as talent", "See opportunities", "Join now").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
