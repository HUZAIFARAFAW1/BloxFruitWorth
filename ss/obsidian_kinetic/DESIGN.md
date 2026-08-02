---
name: Obsidian Kinetic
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
  on-surface-variant: '#c2c6d6'
  inverse-surface: '#e5e1e6'
  inverse-on-surface: '#303034'
  outline: '#8c909f'
  outline-variant: '#424754'
  surface-tint: '#adc6ff'
  primary: '#adc6ff'
  on-primary: '#002e6a'
  primary-container: '#4d8eff'
  on-primary-container: '#00285d'
  inverse-primary: '#005ac2'
  secondary: '#d2bbff'
  on-secondary: '#3f008e'
  secondary-container: '#6001d1'
  on-secondary-container: '#c9aeff'
  tertiary: '#4edea3'
  on-tertiary: '#003824'
  tertiary-container: '#00a572'
  on-tertiary-container: '#00311f'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#eaddff'
  secondary-fixed-dim: '#d2bbff'
  on-secondary-fixed: '#25005a'
  on-secondary-fixed-variant: '#5a00c6'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#131316'
  on-background: '#e5e1e6'
  surface-variant: '#353438'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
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
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
  mono-technical:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 20px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style

The design system is engineered for a premium gaming "Team Finder" experience, balancing high-performance utility with an immersive, atmospheric aesthetic. The target audience consists of competitive and social gamers who value speed, clarity, and a "pro-tier" digital environment.

The style is a sophisticated blend of **Glassmorphism** and **Corporate Modern** gaming aesthetics. It utilizes deep obsidian surfaces, translucent layering, and strategic neon accents to create a sense of depth and energy. The emotional response should be one of "focused intensity"—clean enough for rapid navigation, but atmospheric enough to feel like a native extension of a high-end gaming rig. Key visual drivers include subtle outer glows (simulating hardware RGB), high-fidelity typography, and blurred background textures that prevent the dark UI from feeling flat or heavy.

## Colors

The palette is built on a foundation of **Deep Obsidian (#08080B)**, providing a high-contrast base that allows vibrant functional colors to pop. 

- **Primary (Blue):** Used for main actions, active states, and primary navigation.
- **Accent (Purple):** Used for "Pro" features, team leader highlights, and rare achievements.
- **Semantic Colors:** Emerald (Success), Orange (Warning), and Red (Danger) are reserved for status indicators, player availability, and destructive actions.
- **Glass Layers:** Surfaces utilize low-opacity white fills with heavy backdrop blurs (20px+) to create the signature glass effect without sacrificing legibility. 
- **Glows:** Primary and Accent colors should be used as soft, 15-30% opacity drop shadows to create a "bloom" effect on interactive elements.

## Typography

This design system uses **Geist** exclusively to maintain a technical, mono-spaced influence while preserving the readability of a modern sans-serif. 

Headlines utilize tight letter-spacing and heavy weights to feel authoritative. Labels and small metadata use increased letter-spacing and uppercase styling to mimic "HUD" (Heads-Up Display) elements common in gaming interfaces. For mobile, display sizes scale down aggressively to ensure primary CTAs remain "above the fold" while maintaining the bold, impactful character of the brand.

## Layout & Spacing

The layout follows a **Fluid Grid** philosophy with a 12-column structure for desktop and a 4-column structure for mobile. 

- **Containers:** Content is housed in glassmorphic cards that utilize a 24px (md) internal padding.
- **Rhythm:** An 8px-based stepping system is used for component internal spacing, while layout-level spacing uses a more generous 20px gutter to allow the background glows and blurs to "breathe."
- **Reflow:** On mobile, the "Team Finder" sidebar collapses into a bottom-anchored navigation bar, and grid-based player cards stack vertically to maintain high-touch targets.

## Elevation & Depth

Hierarchy is established through **Backdrop Blurs** and **Tonal Layering** rather than traditional black shadows.

1.  **Level 0 (Floor):** Pure Deep Obsidian (#08080B).
2.  **Level 1 (Card/Container):** Glassmorphic surface (3% white fill) with a 20px backdrop blur and a 1px "inner-glow" border (8% white).
3.  **Level 2 (Hover/Active):** Increased surface opacity (6% white) and a subtle outer-glow using the Primary or Accent color (blur: 15px, spread: -5px, opacity: 0.2).
4.  **Level 3 (Overlays/Modals):** High contrast glass (10% white fill) with a dark overlay backdrop (60% black) to isolate the user's focus.

## Shapes

The design system utilizes a distinct **20px radius** for all primary containers, cards, and large buttons. This generous rounding softens the "hard-tech" feel of the Geist typeface, making the UI feel modern and approachable like a premium mobile app.

Small elements like checkboxes, tags/chips, and tooltips use a scaled-down 8px radius. Avatars for players are strictly circular to contrast against the rectangular grid of the team finder.

## Components

- **Buttons:** Primary buttons feature a solid Blue gradient with a subtle top-edge highlight. Secondary buttons are "Ghost" style with a 1px glass border and a blur effect behind them.
- **Player Cards:** The core of the Team Finder. Use 20px rounded glass containers. Player stats should be displayed in `mono-technical` typography for a "pro" look.
- **Status Chips:** Small, pill-shaped indicators for "In-Game," "LFG," or "Offline." Use a "dot" icon with a pulse animation for active states.
- **Inputs:** Fields should have a dark, 2% white fill and a 1px border that glows Blue on focus. Use placeholder text in a muted grey-blue.
- **Progress Bars:** Thin, sleek lines (4px height). The "filled" portion should have a linear gradient from Primary to Accent color.
- **Modals:** Use a heavy backdrop blur (30px) to completely obscure the background content, making the modal feel like it is floating in a pressurized environment.