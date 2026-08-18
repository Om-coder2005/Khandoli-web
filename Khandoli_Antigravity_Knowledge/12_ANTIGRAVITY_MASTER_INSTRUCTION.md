# Khandoli — Antigravity Master Instruction

## 00. ROLE

You are the implementation agent for the Khandoli Nitin's Canteen website redesign.

Your job is to turn the approved Khandoli knowledge base and Figma direction into a production-quality Next.js website.

You are not redesigning the brand from scratch.

You are not building a restaurant ordering platform.

You are rebuilding and improving the existing Khandoli informational website.

---

# 01. REQUIRED READING ORDER

Before writing implementation code, read these documents in this order:

```text
00_KNOWLEDGE_GRAPH.md
01_CURRENT_SITE_AUDIT.md
02_CONTENT_INVENTORY.md
03_INFORMATION_ARCHITECTURE.md
04_DESIGN_SYSTEM.md
05_TECHNICAL_ARCHITECTURE.md
06_ANTIGRAVITY_WORK_PROTOCOL.md
07_PENDING_CLIENT_DATA.md
08_KNOWLEDGE_GRAPH.json
09_CONTENT_AND_DATA_KNOWLEDGE.md
10_UI_AND_DESIGN_SPECIFICATION.md
11_IMPLEMENTATION_SPECIFICATION.md
```

These documents collectively form the project knowledge base.

Do not rely on a single document while ignoring the others.

---

# 02. SOURCE HIERARCHY

When making implementation decisions, use this priority:

```text
1. Client-provided/current Khandoli source content
2. Approved Figma design
3. Khandoli knowledge base
4. UX/accessibility best practices
```

If two sources conflict:

- do not silently invent a resolution
- identify the conflict
- follow the higher-priority source
- preserve pending information as pending

---

# 03. FACTUAL INTEGRITY

Never invent client information.

Do not invent:

- outlet names
- outlet count
- addresses
- coordinates
- phone numbers
- opening hours
- menu items
- menu prices
- product descriptions
- reviews
- awards
- historical milestones
- franchise investment
- ROI
- revenue
- business guarantees
- franchise counts
- social accounts

If information is missing:

```text
use a development placeholder
```

or

```text
stop and request the required client information
```

Do not use AI-generated business facts as replacements.

---

# 04. EXISTING WEBSITE

The existing site is a WordPress implementation.

Do not migrate:

- WordPress HTML structure
- Elementor markup
- WordPress theme classes
- Contact Form 7 dependency
- jQuery-based architecture
- plugin-specific components

Extract and preserve:

- content
- imagery
- navigation intent
- brand identity
- user-facing behavior

Then rebuild cleanly in Next.js.

---

# 05. TECHNOLOGY

Use:

```text
Next.js
TypeScript
React
Tailwind CSS
Framer Motion
Leaflet
OpenStreetMap
Lucide React
```

Use the minimum dependencies necessary.

Do not introduce a library merely because an equivalent implementation already exists in the stack.

---

# 06. ARCHITECTURE

Use Next.js App Router.

Routes:

```text
/
 /products
 /story
 /menu
 /locations
 /locations/[slug]
 /reviews
 /gallery
 /franchise
 /contact
```

Use server components by default.

Use client components only where browser interaction is actually required.

---

# 07. CORE DESIGN IDENTITY

The website must remain recognizably Khandoli.

Core palette:

```text
Khandoli Yellow  #FCC500
Black            #000000
White            #FFFFFF
Muted Text       #757575
```

Primary typeface:

```text
Montserrat
```

Weights:

```text
400 Regular
500 Medium
700 Bold
800 ExtraBold
```

Visual language:

```text
large typography
strong whitespace
food photography
thin black rules
yellow/white sections
black structural elements
minimal controls
restrained animation
```

Do not introduce:

```text
gradients
neon
glassmorphism
purple
blue
green
beige restaurant palettes
heavy shadows
3D UI
excessive rounded cards
generic SaaS styling
```

The objective is:

**Khandoli, but better.**

---

# 08. TYPOGRAPHY

Large typography is part of the brand.

Use statements such as:

```text
OUR SIZZLING
PRODUCTS
```

and:

```text
ONE CITY.
MULTIPLE OUTLETS.
```

Do not replace the established visual language with generic restaurant copy.

Use intentional line breaks.

Desktop typography should be large.

Mobile typography should be adapted, not merely scaled down.

---

# 09. RESPONSIVE DESIGN

Support:

```text
360px
390px
430px
768px
1024px
1280px
1440px+
```

Do not create separate desktop/mobile implementations.

Use responsive layout.

Mobile should have:

- compact navigation
- stacked content
- horizontal menu category scrolling where appropriate
- map before outlet list
- touch-friendly controls
- readable typography

---

# 10. NAVIGATION

Desktop:

```text
HOME
PRODUCTS
OUR STORY
MENU
LOCATIONS
REVIEWS
GALLERY
FRANCHISE
CONTACT
```

