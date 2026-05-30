---
name: Kinetic Dex
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1b1c1c'
  surface-container: '#202020'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353535'
  on-surface: '#e5e2e1'
  on-surface-variant: '#ebbbb4'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#303030'
  outline: '#b18780'
  outline-variant: '#603e39'
  surface-tint: '#ffb4a8'
  primary: '#ffb4a8'
  on-primary: '#690100'
  primary-container: '#ff5540'
  on-primary-container: '#5c0000'
  inverse-primary: '#c00100'
  secondary: '#74d1ff'
  on-secondary: '#003548'
  secondary-container: '#199bcb'
  on-secondary-container: '#002e3f'
  tertiary: '#f2c000'
  on-tertiary: '#3d2f00'
  tertiary-container: '#d1a600'
  on-tertiary-container: '#4f3d00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad4'
  primary-fixed-dim: '#ffb4a8'
  on-primary-fixed: '#410000'
  on-primary-fixed-variant: '#930100'
  secondary-fixed: '#c1e8ff'
  secondary-fixed-dim: '#74d1ff'
  on-secondary-fixed: '#001e2b'
  on-secondary-fixed-variant: '#004d67'
  tertiary-fixed: '#ffe08d'
  tertiary-fixed-dim: '#f2c000'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#584400'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353535'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  data-numeral:
    fontFamily: JetBrains Mono
    fontSize: 18px
    fontWeight: '500'
    lineHeight: 24px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
  margin-mobile: 16px
  margin-desktop: 48px
  max-width: 1280px
---

## Brand & Style
The design system is engineered to feel like a premium, high-performance handheld laboratory tool. It targets a tech-savvy audience that values data density paired with extreme legibility. The aesthetic is a hybrid of **Modern Corporate** and **Sleek Gadgetry**, utilizing precision-engineered components, subtle depth, and high-frequency color accents.

The emotional response should be one of "Expertise" and "Discovery." It moves away from toy-like aesthetics toward a sophisticated scientific interface. Every interaction should feel tactile and responsive, mimicking the feedback of high-end consumer electronics.

## Colors
The palette is rooted in the iconic "Pokedex Red," used sparingly for high-impact actions and critical branding. **Electric Blue** serves as the primary functional color for links, toggles, and data visualization, representing the "energy" of the digital interface.

**Dark Charcoal** and **Deep Blacks** form the structural foundation in dark mode to reduce eye strain during long research sessions. For the type-based badges, use a secondary "Elemental Palette":
- **Grass:** #63BB5B
- **Fire:** #FF9C54
- **Water:** #4E90D5
- **Electric:** #F3D23B
- **Psychic:** #F97176
- **Steel:** #5A8EA1

Dark mode is the flagship experience, while Light mode maintains professional clarity using soft gray backgrounds and high-contrast charcoal text.

## Typography
This design system utilizes **Inter** for all primary interface elements to ensure maximum readability across varying pixel densities. Its neutral, systematic tone reinforces the "scientific tool" narrative. 

To introduce a technical, data-heavy "gadget" feel, **JetBrains Mono** is used for labels, IDs (e.g., #0001), and numerical statistics. This monospaced secondary font creates a visual distinction between narrative content and hard data points. All display headings should use tighter letter spacing and heavy weights to command attention.

## Layout & Spacing
The layout follows a **Fluid Grid** model with a 12-column structure for desktop and a 4-column structure for mobile. A strict 4px/8px baseline rhythm ensures vertical consistency across all data rows and cards.

- **Mobile:** Single column list or 2-column grid for cards. 16px side margins.
- **Tablet:** 3-column grid for cards. Side-panel navigation for entry details.
- **Desktop:** Fixed-width center container (1280px). Utilizes a "Dashboard" approach where the entry list and the detailed data visualization are visible simultaneously in split-pane views.

Gutters are kept tight (16px) to maximize screen real estate for high-density information displays.

## Elevation & Depth
Depth is created through **Tonal Layering** rather than aggressive shadows. In Dark Mode, surfaces "rise" by becoming lighter (Surface 0: #121212, Surface 1: #1E1E1E, Surface 2: #2C2C2C). 

Subtle **Ambient Shadows** are used only on primary floating elements (like the Pokemon image container) to give them a "holographic" lift. These shadows should be extra-diffused with a low-opacity tint of the primary red or blue to suggest light emission from the device's screen. Use a 1px inner border (stroke) on cards in dark mode to define edges against deep backgrounds.

## Shapes
The design system employs a **Soft** shape language. While 0px radius feels too industrial, a heavy roundedness (8px+) feels too playful. The 4px (0.25rem) base radius provides a modern, precision-machined look. 

Buttons and input fields follow this 4px standard. Large containers or "Hero Cards" may use the **rounded-lg** (8px) setting to create a distinct visual hierarchy. Circular shapes are reserved strictly for status indicators (Active/Inactive) and the "Primary Lens" brand element.

## Components
- **Primary Buttons:** High-gloss Pokemon Red (#FF0000) with white text. On hover, apply a subtle inner-glow.
- **Data Cards:** 1px stroke (Light: #E0E0E0, Dark: #333333). Backgrounds should be Surface 1. Pokemon images should "break" the top boundary of the card slightly for a 3D effect.
- **Type Badges:** Pill-shaped, using the Elemental Palette. Text is white or high-contrast dark depending on the badge background. Use `label-caps` for the typography.
- **Stat Bars:** Horizontal bars. Use Electric Blue (#30A7D7) for filled states and a muted neutral for empty tracks. Animating the fill on load is recommended for the "gadget" feel.
- **Input Fields:** Flat styling with a 2px bottom border that glows Electric Blue when focused.
- **Lists:** Clean rows with JetBrains Mono ID numbers on the left, high-resolution thumbnails, and right-aligned "Type" indicators.
- **Scanning Reticle:** A custom component consisting of four corner brackets that frame the Pokemon image, pulsing slowly to indicate a "Live Feed" state.