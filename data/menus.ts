export interface MenuItem {
  id: string;
  name: string;
  category: "SIGNATURE" | "BREAKFAST" | "SANDWICHES" | "TOAST" | "BEVERAGES";
  description: string;
  pricePlaceholder?: string;
  featured?: boolean;
}

export interface OutletMenu {
  outletSlug: string;
  categories: string[];
  items: MenuItem[];
}

export const CATEGORIES = [
  "ALL",
  "SIGNATURE",
  "BREAKFAST",
  "SANDWICHES",
  "TOAST",
  "BEVERAGES",
] as const;

export const DEFAULT_MENU_ITEMS: MenuItem[] = [
  {
    id: "item-01",
    name: "KHANDOLI DOUBLE",
    category: "SIGNATURE",
    description: "Description pending client confirmation",
    pricePlaceholder: "₹ —",
    featured: true,
  },
  {
    id: "item-02",
    name: "HOLLYWOOD KHANDOLI",
    category: "SIGNATURE",
    description: "Description pending client confirmation",
    pricePlaceholder: "₹ —",
    featured: true,
  },
  {
    id: "item-03",
    name: "CHEESE TOAST",
    category: "TOAST",
    description: "Description pending client confirmation",
    pricePlaceholder: "₹ —",
    featured: true,
  },
  {
    id: "item-04",
    name: "MAYO KHANDOLI SANDWICH",
    category: "SANDWICHES",
    description: "Description pending client confirmation",
    pricePlaceholder: "₹ —",
  },
  {
    id: "item-05",
    name: "HALF FRY SINGLE",
    category: "BREAKFAST",
    description: "Description pending client confirmation",
    pricePlaceholder: "₹ —",
  },
];

export const OUTLET_MENUS: Record<string, MenuItem[]> = {
  "tarabai-park": DEFAULT_MENU_ITEMS,
  "udyamnagar": DEFAULT_MENU_ITEMS,
  "rajarampuri": DEFAULT_MENU_ITEMS,
  "gandhinagar": DEFAULT_MENU_ITEMS,
};
