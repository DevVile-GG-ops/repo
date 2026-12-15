export const FUEL_TYPES = ["Benzină", "Diesel", "Electric", "Hibrid", "GPL"] as const;
export const TRANSMISSIONS = ["Manuală", "Automată", "Semi-automată"] as const;
export const CURRENCIES = ["EUR", "RON"] as const;

export type FuelType = (typeof FUEL_TYPES)[number];
export type Transmission = (typeof TRANSMISSIONS)[number];
export type Currency = (typeof CURRENCIES)[number];
export type CarStatus = "available" | "sold";

export interface Car {
  id: string;
  slug: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  currency: Currency;
  mileage: number;
  fuel: FuelType;
  engine_capacity: number;
  transmission: Transmission;
  power: number;
  description: string;
  contact_name: string;
  contact_phone: string;
  published: boolean;
  status: CarStatus;
  created_at: string;
  updated_at: string;
}

export interface CarImage {
  id: string;
  car_id: string;
  storage_path: string;
  alt_text: string;
  is_primary: boolean;
  sort_order: number;
  created_at: string;
}

export interface CarWithImages extends Car {
  car_images: CarImage[];
}

export interface CarFormValues {
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  currency: Currency;
  mileage: number;
  fuel: FuelType;
  engine_capacity: number;
  transmission: Transmission;
  power: number;
  description: string;
  contact_name: string;
  contact_phone: string;
  published: boolean;
  status: CarStatus;
}

export type CarSort = "newest" | "oldest" | "price-asc" | "price-desc";

export interface CarFilters {
  query: string;
  minPrice: string;
  maxPrice: string;
  currency: string;
  year: string;
  fuel: string;
  maxMileage: string;
  transmission: string;
  sort: CarSort;
}