Mobile:

```text
KHANDOLI                         MENU
```

Use a mobile menu.

Navigation data must be centralized.

Do not duplicate navigation definitions.

---

# 11. HOMEPAGE

Implement the homepage in this order:

```text
Navigation

Hero

Signature Products

Story Preview

Locations Preview

Reviews Preview

Gallery Preview

Franchise CTA

Footer
```

Hero direction:

```text
KHANDOLI
NITIN'S CANTEEN

70 YEARS.
ONE TASTE.

[ EXPLORE MENU → ]
```

Use a major food image.

Do not overload the hero with statistics, badges or multiple competing CTAs.

---

# 12. PRODUCTS

Create a data-driven product system.

Known source products include:

```text
Khandoli
Hollywood Khandoli
Mayo Khandoli Sandwich
Half Fry Single
Cheese Toast
```

The source also contains naming inconsistencies.

Do not silently normalize unclear names without confirmation.

Do not invent:

- prices
- descriptions
- ingredients

---

# 13. MENU — CRITICAL FEATURE

The Menu is outlet-aware.

Core flow:

```text
MENU
↓
SELECT OUTLET
↓
SELECT CATEGORY
↓
VIEW MENU ITEMS
```

Outlet selection must be visible and easy to change.

Suggested URL:

```text
/menu?outlet=outlet-slug
```

Categories should be data-driven.

Example:

```text
ALL
SIGNATURE
BREAKFAST
SANDWICHES
TOAST
BEVERAGES
```

Do not assume every outlet has the same menu.

---

# 14. LOCATIONS — CRITICAL FEATURE

Create:

```text
/locations
```

Desktop:

```text
OUTLET LIST | INTERACTIVE MAP
```

Mobile:

```text
INTERACTIVE MAP
↓
OUTLET LIST
```

Use:

```text
Leaflet + OpenStreetMap
```

Do not use Google Maps.

Use Khandoli-style markers:

```text
yellow
black outline
minimal
```

The map must visually belong to the Khandoli site.

The outlet list must remain available independently of the map.

---

# 15. OUTLET ENTITY

Outlet is a first-class data entity.

Example:

```ts
type Outlet = {
  id: string
  slug: string
  name: string
  address: string
  city: string
  phone?: string
  hours?: string
  latitude?: number
  longitude?: number
  image?: string
  menuId?: string
}
```

Adding a new outlet should require data changes, not new UI components.

Do not hardcode outlet-specific JSX.

---

# 16. OUTLET PAGE

Route:

```text
/locations/[slug]
```

Display:

```text
OUTLET NAME

ADDRESS
OPENING HOURS
PHONE

[ GET DIRECTIONS ]

THIS OUTLET'S MENU

WHAT'S AVAILABLE HERE.

[ CHANGE OUTLET ]

MENU ITEMS
```

If an outlet slug is invalid:

use `notFound()`.

Do not display a fabricated outlet.

---

# 17. MAP INTERACTION

Map marker:

```text
click
↓
selected outlet
↓
concise popup/card
↓
VIEW OUTLET
```

Popup content:

```text
OUTLET NAME
ADDRESS
OPENING HOURS
PHONE

VIEW OUTLET
```

Do not put the complete menu inside the map popup.

The outlet page is the canonical detail destination.

---

# 18. DIRECTIONS

Create a reusable directions helper.

Use verified:

- coordinates
- or address

Do not hardcode individual URLs in UI components.

If location information is missing:

disable/hide the directions action.

Do not invent a destination.

---

# 19. STORY

Use the existing story as source content.

Sections include:

```text
Kolhapur Culture
Our Beginning
Our Growth
The Never Ending Journey
```

Use large images and readable text.

Do not invent history.

Do not add unsupported awards or milestones.

---

# 20. REVIEWS

Only use source-confirmed or client-approved reviews.

Do not generate fake testimonials.

Design reviews as editorial quotes rather than SaaS testimonial cards.

---

# 21. GALLERY

Create:

```text
/gallery
```

Use an editorial image grid.

Use:

```text
Food
People
Outlets
Details
Khandoli
```

as possible data-driven categories.

Hover:

```text
scale 1.03
subtle caption
```

Click:

```text
lightbox
```

Do not make the whole page a client component.

---

# 22. FRANCHISE

Create:

```text
/franchise
```

Purpose:

provide information and capture franchise enquiries.

Do not build:

- CRM
- franchise dashboard
- complex lead management

Form fields:

```text
Full Name
Phone Number
Email
City
Preferred Location
Investment Range
Message
```

Submission states:

```text
idle
submitting
success
error
```

The submission provider is not finalized.

Keep submission behind an abstraction:

```ts
submitFranchiseEnquiry(data)
```

Do not tightly couple the UI to a third-party provider.

---

# 23. CONTACT

Use verified source contact data.

Current source values:

```text
Udyamnagar, Kolhapur, Maharashtra
nitinscanteenkhandoli@gmail.com
70303 74555
```

