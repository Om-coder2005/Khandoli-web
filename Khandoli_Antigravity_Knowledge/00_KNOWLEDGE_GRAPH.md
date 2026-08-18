# Khandoli — Antigravity Knowledge Graph

> **Purpose:** Single source of truth for rebuilding the Khandoli Nitin's Canteen website in Next.js.
>
> **Evidence rule:** Anything marked `SOURCE` comes from the supplied current HTML file. Anything marked `DECISION` is a redesign/implementation decision agreed for the new project. Anything marked `PENDING` must be verified with the client before production.

## Graph

```text
KHANDOLI BRAND
├── Identity [SOURCE]
│   ├── Name: Khandoli Nitin's Canteen
│   ├── Existing primary color: #FCC500
│   ├── Existing black: #000000
│   ├── Existing body text: #757575
│   └── Existing logo asset: A3.jpg
│
├── Existing Website [SOURCE]
│   ├── WordPress
│   ├── QI theme
│   ├── Elementor
│   ├── Contact Form 7
│   ├── Swiper
│   └── Single homepage + separate Menu and Gallery pages
│
├── Existing Content [SOURCE]
│   ├── Home
│   ├── Products
│   ├── Our Story
│   ├── Menu
│   ├── Reviews
│   ├── Gallery
│   ├── Contact
│   ├── Articles/Blog
│   └── Franchise invitation
│
├── New Website [DECISION]
│   ├── Next.js + TypeScript
│   ├── Responsive multi-page architecture
│   ├── Premium minimal visual language
│   ├── Locations map
│   │   └── Leaflet + OpenStreetMap
│   ├── Outlet-specific menus
│   └── Franchise enquiry form
│
└── Content Verification [PENDING]
    ├── Exact current outlet list
    ├── Outlet coordinates
    ├── Outlet-specific menus
    ├── Current prices
    ├── Current contact details
    ├── Franchise investment information
    ├── Franchise business claims
    └── Final approved imagery
```

## Entity relationships

| Entity | Related to | Relationship | Status |
|---|---|---|---|
| Khandoli Nitin's Canteen | Products | serves/shows | SOURCE |
| Khandoli Nitin's Canteen | Our Story | explains brand history | SOURCE |
| Khandoli Nitin's Canteen | Menu | publishes food menu | SOURCE |
| Khandoli Nitin's Canteen | Reviews | publishes customer feedback | SOURCE |
| Khandoli Nitin's Canteen | Gallery | publishes visual content | SOURCE |
| Khandoli Nitin's Canteen | Contact | publishes contact information | SOURCE |
| Khandoli Nitin's Canteen | Franchise | invites franchise enquiries | SOURCE |
| Outlet | Menu | has its own menu | DECISION |
| Outlet | Location | has geographic coordinates | DECISION |
| Outlet | Map Marker | represented by | DECISION |
| Franchise Lead | Franchise Form | submitted through | DECISION |

## Core rule

**Never invent client facts.**

If the source does not provide a value, use a clearly marked placeholder and put the item in `PENDING_CLIENT_DATA.md`.
