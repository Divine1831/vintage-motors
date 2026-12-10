/** Shared vehicle summary contract used by both server and client code. */

export interface CarSummary {
  id: number;
  slug: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  transmission: string;
  fuelType: string;
  bodyType: string;
  condition: string;
  availability: string;
  engine: string;
  exteriorColor: string;
  interiorColor: string;
  images: string[];
  monthlyPayment?: number | null;
}

export interface VehicleDetail extends CarSummary {
  description: string;
  features: string[];
  cabinImages: {
    label: string;
    url: string;
  }[];
  vin: string;
  seats: number;
  driveType: string;
}

export interface VehicleFilters {
  brand?: string | null;
  category?: string | null;
  bodyType?: string | null;
  condition?: string | null;
  fuelType?: string | null;
  transmission?: string | null;
  minPrice?: number | null;
  maxPrice?: number | null;
  search?: string | null;
  featured?: boolean;
  newArrivals?: boolean;
  sort?: string | null;
  limit?: number;
  includeUnpublished?: boolean;
}
