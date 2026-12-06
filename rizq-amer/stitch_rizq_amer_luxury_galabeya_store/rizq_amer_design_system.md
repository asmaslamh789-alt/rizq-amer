---
name: "RIZQ AMER — Egyptian Heritage Luxury"
description: "An editorial luxury Arabic-first RTL design system for RIZQ AMER (رزق عامر), celebrating authentic two-piece Egyptian Baladi Galabeya sets in warm cream, deep espresso brown, and brushed gold."
---

## Overview

RIZQ AMER (رزق عامر) is an authentic Egyptian men's traditional clothing house specializing exclusively in complete two-piece layered Baladi Galabeya sets—pairing an outer colored Egyptian Baladi Galabeya with a dedicated white inner Galabeya sold together as one unified outfit.

The aesthetic blends **Editorial Minimalism** with **Tactile Heritage Luxury**: generous warm-cream negative space (`#F7F2E9`), deep espresso brown (`#493426`) for authoritative typography and primary actions, brushed gold (`#B89A68`) for heritage accents, and soft sand beige (`#E8DDCC`) for subtle tonal separation. Every screen is strictly Arabic-first (`dir="rtl"`), using Egyptian Pounds (`ج.م`) and authentic Egyptian craft terminology.

## Colors

The palette honors the brand's exact heritage hues—Warm Cream, Deep Brown, Elegant Gold, Soft Beige, and crisp White—paired with contrast-verified semantic roles for light-mode editorial commerce.

- **Brand Anchors:** `warm-cream` (`#F7F2E9`) forms the sunlit linen canvas; `deep-brown` (`#493426`) anchors primary buttons and display type; `elegant-gold` (`#B89A68`) marks luxury accents, badges, and dividers; `soft-beige` (`#E8DDCC`) grounds secondary cards and tonal bands.
- **Contrast & Pairing:** Always pair `primary` (`#493426`) with `on-primary` (`#FFFFFF`), and `surface` (`#F7F2E9`) with `on-surface` (`#1D1C16`) or `on-surface-variant` (`#4F453F`). Use `elegant-gold` (`#B89A68`) for borders, icons on dark surfaces, and decorative accents rather than small body text on light cream.

```yaml
colors:
  warm-cream: "#F7F2E9"
  deep-brown: "#493426"
  elegant-gold: "#B89A68"
  soft-beige: "#E8DDCC"
  pure-white: "#FFFFFF"
  accent: "#B89A68"
  success: "#2E5E4E"
  warning: "#9A6B22"
  light:
    primary: "#493426"
    on-primary: "#FFFFFF"
    primary-container: "#584233"
    on-primary-container: "#FFFFFF"
    secondary: "#735A2E"
    on-secondary: "#FFFFFF"
    secondary-container: "#E8DDCC"
    on-secondary-container: "#493426"
    tertiary: "#283C3E"
    on-tertiary: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    background: "#F7F2E9"
    on-background: "#1D1C16"
    surface: "#F7F2E9"
    surface-dim: "#E8DDCC"
    surface-bright: "#FEF9F0"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F8F3EA"
    surface-container: "#F2EDE4"
    surface-container-high: "#E8DDCC"
    surface-container-highest: "#DDD1BE"
    on-surface: "#1D1C16"
    surface-variant: "#E8DDCC"
    on-surface-variant: "#4F453F"
    outline: "#81756E"
    outline-variant: "#D3C4BC"
    inverse-surface: "#32302B"
    inverse-on-surface: "#F7F2E9"
    scrim: "#000000"
```

## Typography

Typography pairs **Amiri**—a classical Naskh Arabic editorial serif with refined calligraphic proportions—for display headlines and brand statements, with **Cairo**—a clean, geometric-humanist Arabic sans-serif—for navigation, product cards, filters, forms, and body copy. **PT Mono** handles tabular SKU codes and order numbers.

All Arabic text uses natural RTL flow (`dir="rtl"`), `tabular-nums` on prices in Egyptian Pounds (`ج.م`), and generous line-heights (`1.3`–`1.6`) so Arabic diacritics and ascenders never clip.

```yaml
typography:
  display-lg:
    fontFamily: "Amiri"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 68px
    letterSpacing: 0px
  display-lg-mobile:
    fontFamily: "Amiri"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: 0px
  display-md:
    fontFamily: "Amiri"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 54px
    letterSpacing: 0px
  display-md-mobile:
    fontFamily: "Amiri"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Amiri"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: 0px
  headline-lg-mobile:
    fontFamily: "Amiri"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Cairo"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Cairo"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Cairo"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Cairo"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Cairo"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Cairo"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Cairo"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Cairo"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Cairo"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Cairo"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "PT Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.5px
```

## Layout & Spacing

The storefront uses a **Fixed-Max-Width Editorial Grid** (`max-w-7xl` / `1280px` container) with generous horizontal padding (`24px` on mobile, `48px` on desktop) and a strict `8px` spacing scale. Sections breathe with `64px` vertical separation on desktop, while product grids use `24px` gutters across 4-column desktop, 2-column tablet, and 1–2 column mobile layouts.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **Tonal Layering** and **Subtle Hairline Borders** rather than heavy drop shadows. Primary product photography sits on `surface-container-lowest` (`#FFFFFF`) or `soft-beige` (`#E8DDCC`) frames against the `warm-cream` (`#F7F2E9`) page canvas, separated by `1px` `outline-variant` (`#D3C4BC`) borders. Interactive cards lift gently on hover with a warm, low-opacity espresso shadow (`rgba(73, 52, 38, 0.08)`).

## Shapes

The shape language balances tailored architectural crispness with approachable warmth: editorial product cards and imagery use subtle `8px` (`DEFAULT`) or `12px` (`md`) corners, buttons use `6px`–`8px` tailored radii, and pill badges (`9999px`) are reserved for collection tags and size/color swatches.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion feels like tailored fabric—smooth, unhurried, and deliberate. Button and swatch hover transitions complete in `150ms`, while product image zoom and drawer/modal entrances decelerate smoothly over `280ms`. Only `transform`, `opacity`, and color properties animate.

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

- **Language & Direction:** Exclusively Arabic (`dir="rtl"`), warm, dignified, and proud of Egyptian craftsmanship.
- **Product Terminology:** Every product is explicitly presented as **"طقم جلابية بلدي كامل (قطعتين: جلابية خارجية + جلابية بيضاء داخلية)"**. Never sell or list the outer or inner piece separately.
- **Currency & Numbers:** All prices use Egyptian Pounds (`ج.م`), e.g., `١,٨٥٠ ج.م` or `1,850 ج.م` with `tabular-nums`.
- **Action Labels:** Action-oriented Arabic verbs: `تسوق الآن`, `أضف للسلة`, `معاينة سريعة`, `عرض التفاصيل`, `إتمام الطلب`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **DO** set `dir="rtl"` and `lang="ar"` on every HTML document.
- **DO** show both layers (colored outer Egyptian Baladi Galabeya + visible white inner Galabeya underneath) on every product card and detail view.
- **DON'T** use Gulf Thobe / Saudi robe silhouettes, single-layer robes, or generic Western fashion photography.
- **DON'T** use arbitrary hex colors or unstyled Tailwind defaults—use only tokens from `tailwind.config.js`.
- **DON'T** use `backdrop-blur` or neon/glassmorphism effects; keep surfaces solid, warm, and tactile.
