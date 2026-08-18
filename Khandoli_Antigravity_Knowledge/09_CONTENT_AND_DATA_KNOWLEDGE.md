# Khandoli — Content & Data Knowledge Base

## Purpose

This document is the content/data source of truth for Antigravity.

It distinguishes:

- **SOURCE** — directly supported by the supplied current HTML.
- **DECISION** — agreed redesign/product decision.
- **PENDING** — must be supplied or verified by Khandoli.

Antigravity must never turn PENDING information into invented facts.

---

# 1. BRAND

## SOURCE

Brand name:

**Khandoli Nitin's Canteen**

The supplied HTML uses the title:

`Khandoli Nitins Canteen – hunger of foodies with the good taste`

The homepage also explicitly presents:

`KHANDOLI`

`Nitin's Canteen`

The current logo image is referenced as `A3.jpg`, with another Khandoli image asset `A3rem.png`.

## DECISION

Use:

**KHANDOLI**

as the primary visual brand name, with:

**Nitin's Canteen**

as the supporting descriptor where appropriate.

Do not replace the brand name with a newly invented restaurant name.

---

# 2. CURRENT NAVIGATION

## SOURCE

The existing primary navigation contains:

1. Home
2. Products
3. Our Story
4. Menu
5. Reviews
6. Gallery
7. Contact

Products and Our Story currently point to homepage sections. Menu and Gallery have separate WordPress pages.

## DECISION

The new site expands this into:

1. Home
2. Products
3. Our Story
4. Menu
5. Locations
6. Reviews
7. Gallery
8. Franchise
9. Contact

New:
- Locations
- Franchise

These are intentional additions, not legacy content.

---

# 3. PRODUCTS

The current homepage has a product portfolio.

## SOURCE — confirmed product names

### Product: Khandoli

Category:
`Khandoli`

Image asset:
`Khandoli-Double-scaled.jpg`

The source portfolio title is `Khandoli`.

### Product: Hollywood Khandoli

Category:
`Khandoli`

Image asset:
`Hollywood-Double-scaled.jpg`

The source portfolio title is `Hollywood Khandoli`.

### Product: Mayo Khandoli Sandwich

Category:
`Bread & Toasts`

Image asset:
`Mayo-Khandoli-Sandwich-scaled.jpg`

The source title is `Mayo Khandoli Sandwich`.

### Product: Half Fry Single

Category:
`Egg Omlets`

Image asset:
`Half-Fry-Single-scaled.jpg`

The source title is `Half Fry Single`.

### Product: Cheese Toast

Category:
`Bread & Toasts`

Image asset:
`Cheese-Toast-scaled.jpg`

The source title is `Cheese Toast`.

## SOURCE — additional product references

The footer contains:

- Double Khandoli
- Hollywood Khandoli
- Mayo Khandoli Sanndwich
- Cheese Toast
- Half Fry Single

There is therefore a naming inconsistency between `Khandoli` and `Double Khandoli`, and a spelling inconsistency in `Sanndwich`.

## PENDING

Before final content migration, ask Khandoli to confirm:

- canonical product names
- exact spelling
- complete product list
- product descriptions
- product prices
- product availability
- product images
- product categories

Do not invent prices or descriptions.

---

# 4. PRODUCT DATA MODEL

## DECISION

Products should be data-driven.

Suggested shape:

```ts
type Product = {
  id: string
  slug: string
  name: string
  category: string
  description?: string
  image?: string
  featured?: boolean
}
```

Do not hardcode product content inside presentation components.

---

# 5. MENU

## SOURCE

The current website has a separate Menu page.

The supplied homepage HTML does not provide enough verified information to reconstruct a complete menu dataset.

## DECISION

The new Menu experience must support multiple outlets.

User flow:

```text
MENU
  ↓
SELECT OUTLET
  ↓
SELECT CATEGORY
  ↓
VIEW ITEMS
```

An outlet is therefore associated with its own menu.

## PENDING

Need from Khandoli:

- complete menu
- menu categories
- menu items
- descriptions
- prices
- item images
- outlet-specific differences

Do not use the homepage product portfolio as a substitute for the complete menu.

