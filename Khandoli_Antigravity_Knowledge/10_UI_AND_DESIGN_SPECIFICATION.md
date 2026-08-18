# Khandoli — UI & Design Specification

## 01. Purpose

This document translates the approved Khandoli visual direction into implementation rules.

It is the UI source of truth for Antigravity.

The goal is not to create a new restaurant brand.

The goal is:

CURRENT KHANDOLI IDENTITY
+
better hierarchy
+
better spacing
+
better interaction
+
better responsive behavior
+
better outlet/menu experience

---

# 02. Brand Foundation

## Core colors

```text
Khandoli Yellow   #FCC500
Black             #000000
White             #FFFFFF
Muted Text        #757575
```

### Usage

**Khandoli Yellow**
- hero surfaces
- section bands
- primary visual accents
- selected states
- important CTA surfaces
- outlet/map markers

**Black**
- headings
- body text where strong contrast is needed
- navigation
- rules/dividers
- dark CTA buttons
- icons

**White**
- content surfaces
- image placeholders
- clean sections
- forms
- menu content

**Muted Text**
- secondary descriptions
- metadata
- supporting information

Do not introduce additional brand colors without approval.

Do not use gradients.

Do not use a generic beige/cream restaurant palette.

---

# 03. Typography

## Primary typeface

Montserrat.

## Hierarchy

### Display / Hero

Montserrat ExtraBold

Use for:
- KHANDOLI
- 70 YEARS. ONE TASTE.
- OUR SIZZLING PRODUCTS
- ONE CITY. MULTIPLE OUTLETS.

### Section heading

Montserrat ExtraBold / Bold

### Navigation

Montserrat Medium

Use increased letter spacing.

### Labels

Montserrat Bold

Uppercase.

### Body

Montserrat Regular

Keep line lengths comfortable.

---

# 04. Typography Behavior

Large headings are part of the Khandoli visual identity.

Do not replace them with generic sentences.

Preferred:

```text
OUR SIZZLING
PRODUCTS
```

Not:

```text
Our Signature Dishes
```

Preferred:

```text
ONE CITY.
MULTIPLE OUTLETS.
```

Not:

```text
Find a restaurant near you
```

Use the brand's direct, bold typographic voice.

## Responsive type

Desktop:
- hero headings may be very large
- section headings should remain visually dominant

Tablet:
- reduce scale while preserving hierarchy

Mobile:
- break large headings intentionally
- avoid horizontal overflow
- use 2–3 lines when necessary

Do not simply shrink desktop typography proportionally.

---

# 05. Layout System

## General principle

The design should feel spacious.

Use whitespace as a primary design element.

Avoid filling every available area.

## Container

Recommended desktop content width:

```text
1200–1320px
```

Maximum width should adapt to viewport.

Desktop horizontal padding:

```text
40–60px
```

Tablet:

```text
28–40px
```

Mobile:

```text
20–24px
```

## Grid

Use a flexible 12-column desktop grid where useful.

Do not force every section into a rigid card grid.

Asymmetric compositions are encouraged.

---

# 06. Spacing

Use a consistent spacing scale.

Suggested base:

```text
4
8
12
16
24
32
48
64
80
96
120
160
```

Large sections should generally have:

```text
80–160px
```

vertical breathing room on desktop.

Mobile:

```text
48–80px
```

depending on content.

Do not make every section identical in height.

---

# 07. Surface Language

Khandoli should feel structured rather than decorated.

Use:

- flat surfaces
- thin rules
- strong alignment
- large images
- typography
- whitespace

Avoid:

- glass cards
- excessive shadows
- floating SaaS cards
- excessive rounded corners
- gradients
- neon
- 3D UI
- decorative blobs

## Border radius

Default:

```text
0–8px
```

Buttons may use small radius if needed.

Do not make everything pill-shaped.

---

# 08. Navigation

## Desktop

Structure:

```text
KHANDOLI                         HOME PRODUCTS STORY MENU
                                LOCATIONS REVIEWS GALLERY
                                FRANCHISE CONTACT
```

Use a clean horizontal navigation.

Navigation should have a thin black rule.

## Behavior

