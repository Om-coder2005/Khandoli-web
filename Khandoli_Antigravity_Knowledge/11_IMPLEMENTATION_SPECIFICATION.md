# Khandoli — Implementation Specification

## 01. Purpose

This document translates the approved Khandoli information architecture, content model and UI specification into an implementation plan for Next.js.

It is an engineering specification, not a visual moodboard.

Antigravity must use it together with:

- `00_KNOWLEDGE_GRAPH.md`
- `01_CURRENT_SITE_AUDIT.md`
- `02_CONTENT_INVENTORY.md`
- `03_INFORMATION_ARCHITECTURE.md`
- `04_DESIGN_SYSTEM.md`
- `05_TECHNICAL_ARCHITECTURE.md`
- `06_ANTIGRAVITY_WORK_PROTOCOL.md`
- `07_PENDING_CLIENT_DATA.md`
- `08_KNOWLEDGE_GRAPH.json`
- `09_CONTENT_AND_DATA_KNOWLEDGE.md`
- `10_UI_AND_DESIGN_SPECIFICATION.md`

---

# 02. Application Architecture

## Framework

Use:

- Next.js
- TypeScript
- React
- App Router

Prefer server components.

Use client components only when browser interaction is required.

Examples of client-side components:

- Mobile menu
- Outlet selector
- Leaflet map
- Map markers
- Gallery lightbox
- Animated interactive sections where required
- Form interactions

Do not make the whole application client-rendered.

---

# 03. Route Architecture

Create:

```text
/
├── /products
├── /story
├── /menu
├── /locations
│   └── /locations/[slug]
├── /reviews
├── /gallery
├── /franchise
└── /contact
```

## Route responsibilities

### `/`

Brand introduction and discovery.

Contains:
- hero
- products preview
- story preview
- locations preview
- reviews preview
- gallery preview
- franchise CTA

### `/products`

Product showcase.

### `/story`

Brand story.

### `/menu`

Outlet-aware menu browsing.

### `/locations`

Outlet discovery and map.

### `/locations/[slug]`

Individual outlet information and outlet-specific menu.

### `/reviews`

Customer reviews.

### `/gallery`

Image gallery and lightbox.

### `/franchise`

Franchise information and enquiry form.

### `/contact`

Contact information and directions.

---

# 04. Suggested Project Structure

```text
app/
├── layout.tsx
├── page.tsx
├── globals.css
│
├── products/
│   └── page.tsx
│
├── story/
│   └── page.tsx
│
├── menu/
│   └── page.tsx
│
├── locations/
│   ├── page.tsx
│   └── [slug]/
│       └── page.tsx
│
├── reviews/
│   └── page.tsx
│
├── gallery/
│   └── page.tsx
│
├── franchise/
│   └── page.tsx
│
└── contact/
    └── page.tsx

components/
├── layout/
│   ├── Header.tsx
│   ├── MobileMenu.tsx
│   └── Footer.tsx
│
├── ui/
│   ├── Button.tsx
│   ├── SectionHeading.tsx
│   ├── Divider.tsx
│   ├── Input.tsx
│   ├── Textarea.tsx
│   ├── Select.tsx
│   └── Accordion.tsx
│
├── animation/
│   ├── FadeUp.tsx
│   └── ImageReveal.tsx
│
├── products/
│   ├── ProductShowcase.tsx
│   └── ProductCard.tsx
│
├── menu/
│   ├── MenuSelector.tsx
│   ├── MenuCategories.tsx
│   ├── MenuList.tsx
│   └── MenuItem.tsx
│
├── locations/
│   ├── LocationMap.tsx
│   ├── OutletList.tsx
│   ├── OutletCard.tsx
│   ├── OutletPopup.tsx
│   └── OutletSwitcher.tsx
│
├── gallery/
│   ├── GalleryGrid.tsx
│   ├── GalleryItem.tsx
│   └── Lightbox.tsx
│
├── franchise/
│   └── FranchiseForm.tsx
│
└── sections/
    ├── Hero.tsx
    ├── StoryPreview.tsx
    ├── LocationPreview.tsx
    ├── ReviewPreview.tsx
    ├── GalleryPreview.tsx
    └── FranchiseCTA.tsx

data/
├── site.ts
├── products.ts
├── outlets.ts
├── menus.ts
├── story.ts
├── reviews.ts
└── gallery.ts

lib/
├── utils.ts
├── validation.ts
└── maps.ts

public/
├── images/
│   ├── products/
│   ├── story/
│   ├── outlets/
│   └── gallery/
└── brand/
```