---

# 6. OUTLETS

## SOURCE

The current supplied HTML does not provide a verified complete list of all current franchises/outlets.

The current story/contact content references locations in Kolhapur, including Tarabai Park and Udyamnagar.

These references do NOT establish a complete franchise list.

## DECISION

Create an Outlet entity.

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

## PENDING

Need:

- complete outlet list
- canonical outlet names
- exact addresses
- phone numbers
- opening hours
- latitude
- longitude
- outlet photographs
- menu association

Do not fabricate coordinates.

---

# 7. LOCATIONS MAP

## DECISION

Create a dedicated Locations page.

Technology:

**Leaflet + OpenStreetMap**

Desktop:

```text
┌──────────────────┬───────────────────────────────┐
│ Outlet list      │                               │
│                  │          MAP                  │
│ Outlet 01        │                               │
│ Outlet 02        │        ●   ●                  │
│ Outlet 03        │            ●                  │
│                  │                               │
└──────────────────┴───────────────────────────────┘
```

Mobile:

```text
MAP
↓
OUTLET LIST
```

Marker:

- Khandoli yellow
- black outline
- minimal
- no generic red map pin

Marker interaction:

```text
Marker
  ↓
Outlet information
  ↓
View Outlet
  ↓
/locations/[slug]
```

---

# 8. OUTLET DETAIL

## DECISION

Each outlet gets:

`/locations/[slug]`

Content:

- outlet name
- address
- phone
- opening hours
- directions
- outlet-specific menu
- outlet image where available
- outlet switcher

Important:

The outlet detail page is not just a map popup.

It is the canonical outlet information page.

---

# 9. STORY

## SOURCE

The current website describes:

**Our Story**

It introduces Khandoli Nitin's Canteen in Tarabai Park, Kolhapur and invites visitors to discover its journey.

### Kolhapur Culture

The source discusses:

- Kolhapur's art and culture
- Shree Mahalakshmi Temple
- local identity
- Kolhapuri food culture
- Kolhapur as a destination for spicy-food lovers

### Our Beginning

The source says:

- Kolhapuri food has a distinctive identity.
- Urunkar and sons are serving customers in different/delicious ways.

### Our Growth

The source says:

- Khandoli got an opportunity to serve people from Poland staying near Gandhinagar, Kolhapur.
- The chain extended through confidence and hard work.

### The Never Ending Journey

The source says:

- looking back at a 70-year journey provides a new principle
- the small Hotel Chhaya planted years ago became the business now known as Khandoli Nitin's Canteen

## DECISION

Keep the story grounded in this source material.

Do not add invented historical dates, founders, awards, claims or milestones.

The new design can reorganize the text visually, but should not change its factual meaning.

---

# 10. REVIEWS

## SOURCE

The current site contains a reviews/testimonials section.

Confirmed review author:

**Priti Randhire**
Role:
`Local Guide`

Confirmed review author:

**Shubh Upadhyey**
Role:
`Local Guide`

The supplied HTML contains this review from Shubh Upadhyey:

> Egg lovers this is the place for u, just liked the verity of Khandoli. There are other options for breakfast also but u must try out the double egg Khandoli and cheese sandwich. Usually crowded in Sunday's.

## PENDING

Need to verify:
- all current reviews
- exact review text
- whether the client has permission/intent to republish them
- review source attribution

Do not invent reviews.

---

# 11. CONTACT

## SOURCE

The supplied HTML currently contains:

Address:

**Udyamnagar, Kolhapur, Maharashtra**

Email:

**nitinscanteenkhandoli@gmail.com**

Phone:

**70303 74555**

## PENDING

Verify these before production deployment.

Do not silently change or augment the contact information.

---

# 12. CURRENT CONTACT FORM

## SOURCE

The current homepage contains a contact form.

The visible fields are:

- Your name — required
- Your email — required
- Your message — optional

The form is implemented through WordPress Contact Form 7.

## DECISION

The new Next.js website should not depend on Contact Form 7.

Use a native React/Next.js form architecture.

---

# 13. FRANCHISE

## SOURCE