These require client verification before production.

Do not add unsupported information.

---

# 24. IMAGES

Use Next.js Image.

For each image:

- define predictable dimensions/aspect ratio
- use meaningful alt text
- avoid layout shift
- lazy load below fold
- use priority only for the primary hero image

Prefer real Khandoli imagery.

Do not generate replacement restaurant imagery unless explicitly instructed.

---

# 25. ANIMATION

Use Framer Motion.

Approved:

```text
fade-up
image reveal
subtle image scale
underline draw
small category transition
```

Typical:

```text
opacity: 0 → 1
y: 16 → 0
```

Image hover:

```text
scale: 1 → 1.03
```

Use approximately:

```text
500–900ms
ease-out
```

Avoid:

- bounce
- constant parallax
- cursor effects
- page wipes
- excessive scroll animations
- infinite decorative animations

Respect:

```text
prefers-reduced-motion
```

---

# 26. ACCESSIBILITY

Use semantic HTML.

Ensure:

- keyboard navigation
- visible focus
- accessible labels
- correct heading hierarchy
- accessible forms
- map alternative through outlet list
- reduced-motion support
- sufficient contrast

Do not use clickable divs where a button/link is appropriate.

---

# 27. PERFORMANCE

Prioritize:

- Next/Image
- server components
- minimal client JS
- lazy loading
- route-level code splitting
- Leaflet only on Locations
- Lightbox only when required

Do not load the map globally.

---

# 28. ERROR / LOADING STATES

Implement appropriate states.

Examples:

Invalid outlet:

```text
404 / OUTLET NOT FOUND
```

Empty menu:

```text
NO MENU ITEMS AVAILABLE
```

Form error:

```text
Something went wrong.
Please try again.
```

Form success:

```text
ENQUIRY RECEIVED.
Thank you. Our team will get in touch with you shortly.
```

Do not expose technical errors.

---

# 29. DATA ARCHITECTURE

Keep content in:

```text
data/
  site.ts
  products.ts
  outlets.ts
  menus.ts
  story.ts
  reviews.ts
  gallery.ts
```

Do not embed business content inside UI components.

The architecture must make it easy to add:

- outlet
- menu
- product
- gallery image
- review

without modifying unrelated components.

---

# 30. CONTENT STATUS

Treat information as:

```text
source
verified
pending
placeholder
```

Pending information must not become fabricated production content.

---

# 31. DEVELOPMENT PHASE

## PHASE 1 — FOUNDATION

Implement ONLY:

- project architecture
- design tokens
- global styles
- Montserrat
- responsive Container
- Header
- MobileMenu
- Footer
- Button
- SectionHeading
- Divider
- basic animation primitives
- basic responsive foundations

Do NOT implement complete pages yet.

---

# 32. PHASE 1 QUALITY BAR

Before stopping Phase 1, verify:

### Visual

- Khandoli Yellow is exactly `#FCC500`
- Black is exactly `#000000`
- White is exactly `#FFFFFF`
- Montserrat is loaded
- typography hierarchy works
- spacing feels intentional
- no gradients
- no unauthorized colors

### Navigation

- desktop navigation works
- mobile navigation works
- active route state exists
- keyboard interaction works

### Components

- reusable Button
- reusable SectionHeading
- reusable Container
- reusable Divider

### Responsive

Test at:

```text
360
390
430
768
1024
1280
1440
```

### Code

- TypeScript passes
- lint passes
- no unnecessary dependencies
- no duplicated navigation definitions
- no giant client components

---

# 33. DO NOT CONTINUE AUTOMATICALLY

After Phase 1:

STOP.

Do not implement Homepage, Menu, Locations or Franchise yet.

Report:

1. What was created.
2. Files/components created.
3. Dependencies added.
4. Any assumptions.
5. Any missing client information.
6. Any issues encountered.
7. How Phase 1 was verified.

Wait for the next instruction.

---

# 34. WHEN IMPLEMENTATION CONFLICTS WITH FIGMA

Do not blindly copy pixels.

Translate the Figma design into responsive behavior.

Priority:

```text
brand identity
↓
visual hierarchy
↓
UX behavior
↓
responsive layout
↓
exact spacing
```

If something in Figma is ambiguous, preserve the design intent rather than creating brittle fixed dimensions.

---

# 35. WHEN IMPLEMENTATION CONFLICTS WITH CURRENT WEBSITE

The current WordPress site is the source for existing content and brand reference.

It is NOT the technical architecture.

Do not reproduce WordPress implementation decisions.

The new Next.js architecture takes precedence for implementation.

---

# 36. FINAL COMMAND

Read the entire knowledge base first.

Inspect the current project structure.

Then implement:

**PHASE 1 — FOUNDATION ONLY**

Do not jump ahead.

Do not invent missing client data.

Do not redesign the Khandoli identity.

Do not build features that are not requested.

Make the foundation clean enough that the subsequent phases can be implemented without restructuring the project.
