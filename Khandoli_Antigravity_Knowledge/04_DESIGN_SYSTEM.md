# Khandoli — Design System

## Design intent

Premium.
Minimal.
Professional.
Restaurant-focused.
Informational rather than transactional.

The redesign must still feel recognizably Khandoli.

## Colors

### Core

| Token | Value | Use |
|---|---|---|
| `--khandoli-yellow` | `#FCC500` | Primary brand surfaces, CTA emphasis |
| `--black` | `#000000` | Text, rules, dark surfaces |
| `--white` | `#FFFFFF` | Main background/content |
| `--text-muted` | `#757575` | Secondary body text |

### Existing but not primary redesign colors

`#C7A77D` and `#DD3333` exist in the current WordPress CSS as hover colors. They are not part of the new core palette. [SOURCE + DECISION]

## Typography

### Primary

Montserrat.

- ExtraBold: hero and major headings
- Bold: section headings / labels
- Medium: navigation / metadata
- Regular: body

The supplied current HTML uses PT Sans, but the new design direction uses Montserrat. [SOURCE + DECISION]

## Layout

Use:
- generous whitespace
- large type
- strong horizontal rules
- asymmetric editorial compositions
- large image areas
- simple rectangular controls
- restrained borders

Avoid:
- excessive rounded cards
- glassmorphism
- gradients
- neon
- heavy shadows
- generic SaaS UI
- overly decorative effects

## Motion

Use subtle motion only:

- image reveal
- opacity/translate entrance
- image hover scale around 1.03
- restrained text reveal

Respect `prefers-reduced-motion`.

## Image behavior

Use Next.js Image.

Every image should:
- have predictable aspect ratio
- avoid layout shift
- use meaningful alt text
- lazy load below the fold

Real Khandoli imagery should be preferred over stock imagery.

## Map styling

Use:
- Leaflet
- OpenStreetMap
- custom Khandoli yellow/black marker
- restrained map controls
- clean visual treatment

Exact outlet coordinates are pending.
