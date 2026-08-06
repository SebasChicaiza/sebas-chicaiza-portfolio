# Redline Editorial Design System

## Token model

The CSS follows three layers:

1. Primitive values: neutral, red, spacing, type, radius, and motion scales.
2. Semantic aliases: background, foreground, surface, muted, border, accent,
   focus, and selection.
3. Component tokens: buttons, project rows, quote panels, navigation, and cards.

Light and dark themes override semantic tokens; components never switch to raw
palette values.

## Layout

- Mobile-first, tested from 375px.
- Page gutter: 20px mobile, 40px tablet, 64px desktop.
- Maximum shell: 1440px.
- Reading measure: 68ch.
- Section rhythm: 96–176px depending on hierarchy.
- Primary grid: 12 columns desktop, 1 column mobile.

## Interaction

- Interactive targets are at least 44px high.
- Keyboard focus uses a visible red 2px outline with a 3px offset.
- Motion is limited to color, opacity, and short transforms.
- Below-the-fold sections reveal once as they enter the viewport. Hero copy is
  never delayed, so motion does not become the largest-contentful paint.
- The hero trace and architecture arrows use low-amplitude, transform/opacity
  loops to communicate flow through a system.
- Same-document route changes use the browser View Transitions API when
  available, with a simple crossfade fallback.
- Reduced-motion requests remove non-essential transitions.
- Dark is the default; a persisted toggle exposes light mode.

## Content components

- `Eyebrow`: mono, uppercase, tracked, never smaller than 12px.
- `Decision`: large pull-quote bordered by the red datum.
- `Project row`: status, title, argument, and route; no image-dependent card.
- `Architecture diagram`: semantic HTML or accessible SVG with a textual
  explanation alongside it.