- active route is visually obvious
- hover uses subtle typography/underline treatment
- no large dropdown mega-menu for MVP
- navigation remains lightweight

## Mobile

Header:

```text
KHANDOLI                         ☰
```

Menu opens into a full-width or full-screen navigation panel.

Items should have comfortable touch targets.

Use yellow/white/black according to the surrounding visual system.

---

# 09. Buttons

## Primary yellow

Yellow background:

```text
#FCC500
```

Black text.

## Primary black

Black background.

White text.

## Button typography

Montserrat Bold.

Uppercase.

Slight letter spacing.

Examples:

```text
EXPLORE MENU →
FIND AN OUTLET →
GET DIRECTIONS →
FRANCHISE ENQUIRY →
```

Buttons should not contain unnecessary icons.

Use arrows only where they communicate navigation.

---

# 10. Image System

Photography is a major visual element.

## Image principles

Images should feel:

- large
- intentional
- clean
- food-focused
- editorial without becoming overly stylized

Do not place every image inside a small card.

## Image spaces

Large image areas can occupy:

- half the screen
- a major grid column
- full-width sections
- asymmetric blocks

## Image hover

Default:

```text
scale(1)
```

Hover:

```text
scale(1.03)
```

Use overflow hidden on the image container.

Keep transition subtle.

## Image reveal

Initial:

```text
opacity: 0
transform: translateY(12–20px)
```

Final:

```text
opacity: 1
transform: translateY(0)
```

Duration:

```text
~700–900ms
```

Use ease-out.

Respect reduced-motion settings.

---

# 11. Homepage Pattern

Homepage should follow this rhythm:

```text
NAVIGATION

HERO
↓
SIGNATURE PRODUCTS
↓
STORY
↓
LOCATIONS
↓
REVIEWS
↓
GALLERY
↓
FRANCHISE
↓
FOOTER
```

Do not make every section visually identical.

Alternate between:

```text
YELLOW
WHITE
YELLOW
WHITE
```

Use black as the structural anchor.

---

# 12. Hero

The hero is the strongest visual moment.

Use:

- large Khandoli typography
- Nitin's Canteen descriptor
- 70-year statement
- large food photography
- one primary CTA

Example:

```text
KHANDOLI

NITIN'S CANTEEN

70 YEARS.
ONE TASTE.

[ EXPLORE MENU → ]
```

The hero should have generous whitespace.

Do not overload it with:
- multiple CTAs
- statistics
- badges
- floating cards
- unnecessary animation

---

# 13. Product Showcase

Use large product imagery.

Preferred structure:

```text
OUR SIZZLING PRODUCTS

THE DISHES PEOPLE
COME BACK FOR.

[ IMAGE ]  PRODUCT NAME
[ IMAGE ]  PRODUCT NAME
[ IMAGE ]  PRODUCT NAME
```

Avoid dense e-commerce cards.

A product card may contain:

```text
IMAGE
CATEGORY
NAME
DESCRIPTION
PRICE (only if verified)
```

If price is unavailable:

Do not display a fake price.

---

# 14. Menu UX

This is one of the most important redesigned experiences.

## Entry

```text
THE KHANDOLI MENU

EAT YOUR WAY.

MENU FOR
[ SELECT OUTLET ]
```

## Outlet selector

The selected outlet must be obvious.

The user can change outlet without leaving the Menu page.

## Categories

Use a horizontally scrollable category bar on mobile.

Example:

```text
ALL
SIGNATURE
BREAKFAST
SANDWICHES
TOAST
BEVERAGES
```

Category names are configurable data.

## Menu item

Preferred:

```text
ITEM NAME                         ₹ —

Short description / ingredients
```

Use thin dividers.

Avoid excessive cards.

## Important

The menu is outlet-aware.

Do not create one global menu that implies every item exists at every outlet.

---

# 15. Locations UX

## Desktop

```text
OUTLET LIST       INTERACTIVE MAP
```

Left side:
- outlet names
- address
- quick metadata

Right:
- large map

## Mobile

```text
INTERACTIVE MAP
↓
OUTLET LIST
```

## Map

Technology:

Leaflet + OpenStreetMap.

