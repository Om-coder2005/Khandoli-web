# Khandoli — Technical Architecture for Antigravity

## Stack

- Next.js
- TypeScript
- React
- Tailwind CSS
- Leaflet + OpenStreetMap
- Framer Motion
- Lucide React

## App Router

Use the Next.js App Router.

## Suggested structure

```text
app/
  page.tsx
  products/page.tsx
  story/page.tsx
  menu/page.tsx
  locations/page.tsx
  locations/[slug]/page.tsx
  reviews/page.tsx
  gallery/page.tsx
  franchise/page.tsx
  contact/page.tsx

components/
  layout/
    Header.tsx
    MobileMenu.tsx
    Footer.tsx

  ui/
    Button.tsx
    SectionHeading.tsx
    Divider.tsx
    Accordion.tsx
    Select.tsx
    Input.tsx
    Textarea.tsx
    ImageReveal.tsx

  menu/
    MenuSelector.tsx
    MenuCategories.tsx
    MenuItem.tsx
    MenuList.tsx

  locations/
    LocationMap.tsx
    OutletList.tsx
    OutletCard.tsx
    OutletSwitcher.tsx

  gallery/
    GalleryGrid.tsx
    GalleryItem.tsx
    Lightbox.tsx

  franchise/
    FranchiseForm.tsx

  sections/
    Hero.tsx
    ProductShowcase.tsx
    StoryPreview.tsx
    LocationPreview.tsx
    GalleryPreview.tsx
    FranchiseCTA.tsx

data/
  site.ts
  products.ts
  outlets.ts
  menu.ts
  story.ts
  reviews.ts
  gallery.ts
```

## Data-first rule

Keep content out of presentational components.

### Outlet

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

Coordinates are optional until verified.

### Menu

```ts
type MenuItem = {
  id: string
  name: string
  description?: string
  price?: number
  image?: string
}

type MenuCategory = {
  id: string
  name: string
  items: MenuItem[]
}

type OutletMenu = {
  outletId: string
  categories: MenuCategory[]
}
```

Do not invent prices.

## Leaflet

Leaflet is client-side.

Use a dedicated client component for the map.

Do not make the entire locations page a client component if it does not need to be.

## Franchise form

Fields:

- Full Name
- Phone Number
- Email
- City
- Preferred Location
- Investment Range
- Message

Required/optional status must be confirmed with the client.

MVP requirements:
- validation
- loading state
- success state
- error state

Do not build a CRM.

## SEO

Every route should have:
- title
- description
- Open Graph metadata
- semantic headings
- image alt text

Do not create fake ratings or business claims.

## Performance

Prefer:
- server components
- Next/Image
- lazy loading
- minimal client JS

Only use client components for interaction.

## Accessibility

Include:
- keyboard navigation
- visible focus
- labels
- appropriate aria attributes
- reduced motion
- adequate contrast
- touch-friendly controls

## Migration rule

Do not migrate WordPress/Elementor HTML directly.

Extract:
1. content
2. imagery
3. navigation
4. brand tokens
5. user-facing behavior

Then rebuild those concepts using React/Next.js.