This is a starting structure, not a requirement to create empty files for every item immediately.

---

# 05. Design Tokens

Create centralized design tokens.

Example:

```ts
export const colors = {
  yellow: "#FCC500",
  black: "#000000",
  white: "#FFFFFF",
  muted: "#757575",
}
```

CSS variables are preferred for global styling:

```css
:root {
  --khandoli-yellow: #FCC500;
  --black: #000000;
  --white: #FFFFFF;
  --text-muted: #757575;
}
```

Do not scatter hex values throughout components.

---

# 06. Global Typography

Load Montserrat once globally.

Required weights:

- 400
- 500
- 700
- 800

Map:

```text
400 → body
500 → navigation / metadata
700 → labels / section titles
800 → hero / display
```

Do not load unnecessary font weights.

---

# 07. Layout Primitives

Create a reusable:

```tsx
<Container />
```

with responsive maximum width.

Recommended behavior:

Desktop:
- max width around 1320px
- 40–60px horizontal padding

Tablet:
- 28–40px padding

Mobile:
- 20–24px padding

Create reusable section spacing rather than manually setting random margins.

---

# 08. Header Architecture

`Header.tsx`

Responsibilities:

- brand/logo
- desktop navigation
- mobile menu trigger
- active route
- responsive behavior

Desktop navigation:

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

Mobile navigation is handled by:

`MobileMenu.tsx`

Do not duplicate navigation data in multiple files.

Create a navigation array:

```ts
export const navigation = [...]
```

and render desktop/mobile from it.

---

# 09. Button Architecture

Create one reusable Button component.

Supported variants:

```ts
type ButtonVariant =
  | "yellow"
  | "black"
  | "outline"
```

Supported behavior:

- link
- button
- disabled
- loading

Do not create separate custom button CSS for every page.

---

# 10. Image Architecture

Use:

```tsx
next/image
```

for all local/remote optimized images.

Every image must have:

- width/height or fill constraints
- object-fit behavior
- alt text
- predictable container ratio

Use priority loading only for the primary hero image.

Everything below the fold should generally be lazy loaded.

---

# 11. Product Data

Create:

`data/products.ts`

Example:

```ts
export type Product = {
  id: string
  slug: string
  name: string
  category: string
  description?: string
  image?: string
  featured?: boolean
}
```

Initially populate only source-confirmed products.

Do not invent prices.

Do not invent descriptions.

---

# 12. Menu Data Architecture

Create:

`data/menus.ts`

Use:

```ts
export type MenuItem = {
  id: string
  name: string
  description?: string
  price?: number
  image?: string
}

export type MenuCategory = {
  id: string
  name: string
  items: MenuItem[]
}

export type OutletMenu = {
  outletId: string
  categories: MenuCategory[]
}
```

Menu categories should be data-driven.

Do not hardcode categories into JSX.

---

# 13. Outlet Data Architecture

Create:

`data/outlets.ts`

Use:

```ts
export type Outlet = {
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

Do not invent missing coordinates.

Optional values should remain undefined until supplied.

---

# 14. Menu State Architecture

The Menu page needs one central selected-outlet state.

Example concept:

```text
Menu Page
│
├── selectedOutlet
│
├── OutletSelector
│
├── CategorySelector
│
└── MenuList
```

The outlet selector controls which menu dataset is displayed.

The category selector filters the currently selected outlet's menu.

Avoid unnecessary global state.

For MVP, local React state is sufficient unless routing/deep-linking requires otherwise.

---

# 15. Menu URL Behavior

Preferred MVP:

```text
/menu?outlet=outlet-slug
```

This allows:

- shareable menu links
- browser back/forward behavior
- direct selection

When no outlet is selected:

show the selector prominently.

If an invalid outlet slug is provided:

fall back gracefully and show the available outlet selector.

Do not crash.

---

# 16. Locations Architecture

Locations page consists of:

```text
LocationsPage
│
├── OutletList
│
└── LocationMap
      └── OutletMarker[]