Visual direction:
- low visual noise
- muted base map
- Khandoli yellow markers
- black marker outlines
- minimal controls

Do not make the map look like a separate product.

It must visually belong to Khandoli.

---

# 16. Map Marker Interaction

Marker states:

### Default

Yellow circle/marker.

### Hover

Slight scale increase.

### Selected

Yellow marker + stronger black outline.

On selection:

```text
OUTLET NAME
ADDRESS
OPENING HOURS
PHONE

[ VIEW OUTLET ]
```

The popup/card should remain concise.

---

# 17. Outlet Page

Route:

```text
/locations/[slug]
```

Structure:

```text
OUTLET NAME

ADDRESS
OPENING HOURS
PHONE

[ GET DIRECTIONS ]

-----------------

THIS OUTLET'S MENU

WHAT'S AVAILABLE HERE.

[ CHANGE OUTLET ]

MENU ITEMS
```

The outlet page is the canonical location-specific menu destination.

---

# 18. Outlet Switcher

The same outlet selector should appear on:

- Menu page
- Outlet page

Changing the outlet should update the menu.

Avoid forcing the user to:

```text
Menu
→ Locations
→ Map
→ Outlet
→ Menu
```

The user should be able to switch directly.

---

# 19. Story Page

Use the current story as source material.

Visual pattern:

```text
OUR STORY

FROM KOLHAPUR.
WITH A STORY.

IMAGE + TEXT

01 / KOLHAPUR CULTURE

02 / OUR BEGINNING

03 / OUR GROWTH

04 / THE NEVER ENDING JOURNEY
```

Large image spaces.

Short readable paragraphs.

Do not create a wall of text.

Do not invent historical information.

---

# 20. Reviews

Reviews should feel editorial rather than like generic SaaS testimonials.

Preferred:

```text
“Review text...”

NAME
SOURCE / ROLE
```

Use generous whitespace.

Do not fabricate reviews.

---

# 21. Gallery

Use an editorial grid.

Suggested composition:

```text
┌────────────────────┬───────────────┐
│                    │               │
│      LARGE         │     IMAGE     │
│      IMAGE         │               │
│                    ├───────────────┤
│                    │     IMAGE     │
└────────────────────┴───────────────┘
```

Use varied image sizes.

Do not use a uniform 3-column card grid.

Interaction:

Hover:
- image scale 1.03
- optional caption reveal

Click:
- lightbox

---

# 22. Franchise Page

Visual direction:

```text
FRANCHISE WITH KHANDOLI

Bring Khandoli to your city.

WHY KHANDOLI

[ INFORMATION ]

[ INFORMATION ]

[ INFORMATION ]

FRANCHISE ENQUIRY

FORM
```

Do not make unsupported business claims.

Do not show investment values until verified.

Form should feel like part of the website, not an embedded third-party form.

---

# 23. Franchise Form

Fields:

```text
FULL NAME
PHONE NUMBER
EMAIL
CITY
PREFERRED LOCATION
INVESTMENT RANGE
MESSAGE
```

Each field should have:

- visible label
- clear input
- focus state
- error state

Submit:

```text
SUBMIT FRANCHISE ENQUIRY →
```

Loading:

```text
SUBMITTING...
```

Success:

```text
ENQUIRY RECEIVED.

Thank you. Our team will get in touch with you shortly.
```

Error:

```text
Something went wrong.
Please try again.
```

Do not expose technical errors to users.

---

# 24. Contact

Use:

```text
COME SAY HELLO.

ADDRESS
PHONE
EMAIL
OPENING HOURS

[ GET DIRECTIONS → ]
```

Use actual verified values.

---

# 25. Footer

Footer should be visually strong but simple.

Possible structure:

```text
KHANDOLI

NAVIGATION
MENU
LOCATIONS
OUR STORY
FRANCHISE
CONTACT

SIGNATURE PRODUCTS
KHANDOLI
HOLLYWOOD KHANDOLI
MAYO KHANDOLI SANDWICH
CHEESE TOAST
HALF FRY SINGLE

CONTACT

SOCIALS

© KHANDOLI
```

Only include verified social links.

---

# 26. Animation System

