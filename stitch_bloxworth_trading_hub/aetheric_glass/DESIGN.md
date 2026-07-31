---
name: Aetheric Glass
colors:
  surface: '#131316'
  surface-dim: '#131316'
  surface-bright: '#39393c'
  surface-container-lowest: '#0e0e11'
  surface-container-low: '#1b1b1f'
  surface-container: '#201f23'
  surface-container-high: '#2a292d'
  surface-container-highest: '#353438'
  on-surface: '#e5e1e6'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e5e1e6'
  inverse-on-surface: '#303034'
  outline: '#849495'
  outline-variant: '#3a494b'
  surface-tint: '#00dce6'
  primary: '#e0fdff'
  on-primary: '#00373a'
  primary-container: '#00f2fe'
  on-primary-container: '#006a70'
  inverse-primary: '#00696f'
  secondary: '#ffb1c4'
  on-secondary: '#65002e'
  secondary-container: '#ff4a8d'
  on-secondary-container: '#590028'
  tertiary: '#fff6e4'
  on-tertiary: '#3b2f00'
  tertiary-container: '#fed83a'
  on-tertiary-container: '#725e00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#6ff6ff'
  primary-fixed-dim: '#00dce6'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f53'
  secondary-fixed: '#ffd9e1'
  secondary-fixed-dim: '#ffb1c4'
  on-secondary-fixed: '#3f001a'
  on-secondary-fixed-variant: '#8f0044'
  tertiary-fixed: '#ffe173'
  tertiary-fixed-dim: '#e8c423'
  on-tertiary-fixed: '#221b00'
  on-tertiary-fixed-variant: '#554500'
  background: '#131316'
  on-background: '#e5e1e6'
  surface-variant: '#353438'
  surface-alt: '#05070d'
  surface-glass: '#0e121b'
  accent-gold: '#ffd700'
  status-success: '#00e676'
  status-error: '#ff5252'
  brand-discord: '#5865F2'
  brand-roblox: '#00A2FF'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  max-width: 1280px
---

## Brand & Style
The design system focuses on a **Dark Glassmorphism** aesthetic, designed to evoke the feeling of a premium, high-tech command center for traders. The brand personality is "Advanced Hub"—it feels authoritative and official, yet pulses with the energy of the gaming community through neon accents.

The visual style utilizes deep, layered backgrounds with translucent "frosted" glass cards. Visual interest is generated through high-contrast gradients and vibrant glow effects that signify value and rarity, essential for a trading environment. Interactions are smooth and liquid, utilizing consistent easing to reinforce the high-fidelity feel.

## Colors
The palette is centered around an "Infinite Dark" foundation. The primary **Cyan (#00f2fe)** represents the flow of trade and energy, while the **Fuchsia (#ff007f)** provides a high-energy contrast for calls to action and critical highlights.

- **Backgrounds:** Use the Base Background for the main canvas and Alt Background for sectioning or recessed areas.
- **Surface Glass:** Applied to cards and overlays with 60-80% opacity.
- **Borders:** Use a subtle White at 10% opacity (`rgba(255, 255, 255, 0.1)`) to define edges without breaking the glass effect.
- **Gradients:** Use a linear gradient from Cyan to Fuchsia (typically 135deg) for primary headers and featured elements.

## Typography
This design system uses **Geist** for its clean, modern, and technical feel, ensuring legibility even against vibrant backgrounds. **JetBrains Mono** is introduced for labels and data points (like fruit values or trade counts) to reinforce the "hub" and "data-driven" nature of the product.

- **Headers:** Utilize `bg-clip-text` with the Cyan-to-Fuchsia gradient for `display-lg` and `headline-lg` to create focal points.
- **Letter Spacing:** Headlines should have a slight negative tracking for a more compact, premium look.
- **Hierarchy:** Ensure labels for trade status (e.g., "W/F/L") always use the monospaced font for distinct visual separation from descriptive text.

## Layout & Spacing
The layout follows a **Fluid Grid** model with a maximum width of 1280px to keep content accessible on large monitors. 

- **Grid:** 12-column system on desktop, 4-column on mobile.
- **Spacing Rhythm:** Based on a 4px scale. Components should primarily use 16px (4 units) or 24px (6 units) for internal padding.
- **Layout Philosophy:** Elements should feel like they are floating. Use generous margins between card groups (32px - 48px) to allow the background glows and blurs to "breathe."

## Elevation & Depth
Depth is created through **Backdrop Blur** and **Tonal Layering** rather than traditional black shadows.

- **Glass Effect:** All cards must use `backdrop-filter: blur(20px)`.
- **Inner Glow:** Apply a very subtle 1px inner border of white/10 to simulate light hitting the edge of the glass.
- **Shadows:** Instead of black shadows, use "Neon Glows" for active or hovered elements. This is a soft, diffused drop-shadow using the primary color (`rgba(0, 242, 254, 0.3)`) with a large blur radius (20px-30px).
- **Z-Index:** Trading modals and pop-overs should have a higher blur (40px) to effectively isolate the user from the background content.

## Shapes
The shape language is sophisticated and modern. 

- **Standard Elements:** Buttons and small cards use `rounded-lg` (1rem / 16px).
- **Main Containers:** Larger trading cards and section containers use `rounded-xl` (1.5rem / 24px) or up to 32px to emphasize the "soft glass" aesthetic.
- **Interactive States:** Inputs maintain a consistent 12px-16px radius to match the primary buttons.

## Components
- **Buttons:** 
    - *Primary:* Cyan background with Fuchsia text on hover, or a gradient fill. 
    - *Glass:* Transparent background, white/10 border, 20px blur. 
    - *Transitions:* All interactive states must use a `200ms ease-in-out` transition for color, opacity, and transform (scale 1.02 on hover).
- **Trading Cards:** Feature the fruit image prominently against a subtle radial glow. Include a "Value" label using the monospaced font.
- **Input Fields:** Darker than the card surface (`#05070d`) with a subtle 1px border that glows Cyan when focused.
- **Chips/Badges:** Use small, pill-shaped containers with low-opacity fills of the status colors (Success, Error, Gold) and high-opacity text.
- **Lists:** Trading history lists should use alternating row opacities or subtle 1px dividers in white/05 to maintain a clean vertical rhythm.