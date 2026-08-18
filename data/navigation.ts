export interface NavItem {
  label: string;
  href: string;
}

export const NAVIGATION_ITEMS: NavItem[] = [
  { label: "HOME", href: "/" },
  { label: "PRODUCTS", href: "/products" },
  { label: "OUR STORY", href: "/story" },
  { label: "MENU", href: "/menu" },
  { label: "LOCATIONS", href: "/locations" },
  { label: "REVIEWS", href: "/reviews" },
  { label: "GALLERY", href: "/gallery" },
  { label: "FRANCHISE", href: "/franchise" },
  { label: "CONTACT", href: "/contact" },
];