Use Framer Motion only where useful.

## Approved animations

### Fade-up

```text
opacity: 0 → 1
y: 16 → 0
```

### Image reveal

```text
opacity: 0 → 1
scale: 1.02 → 1
```

### Hover image

```text
scale: 1 → 1.03
```

### Underline draw

A thin underline can animate from left to right.

### Menu transition

Category changes can use subtle opacity/position transitions.

## Avoid

- bouncing UI
- constant parallax
- cursor effects
- large page wipes
- rotating food images
- infinite loops
- excessive scroll-triggered animations

---

# 27. Motion Accessibility

If:

```css
prefers-reduced-motion: reduce
```

then:

- remove transforms
- remove scale animation
- reduce transitions
- keep content immediately visible

No functionality should depend on animation.

---

# 28. Responsive Rules

## Mobile

Target:

```text
360–430px
```

Use:
- 20–24px horizontal padding
- stacked sections
- large but controlled typography
- horizontal scrolling categories
- map before outlet list
- full-width buttons when appropriate

## Tablet

Target:

```text
768–1024px
```

Use:
- 28–40px horizontal padding
- two-column compositions where useful
- reduced hero scale

## Desktop

Target:

```text
1280–1440px+
```

Use:
- 40–60px horizontal padding
- large whitespace
- asymmetric layouts
- large image compositions

---

# 29. Accessibility

Every interactive element must have:

- keyboard focus
- visible focus state
- semantic element
- accessible label where required

Images:
- meaningful alt text
- decorative images use empty alt

Forms:
- labels
- errors associated with fields
- keyboard navigation

Map:
- keyboard-accessible outlet list must provide an alternative to marker interaction

Never make the map the only way to discover an outlet.

---

# 30. Performance

Use:

- Next.js Image
- lazy loading
- responsive image sizes
- server components by default
- client components only when interaction requires them

Avoid:
- giant unoptimized images
- unnecessary animation libraries
- unnecessary client-side state
- loading the map globally

Leaflet should load only where needed.

---

# 31. UI States

Every interactive feature must consider:

### Loading

Subtle skeleton or reserved space.

### Empty

Example:

```text
NO MENU ITEMS AVAILABLE
```

### Error

Human-readable message + retry where appropriate.

### Success

Clear confirmation.

### Disabled

Visually distinct but accessible.

---

# 32. What NOT to Build

This MVP does not need:

- login
- signup
- customer accounts
- cart
- ordering
- payments
- CRM
- loyalty
- reservation system
- admin dashboard
- complex CMS
- customer dashboard
- advanced analytics
- live delivery tracking

Keep the product proportional to the requirement.

---

# 33. Visual QA Checklist

Before accepting a page:

## Brand

- [ ] Yellow is #FCC500
- [ ] Black is #000000
- [ ] White is #FFFFFF
- [ ] No unauthorized colors
- [ ] Montserrat is used consistently

## Layout

- [ ] Strong whitespace
- [ ] No unnecessary cards
- [ ] Typography hierarchy matches design
- [ ] Images have intentional composition
- [ ] Sections do not feel repetitive

## Interaction

- [ ] Hover states are subtle
- [ ] Animations are restrained
- [ ] Reduced motion works
- [ ] Buttons have focus states

## Responsive

- [ ] 360px works
- [ ] 390px works
- [ ] 768px works
- [ ] 1024px works
- [ ] 1280px works
- [ ] 1440px works

## Content

- [ ] No invented prices
- [ ] No invented outlet data
- [ ] No invented franchise claims
- [ ] No fake reviews
- [ ] No default WordPress content

---

# 34. Final Design Principle

The new Khandoli website should feel like:

**Khandoli, but better.**

Not:

**a generic premium restaurant website.**

The identity must remain recognizable through:

```text
YELLOW
BLACK
WHITE

+
BOLD MONTSERRAT

+
LARGE TYPE

+
FOOD PHOTOGRAPHY

+
WHITESPACE

+
THIN RULES

+
SUBTLE MOTION
```

The new UX innovation is:

```text
OUTLET
↓
LOCATION
↓
MENU
```

while the brand experience remains unmistakably Khandoli.
