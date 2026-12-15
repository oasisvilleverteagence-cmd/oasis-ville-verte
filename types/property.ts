export type TransactionType = 'sale' | 'rent';

export type PropertyType = 'villa' | 'apartment' | 'land' | 'office' | 'commercial';

export type PropertyStatus = 'available' | 'reserved' | 'sold' | 'rented';

export interface MultilingualText {
  fr: string;
  en: string;
}

export interface Property {
  id: string;
  reference: string;
  title: MultilingualText;
  description: MultilingualText;
  transaction: TransactionType;
  type: PropertyType;
  price: number; // in MAD (Moroccan Dirham)
  pricePeriod?: 'month' | 'total'; // for rentals
  surface: number; // in m²
  landArea?: number; // for villas / land
  bedrooms: number;
  bathrooms: number;
  floors?: number;
  yearBuilt?: number;
  neighborhood: string;
  city: string;
  address?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  features: string[]; // pool, garden, parking, elevator, terrace, security, furnished, AC, etc.
  photos: string[];
  isExclusive: boolean;
  isFeatured: boolean;
  isNew: boolean;
  status: PropertyStatus;
  virtualTourUrl?: string;
  isDemo?: boolean;
  createdAt: string;
}

export interface PropertyFilterParams {
  transaction?: TransactionType | 'all';
  type?: PropertyType | 'all';
  neighborhood?: string | 'all';
  city?: string | 'all';
  minPrice?: number;
  maxPrice?: number;
  minSurface?: number;
  maxSurface?: number;
  bedrooms?: number | 'all';
  bathrooms?: number | 'all';
  features?: string[];
  sortBy?: 'newest' | 'price_asc' | 'price_desc' | 'surface_desc';
  searchQuery?: string;
}
