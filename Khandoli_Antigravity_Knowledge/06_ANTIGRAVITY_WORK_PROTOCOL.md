# Khandoli — Antigravity Work Protocol

## How Antigravity should work

This project should be built in controlled phases.

### Phase 0 — Knowledge

Read all files in this folder before implementation.

Do not code until the knowledge graph and current-site audit are understood.

### Phase 1 — Foundation

Build only:

- Next.js App Router
- TypeScript
- Tailwind setup
- design tokens
- fonts
- global styles
- Header
- MobileMenu
- Footer
- Button
- SectionHeading
- responsive container/grid

Do not build complete pages yet.

### Phase 2 — Homepage

Implement the homepage from the approved Figma direction.

### Phase 3 — Products + Menu

Implement:
- product data
- product showcase
- menu page
- outlet selector
- menu categories

### Phase 4 — Locations

Implement:
- outlet data model
- Leaflet map
- custom markers
- outlet list
- outlet detail route
- outlet-specific menu

### Phase 5 — Supporting pages

Implement:
- Story
- Reviews
- Gallery
- Contact

### Phase 6 — Franchise

Implement:
- franchise landing
- enquiry form
- validation
- submission states

### Phase 7 — QA

Test:
- desktop
- tablet
- mobile
- keyboard
- reduced motion
- image loading
- navigation
- map interaction
- outlet switching
- forms
- route correctness

## Decision hierarchy

When uncertain:

1. Client-provided/current Khandoli content
2. Approved Figma design
3. This knowledge graph
4. UX/accessibility best practices

Never invent client facts.

## Stop conditions

Stop and ask for clarification when implementation requires:
- unknown outlet coordinates
- unknown menu prices
- unknown franchise investment information
- unknown business claims
- missing approved images
- contradictory client content

Do not silently fill these gaps with generated content.
