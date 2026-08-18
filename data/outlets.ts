export interface Outlet {
  id: string;
  slug: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  hours: string;
  latitude?: number;
  longitude?: number;
  image?: string;
  isHeadquarters?: boolean;
}

export const OUTLETS: Outlet[] = [
  {
    id: "outlet-01",
    slug: "tarabai-park",
    name: "OUTLET 01 — TARABAI PARK",
    address: "Address pending client confirmation",
    city: "Kolhapur",
    phone: "+91 70303 74555",
    hours: "Hours pending client confirmation",
    latitude: undefined,
    longitude: undefined,
    isHeadquarters: true,
  },
  {
    id: "outlet-02",
    slug: "udyamnagar",
    name: "OUTLET 02 — UDYAMNAGAR",
    address: "Udyamnagar, Kolhapur",
    city: "Kolhapur",
    phone: "+91 70303 74555",
    hours: "Hours pending client confirmation",
    latitude: undefined,
    longitude: undefined,
  },
  {
    id: "outlet-03",
    slug: "rajarampuri",
    name: "OUTLET 03 — RAJARAMPURI",
    address: "Address pending client confirmation",
    city: "Kolhapur",
    phone: "+91 70303 74555",
    hours: "Hours pending client confirmation",
    latitude: undefined,
    longitude: undefined,
  },
  {
    id: "outlet-04",
    slug: "gandhinagar",
    name: "OUTLET 04 — GANDHINAGAR",
    address: "Address pending client confirmation",
    city: "Kolhapur",
    phone: "+91 70303 74555",
    hours: "Hours pending client confirmation",
    latitude: undefined,
    longitude: undefined,
  },
];