```

The map and list must share the same outlet dataset.

Do not maintain duplicate outlet definitions for map and list.

---

# 17. Leaflet Architecture

Leaflet requires browser APIs.

Therefore:

`LocationMap.tsx`

must be a client component.

Load Leaflet only on the Locations route.

Do not initialize Leaflet globally.

The map should receive:

```ts
outlets: Outlet[]
```

as props.

Marker interaction:

```text
marker click
↓
selectedOutlet
↓
popup/card
↓
VIEW OUTLET
```

---

# 18. Map Accessibility

The map cannot be the only outlet discovery method.

The outlet list must always exist as a normal HTML interaction.

Keyboard users should be able to:

- navigate outlet list
- select an outlet
- open outlet page

The map enhances discovery; it does not replace accessible content.

---

# 19. OpenStreetMap

Use OpenStreetMap tile data through the Leaflet implementation.

Do not add Google Maps.

Do not expose an API key if one is not required by the chosen tile setup.

Respect the tile provider's usage/attribution requirements.

Keep map attribution visible.

---

# 20. Outlet Page Architecture

Route:

`app/locations/[slug]/page.tsx`

Use the slug to retrieve the outlet.

Concept:

```ts
const outlet = getOutletBySlug(slug)
```

If not found:

return Next.js `notFound()`.

Page contains:

```text
Outlet Header
Address
Hours
Phone
Directions
Outlet Switcher
Outlet Menu
```

---

# 21. Directions

Directions should use the outlet's verified coordinates/address.

The implementation should generate a directions link rather than creating a custom routing system.

Do not hardcode a directions URL for every outlet inside components.

Create a helper:

```ts
getDirectionsUrl(outlet)
```

If coordinates are missing, use verified address information where appropriate.

If neither is available, hide/disable the directions action rather than inventing a destination.

---

# 22. Story Architecture

Story content lives in:

`data/story.ts`

Suggested structure:

```ts
type StorySection = {
  id: string
  title: string
  body: string
  image?: string
}
```

Source sections:

- Kolhapur Culture
- Our Beginning
- Our Growth
- The Never Ending Journey

Do not invent new historical facts.

---

# 23. Reviews Architecture

`data/reviews.ts`

Example:

```ts
type Review = {
  id: string
  author: string
  role?: string
  text: string
}
```

Only source-confirmed or client-approved reviews should be displayed.

---

# 24. Gallery Architecture

`data/gallery.ts`

Example:

```ts
type GalleryItem = {
  id: string
  src: string
  alt: string
  category?: string
}
```

Gallery UI:

```text
GalleryGrid
  ↓
GalleryItem
  ↓