The current Contact/Questions section explicitly invites users to become part of the Khandoli family through franchising.

The source wording refers to becoming a link in the Khandoli chain through franchising.

## DECISION

Create:

`/franchise`

The new franchise page should have:

1. Introduction
2. Brand/franchise context
3. Enquiry form
4. Clear success/error states

## DECISION — FORM FIELDS

Proposed MVP fields:

- Full Name
- Phone Number
- Email
- City
- Preferred Location
- Investment Range
- Message

## PENDING

Need client-approved:

- franchise eligibility
- investment range
- location requirements
- support provided
- process
- documents
- business claims
- contact person
- franchise email/phone

Never invent:
- ROI
- profit
- revenue
- investment amount
- franchise count
- guarantees

---

# 14. GALLERY

## SOURCE

The current website has a separate Gallery page.

The supplied homepage also contains multiple food/product images.

## DECISION

New gallery should be editorial and image-led.

Potential categories:

- Food
- People
- Outlets
- Details
- Khandoli

These categories are a new UX organization, not confirmed legacy categories.

## PENDING

Need final approved gallery image set.

---

# 15. ARTICLES / BLOG

## SOURCE

The current homepage contains article references including:

- `10 Amazing Health Benefits of Eggs`
- `Reason To Eat Eggs Today`

The supplied HTML also contains default WordPress starter-post text.

## DECISION

Do not migrate default WordPress starter content as live brand content.

Whether the two egg articles remain part of the new site should be decided separately.

---

# 16. IMAGE INVENTORY

## SOURCE — known product image assets

```text
Khandoli-Double-scaled.jpg
Hollywood-Double-scaled.jpg
Mayo-Khandoli-Sandwich-scaled.jpg
Half-Fry-Single-scaled.jpg
Cheese-Toast-scaled.jpg
```

Additional brand assets include:

```text
A3.jpg
A3rem.png
Khandoli.png
```

These are source asset references, not necessarily final approved production assets.

## PENDING

Confirm:
- which images are still available
- image rights/ownership
- preferred crops
- final high-resolution files
- alt text
- gallery set

---

# 17. CONTENT RULES FOR ANTIGRAVITY

Antigravity must follow these rules:

### Rule 1

Never invent client facts.

### Rule 2

Never invent menu prices.

### Rule 3

Never invent outlet coordinates.

### Rule 4

Never invent franchise financial claims.

### Rule 5

Never invent reviews.

### Rule 6

Never replace missing images with AI-generated restaurant imagery unless explicitly instructed.

### Rule 7

When content is missing, use a clearly identifiable development placeholder.

### Rule 8

Keep source wording available until the client approves rewritten copy.

### Rule 9

Separate data from components.

### Rule 10

The current WordPress HTML is a content/reference source, not code to migrate.

---

# 18. CONTENT STATUS MODEL

Use these statuses internally:

```ts
type ContentStatus =
  | "source"
  | "verified"
  | "pending"
  | "placeholder"
```

Suggested rule:

```text
source
  ↓
client verification
  ↓
verified
  ↓
production
```

Never:

```text
source
  ↓
AI assumption
  ↓
production
```

---

# 19. FINAL CONTENT GRAPH

```text
KHANDOLI
│
├── Products
│   ├── Khandoli
│   ├── Hollywood Khandoli
│   ├── Mayo Khandoli Sandwich
│   ├── Half Fry Single
│   └── Cheese Toast
│
├── Story
│   ├── Kolhapur Culture
│   ├── Our Beginning
│   ├── Our Growth
│   └── The Never Ending Journey
│
├── Reviews
│   ├── Priti Randhire
│   └── Shubh Upadhyey
│
├── Menu
│   └── Outlet
│       └── Categories
│           └── Items
│
├── Locations
│   └── Outlet
│       ├── Address
│       ├── Phone
│       ├── Hours
│       ├── Coordinates
│       └── Menu
│
├── Gallery
│   └── Images
│
├── Contact
│   ├── Address
│   ├── Email
│   └── Phone
│
└── Franchise
    └── Enquiry Form
```

This graph is the content model Antigravity should build around.
