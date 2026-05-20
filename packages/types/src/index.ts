export type Vehicle = {
  slug: string;
  name: string;
  image: string;
  price: number;
  passengers: number;
  luggage: number;
  transmission: "Auto" | "Manual";
  features: string[];
  available: boolean;
};

export type VehicleCategory = {
  slug: string;
  name: string;
  image: string;
  description: string;
  from: number;
  vehicles: Vehicle[];
};