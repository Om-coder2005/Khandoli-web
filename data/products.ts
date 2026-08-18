export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  image?: string;
  featured: boolean;
  pricePlaceholder?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    slug: "khandoli-double",
    name: "KHANDOLI DOUBLE",
    category: "Signature",
    description: "Description pending client confirmation",
    featured: true,
    pricePlaceholder: "₹ —",
  },
  {
    id: "prod-2",
    slug: "hollywood-khandoli",
    name: "HOLLYWOOD KHANDOLI",
    category: "Signature",
    description: "Description pending client confirmation",
    featured: true,
    pricePlaceholder: "₹ —",
  },
  {
    id: "prod-3",
    slug: "mayo-khandoli-sandwich",
    name: "MAYO KHANDOLI SANDWICH",
    category: "Sandwiches",
    description: "Description pending client confirmation",
    featured: true,
    pricePlaceholder: "₹ —",
  },
  {
    id: "prod-4",
    slug: "half-fry-single",
    name: "HALF FRY SINGLE",
    category: "Egg Omlets",
    description: "Description pending client confirmation",
    featured: false,
    pricePlaceholder: "₹ —",
  },
  {
    id: "prod-5",
    slug: "cheese-toast",
    name: "CHEESE TOAST",
    category: "Bread & Toasts",
    description: "Description pending client confirmation",
    featured: true,
    pricePlaceholder: "₹ —",
  },
];
