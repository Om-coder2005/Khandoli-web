# Khandoli — New Information Architecture

## Primary routes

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

## Navigation

HOME
PRODUCTS
OUR STORY
MENU
LOCATIONS
REVIEWS
GALLERY
FRANCHISE
CONTACT

`LOCATIONS` and `FRANCHISE` are new information architecture additions. [DECISION]

## Core user journeys

### Journey A — Find food

Home
→ Menu
→ Select outlet
→ Select category
→ View item

### Journey B — Find outlet

Home
→ Locations
→ Map/list
→ Outlet
→ Directions

### Journey C — Outlet menu

Locations
→ Outlet
→ Outlet-specific menu

Menu
→ Select outlet
→ Outlet-specific menu

### Journey D — Franchise

Home
→ Franchise
→ Understand opportunity
→ Enquiry form
→ Submit
→ Success state

### Journey E — Brand discovery

Home
→ Story
→ Gallery
→ Reviews
→ Contact

## Important architecture rule

Outlet is a first-class content entity.

An outlet is not merely a marker on a map.

An outlet can have:
- name
- slug
- address
- phone
- hours
- coordinates
- image
- menu

The exact outlet dataset is still pending client verification.
