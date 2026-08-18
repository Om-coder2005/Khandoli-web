export interface GalleryItem {
  id: string;
  title: string;
  category: "FOOD" | "PEOPLE" | "OUTLETS" | "DETAILS" | "KHANDOLI";
  aspectRatio?: "square" | "tall" | "wide";
  placeholderColor?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-01",
    title: "SIGNATURE KHANDOLI DISH",
    category: "FOOD",
    aspectRatio: "tall",
    placeholderColor: "#FCC500",
  },
  {
    id: "gal-02",
    title: "THE PEOPLE OF KHANDOLI",
    category: "PEOPLE",
    aspectRatio: "wide",
    placeholderColor: "#E5E5E5",
  },
  {
    id: "gal-03",
    title: "KOLHAPUR OUTLETS",
    category: "OUTLETS",
    aspectRatio: "square",
    placeholderColor: "#F5F5F5",
  },
  {
    id: "gal-04",
    title: "DETAILS & CRAFT",
    category: "DETAILS",
    aspectRatio: "square",
    placeholderColor: "#E5E5E5",
  },
  {
    id: "gal-05",
    title: "70 YEARS KHANDOLI LEGACY",
    category: "KHANDOLI",
    aspectRatio: "wide",
    placeholderColor: "#FCC500",
  },
];
