# Khandoli Nitin's Canteen — Website Redesign

A contemporary, editorial web experience for **Khandoli Nitin's Canteen** (Kolhapur). Built with **Next.js 15**, **React**, **Tailwind CSS**, and **Framer Motion**.

---

## 🍽️ About The Project

Khandoli Nitin's Canteen is a iconic food brand in Kolhapur. This redesign brings an **editorial, premium, and minimal** digital identity while respecting authentic brand history and verified source data.

- **Primary Brand Yellow**: `#FCC500`
- **Typography**: Montserrat / Bold Editorial Headlines
- **Visual Style**: Clean hairlines (`border-black/10`), soft elevation (`shadow-sm`), rounded geometry (`rounded-2xl` & `rounded-3xl`), and subtle micro-interactions.

---

## 🗺️ Information Architecture & Routes

| Route | Description |
| :--- | :--- |
| **`/`** | **Homepage** — Hero, product highlights, story preview, location locator, and franchise CTA. |
| **`/products`** | **Products Showcase** — Core product showcase and category filters. |
| **`/story`** | **Our Story** — Brand heritage, tradition, and interactive accordions. |
| **`/menu`** | **Interactive Menu** — Outlet selection popover dropdown & category filter tabs. |
| **`/locations`** | **Locations** — Outlets directory and Leaflet interactive map. |
| **`/locations/[slug]`** | **Outlet Detail** — Outlet-specific information and direct outlet menu view. |
| **`/reviews`** | **Reviews** — Verified customer testimonials. |
| **`/gallery`** | **Bento Gallery** — Editorial bento composition with viscous liquid motion & lightbox. |
| **`/franchise`** | **Franchise** — Franchise enquiry form, multi-step process, and feature bar. |
| **`/contact`** | **Contact** — Direct contact information and directions. |

---

## ✨ Key Features & UX Polish

1. **Interactive Custom Outlet Selector**:
   - Replaced native OS dropdowns with a custom React popover selector featuring active checkmarks and hover states.

2. **Editorial Bento Gallery with Liquid Motion**:
   - Viscous, pointer-following image motion inside strictly clipped `rounded-3xl` tiles with spring physics (`useSpring`) and `prefers-reduced-motion` support.

3. **Leaflet Interactive Map**:
   - Renders verified outlet markers with graceful pending-coordinate states (`📍 Map pin pending coordinates`).

4. **Data & Factual Integrity**:
   - Strictly consumes authoritative data layer files in `data/` without fabricated prices, addresses, coordinates, or claims.

5. **Instant Production Speed**:
   - SSG/Static pre-rendering (`16/16` routes pre-built) delivering <100ms page transitions.

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18.0.0 or higher
- **npm** or **yarn** or **pnpm**

### Installation

```bash
# Clone the repository
git clone https://github.com/Om-coder2005/Khandoli-web.git

# Navigate into project directory
cd Khandoli-web

# Install dependencies
npm install
```

### Running Locally

```bash
# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Map Engine**: [Leaflet](https://leafletjs.com/) & [React-Leaflet](https://react-leaflet.js.org/)

---

## 📁 Repository Structure

```
├── app/                  # Next.js App Router pages and layouts
├── components/           # UI components, layout, sections & interactive elements
│   ├── animation/        # Motion wrappers (FadeUp)
│   ├── franchise/        # Franchise form & enquiry components
│   ├── gallery/          # Bento liquid tiles & Lightbox modal
│   ├── layout/           # Header, Footer & Mobile Navigation Drawer
│   ├── locations/        # Outlet cards & Leaflet Map integration
│   ├── menu/             # Menu selector popover & Menu items list
│   ├── sections/         # Homepage section compositions
│   └── ui/               # Core design system primitives (Button, Input, Select, etc.)
├── data/                 # Authoritative cleaned business data (Outlets, Menus, Products, etc.)
├── public/               # Static assets & public icons
└── README.md             # Project documentation
```

---

## 📄 License

This project is proprietary and maintained for **Khandoli Nitin's Canteen**.