Lightbox
```

Lightbox is a client component.

Do not make the entire Gallery page client-rendered.

---

# 25. Franchise Form Architecture

`FranchiseForm.tsx`

Client component.

State:

```text
idle
↓
submitting
↓
success / error
```

Validation should be centralized in:

`lib/validation.ts`

Do not scatter validation logic across individual input components.

---

# 26. Franchise Submission

The exact backend/email destination is not yet finalized.

Therefore the UI must initially be decoupled from the final submission provider.

Create an abstraction such as:

```ts
submitFranchiseEnquiry(data)
```

The UI should not directly depend on a third-party service.

When the client confirms the final delivery mechanism, only the submission implementation should need to change.

Do not build a CRM.

---

# 27. Contact Architecture

Contact information should live in:

`data/site.ts`

Example:

```ts
export const contact = {
  address: "...",
  email: "...",
  phone: "...",
}
```

Current values are source values and must be verified before production.

Do not duplicate them across pages.

---

# 28. SEO Architecture

Use Next.js metadata.

Each page should define:

- title
- description

Global:

- site name
- default description
- Open Graph defaults

Do not fabricate:
- ratings
- awards
- business claims
- location counts

Structured data should only be introduced when its values are verified.

---

# 29. Animation Architecture

Do not put animation code in every component.

Create reusable animation primitives:

```text
FadeUp
ImageReveal
```

Use Framer Motion where appropriate.

Animations should enhance hierarchy, not become the main attraction.

---

# 30. Loading Strategy

For route-level loading where useful:

```text
loading.tsx
```

Use reserved layout/image space to prevent layout shift.

Do not build elaborate skeleton systems for every component for MVP.

---

# 31. Error Strategy

Use:

```text
not-found.tsx
error.tsx
```

At minimum, support:

- invalid outlet
- failed form submission
- unavailable menu
- missing image/data

Errors should be human-readable.

Do not expose stack traces.

---

# 32. Data Validation

Validate data assumptions during development.

Examples:

- outlet must have unique slug
- product IDs must be unique
- menu outlet IDs must correspond to real outlets
- menu category IDs must be unique within a menu

If data is inconsistent, fail loudly during development rather than silently displaying incorrect information.

---

# 33. Component Design Rules

Components should have one clear responsibility.

Good:

```text
OutletSwitcher
MenuCategories
MenuList
LocationMap
GalleryGrid
```

Avoid giant components such as:

```text
EverythingPage.tsx
```

Do not copy/paste nearly identical components for every page.

---

# 34. Server / Client Boundary

Default:

```text
Server Component
```

Use `"use client"` only when required.

Client components:

- MobileMenu
- LocationMap
- interactive selector
- Lightbox
- FranchiseForm
- motion wrappers where necessary

Do not add `"use client"` to layout or pages without a reason.

---

# 35. Responsive Implementation

Use CSS/Tailwind breakpoints.

Do not create separate desktop and mobile websites.

Same data and components should adapt through responsive layout.

Exception:

Mobile navigation can use a separate interaction component.

---

# 36. Mobile Menu Behavior

When opened:

- prevent accidental background interaction
- provide visible close control
- trap focus if implemented as a dialog
- allow Escape to close
- restore focus to trigger

Navigation links should close the menu after navigation.

---

# 37. Accessibility Implementation

Use:

- semantic `nav`
- `main`
- `header`
- `footer`
- `section`
- proper heading hierarchy
- labels for forms
- button elements for actions
- links for navigation

Do not use clickable `<div>` elements when a button/link is appropriate.

---

# 38. Performance Rules

Target:

- minimal client JS
- optimized images
- no unnecessary dependencies
- route-level code splitting
- lazy loaded gallery/lightbox
- map loaded only on locations page

Do not optimize prematurely at the cost of maintainability.

---

# 39. Content Safety Rules

The implementation must preserve the content rules from the knowledge base.

Never invent:

- prices
- outlet coordinates
- outlet count
- franchise investment
- ROI
- revenue
- reviews
- awards
- historical milestones

Use placeholders when data is missing.

---

# 40. Development Sequence

## Phase 1 — Foundation

Build:

- project setup
- global styles
- fonts
- design tokens
- Container
- Header
- MobileMenu
- Footer
- Button
- SectionHeading
- basic responsive primitives

No complete pages.

---

## Phase 2 — Homepage

Build:

- hero
- products preview
- story preview
- locations preview
- reviews preview
- gallery preview
- franchise CTA
- footer

Compare visually against Figma.

---

## Phase 3 — Products + Menu

Build:

- product data
- product page
- menu data model
- menu selector
- category selector
- menu items
- outlet query parameter

---

## Phase 4 — Locations

Build:

- outlet data
- map
- markers
- outlet list
- popup
- outlet detail
- directions
- outlet-specific menu

This phase is the core new UX.

---

## Phase 5 — Story / Reviews / Gallery / Contact

Build all supporting informational pages.

---

## Phase 6 — Franchise

Build:

- franchise page
- form
- validation
- loading
- success
- error

---

## Phase 7 — QA

Test:

### Routes
- all routes work
- invalid outlet returns 404

### Menu
- outlet switching
- category filtering
- invalid outlet query
- mobile category scrolling

### Map
- markers
- popup
- outlet links
- mobile layout
- attribution

### Form
- required fields
- invalid email
- invalid phone
- loading
- success
- error

### Responsive
- 360
- 390
- 430
- 768
- 1024
- 1280
- 1440

### Accessibility
- keyboard
- focus
- reduced motion
- labels
- heading hierarchy

### Performance
- image optimization
- no unnecessary client components
- map only loaded where required

---

# 41. Definition of Done

A page is not complete merely because it renders.

A page is complete when:

1. It matches the approved visual direction.
2. It works responsively.
3. It uses source/verified content.
4. It does not invent missing data.
5. It has appropriate loading/error states.
6. Interactive elements work with keyboard.
7. Images are optimized.
8. Animations respect reduced motion.
9. No unnecessary dependencies were introduced.
10. The implementation remains consistent with the shared component system.

---

# 42. Antigravity Operating Rule

Before modifying or creating code, Antigravity should answer internally:

```text
WHAT IS THE SOURCE OF THIS CONTENT?
WHAT IS THE APPROVED DESIGN BEHAVIOR?
WHAT DATA ENTITY DOES THIS BELONG TO?
DOES THIS NEED CLIENT-SIDE INTERACTION?
IS THIS INFORMATION VERIFIED?
```

If the answer to the final question is NO:

**Do not invent it.**

Use a placeholder or stop for clarification.

---

# 43. Final Engineering Principle

The architecture should make the website easy to update when Khandoli supplies:

- new outlets
- new coordinates
- new menus
- new prices
- new images
- new franchise information
- new reviews

Adding a new outlet should primarily mean:

```text
add outlet data
+
add menu data
```

not:

```text
create a new page
+
duplicate components
+
modify map code
+
modify menu JSX
```

That is a core success criterion of the implementation.
