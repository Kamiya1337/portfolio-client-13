---
name: Academic Scrapbook
colors:
  surface: '#fff8f6'
  surface-dim: '#f8d1cb'
  surface-bright: '#fff8f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff0ee'
  surface-container: '#ffe9e5'
  surface-container-high: '#ffe2dd'
  surface-container-highest: '#ffdad4'
  on-surface: '#2b1613'
  on-surface-variant: '#574146'
  inverse-surface: '#422a26'
  inverse-on-surface: '#ffedea'
  outline: '#8a7176'
  outline-variant: '#ddbfc5'
  surface-tint: '#ab2c5d'
  primary: '#ab2c5d'
  on-primary: '#ffffff'
  primary-container: '#f06292'
  on-primary-container: '#5e002b'
  inverse-primary: '#ffb1c5'
  secondary: '#8d4d38'
  on-secondary: '#ffffff'
  secondary-container: '#fdaa90'
  on-secondary-container: '#783c28'
  tertiary: '#006e1e'
  on-tertiary: '#ffffff'
  tertiary-container: '#3ca846'
  on-tertiary-container: '#00350a'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffd9e1'
  primary-fixed-dim: '#ffb1c5'
  on-primary-fixed: '#3f001b'
  on-primary-fixed-variant: '#8b0e45'
  secondary-fixed: '#ffdbd0'
  secondary-fixed-dim: '#ffb59e'
  on-secondary-fixed: '#390c01'
  on-secondary-fixed-variant: '#713623'
  tertiary-fixed: '#8efa8d'
  tertiary-fixed-dim: '#72dd74'
  on-tertiary-fixed: '#002204'
  on-tertiary-fixed-variant: '#005314'
  background: '#fff8f6'
  on-background: '#2b1613'
  surface-variant: '#ffdad4'
typography:
  display:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.08em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  gutter: 24px
  margin: 32px
  container-max: 1200px
---

## Brand & Style

The brand personality is **scholarly, nostalgic, and creatively organized**. It targets academics, researchers, and creative professionals who value the tactile sensation of stationery and the structured chaos of a well-maintained physical journal.

The design style is a **refined Tactile-Minimalism**. It leverages the visual language of physical archives—paper textures, washi tape, and binder clips—but cleans them for a modern digital interface. The emotional goal is to evoke a sense of focused calm and intellectual curiosity, avoiding the "cluttered" look of traditional scrapbooks in favor of an airy, editorial presentation. 

Key visual hallmarks include:
- **Paper-inspired layering**: Elements appear as if placed on a desk.
- **Micro-textures**: Subtle dot-grid or graph-paper patterns within specific containers.
- **Stationery Accents**: Use of coral and rose hues to simulate highlighting and organizational tape, contrasted with vibrant, leafy greens for categorization.

## Colors

The palette is anchored in warm, low-contrast tones to reduce eye strain during long reading sessions.

- **Background**: A soft blush acts as the "tabletop" surface.
- **Surface**: The primary workspace uses a warm cream, mimicking high-quality archival paper.
- **Accents**: 
    - **Rose Pink (#f06292)**: Used for primary actions and important callouts.
    - **Soft Coral (#ffab91)**: Reserved for labels, tags, and "tape" elements.
    - **Leafy Green (#38a443)**: Used for tertiary containers, category highlights, success states, or differentiating academic subjects.
- **Text**: A deep, earthy brown (#3e2723) provides superior legibility while feeling softer and more "ink-like" than pure black.

## Typography

The typography system pairs a high-contrast, editorial serif with a friendly, modern sans-serif to bridge the gap between "classic book" and "digital tool."

- **Headlines**: Use **Playfair Display**. Its elegant serifs provide an authoritative, academic feel. Use tight line heights for large display titles to create a stylish, editorial look.
- **Body & Interface**: Use **Plus Jakarta Sans**. Its soft curves match the roundedness of the UI while maintaining high clarity at small sizes.
- **Hierarchy**: Emphasize hierarchy through weight and color (using the deep brown for body, and occasionally the rose-pink for decorative sub-headers).

## Layout & Spacing

The layout philosophy follows a **Fixed-Fluid Hybrid Grid**. Content is centered within a max-width container to mimic a physical journal or sheet of paper, while internal elements use fluid proportions.

- **Grid**: 12-column grid for desktop, 4-column for mobile.
- **Rhythm**: An 8px base unit governs all padding and margins. 
- **Composition**: Elements should occasionally "overlap" or be slightly offset (1-2 degrees of rotation for decorative cards) to reinforce the scrapbook aesthetic.
- **Responsive Behavior**: On mobile, margins reduce to 16px, and side-by-side "cards" stack vertically. Large serif headlines should scale down to ensure they don't break across too many lines.

## Elevation & Depth

Depth is achieved through **Soft Paper Shadows** rather than standard material shadows. 

- **Tonal Layers**: The background is the lowest level. Primary surfaces (Cream) sit just above it with a very faint, wide-spread shadow (e.g., `0px 4px 20px rgba(62, 39, 35, 0.05)`).
- **Interactive Depth**: When a card is hovered or an element is "active," the shadow deepens slightly and the element scales by 1-2%, simulating the physical lift of a piece of paper.
- **Detailing**: Use thin, 1px borders in a slightly darker shade of the surface color to define edges without adding heavy visual weight.

## Shapes

The shape language is **Soft and Approachable**. 

- **Primary Corners**: 0.5rem (8px) is the standard for cards and containers.
- **Decorative Shapes**: Use "notched" or "perforated" edges for specific secondary accents (like a Leafy Green receipt or a coral-pink label) to mimic torn paper or postage stamps.
- **Interactive Elements**: Buttons and input fields should match the 8px corner radius for a cohesive, tactile feel.

## Components

- **Buttons**: Primary buttons use the Rose Pink (#f06292) background with white text. Use a "pressed" state that removes the shadow to simulate physical contact.
- **Cards (The "Paper" Component)**: Use the Warm Cream surface. For specific sections, add a subtle 12px dot-grid pattern in a 5% opacity brown.
- **Tape & Labels**: Small horizontal containers in Soft Coral (#ffab91) or Leafy Green (#38a443) with `label-sm` text. These should look like washi tape, often placed at the top edge of a card.
- **Input Fields**: Soft cream background with a 1px border in #3e2723 (at 10% opacity). On focus, the border transitions to Rose Pink.
- **Lists**: Use decorative bullets, such as small solid circles in Leafy Green or custom "checkbox" icons that look like hand-drawn squares.
- **Binder Clips/Paperclips**: Use these as purely decorative SVG anchors for "pinned" or "important" cards at the top of a feed.