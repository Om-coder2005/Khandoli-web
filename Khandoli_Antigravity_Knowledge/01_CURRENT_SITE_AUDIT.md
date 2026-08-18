# Khandoli — Current Website Audit

## Source

Supplied HTML snapshot:

`Khandoli Nitins Canteen – hunger of foodies with the good taste.html`

The HTML identifies the page as the Khandoli homepage and exposes the WordPress/theme/plugin structure. [SOURCE]

## Current platform

- WordPress 6.2 [SOURCE]
- QI theme [SOURCE]
- Elementor [SOURCE]
- Elementor Pro [SOURCE]
- QI Addons for Elementor [SOURCE]
- Contact Form 7 [SOURCE]
- Swiper [SOURCE]
- jQuery [SOURCE]

## Current navigation

The supplied HTML contains:

1. Home
2. Products
3. Our Story
4. Menu
5. Reviews
6. Gallery
7. Contact

Products and Our Story currently link to homepage anchors; Menu and Gallery have separate pages. [SOURCE]

## Current homepage content

The source contains:

- KHANDOLI
- Nitin's Canteen
- OUR SIZZLING PRODUCTS
- Featured recipe introduction
- Product showcase
- Brand/value statements
- OUR STORY
- Kolhapur Culture
- Our Beginning
- Our Growth
- The Never Ending Journey
- Questions/contact section
- Reviews
- Articles/blog
- Contact details
- Footer

[SOURCE]

## Current visual system found in HTML/CSS

- `#FCC500` / Khandoli yellow [SOURCE]
- `#000000` / black [SOURCE]
- `#FFFFFF` / white [SOURCE]
- `#757575` / body text gray [SOURCE]
- `#C7A77D` / button hover color in existing CSS [SOURCE]
- `#DD3333` / navigation hover color in existing CSS [SOURCE]

The redesign decision is to retain yellow/black/white as the core brand palette and not carry forward the red navigation hover or brown button hover as primary brand colors. [DECISION]

## Current typography found in source

The theme CSS specifies PT Sans as the body and heading family, with EB Garamond used in one search-related context. [SOURCE]

The redesign direction supplied by the team uses Montserrat as the primary interface/brand typeface. [DECISION]

## Important interpretation

The WordPress HTML is an implementation snapshot, not a specification for the new application.

Do NOT port:
- WordPress markup
- Elementor structure
- theme classes
- plugin dependencies
- jQuery behavior

Instead, preserve the content and brand intent while rebuilding the UX and architecture in Next.js.
