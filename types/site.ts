import { MultilingualText } from './property';

export type Language = 'fr' | 'en';

export interface SiteSettings {
  agencyName: string;
  tagline: MultilingualText;
  phones: {
    mobile1: string;
    mobile2: string;
    fixed: string;
  };
  whatsapp: string;
  address: {
    street: string;
    district: string;
    city: string;
    postalCode: string;
    country: string;
    fullFormatted: string;
    googleMapsEmbedUrl: string;
    directionsUrl: string;
  };
  email: string;
  openingHours: MultilingualText;
  socials: {
    facebook: string;
    instagram: string;
    linkedin?: string;
  };
  stats: {
    portfolioValueMAD: string;
    exclusiveListingsCount: number;
    yearsLocalExperience: number;
    clientSatisfactionRate: number;
  };
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email: string;
  projectType: 'buy' | 'rent' | 'sell' | 'estimate' | 'other';
  message: string;
  propertyReference?: string;
  consent: boolean;
  createdAt: string;
  status: 'new' | 'contacted' | 'closed';
}

export interface EstimationRequest {
  id: string;
  propertyType: 'villa' | 'apartment' | 'land' | 'commercial';
  transaction: 'sale' | 'rent';
  surface: number;
  landArea?: number;
  city: string;
  neighborhood: string;
  bedrooms: number;
  bathrooms: number;
  condition: 'new' | 'excellent' | 'good' | 'to_refresh';
  features: string[];
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
  preferredContactTime?: string;
  comments?: string;
  createdAt: string;
  status: 'pending' | 'evaluated' | 'archived';
}

export interface PropertyInquiry {
  id: string;
  propertyId: string;
  propertyReference: string;
  propertyTitle: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  visitRequested: boolean;
  preferredDate?: string;
  createdAt: string;
  status: 'new' | 'scheduled' | 'closed';
}

export interface BlogPost {
  id: string;
  slug: string;
  title: MultilingualText;
  excerpt: MultilingualText;
  content: MultilingualText;
  author: string;
  readTime: string;
  category: MultilingualText;
  publishedAt: string;
  coverImage: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  authorName: string;
  authorRole: MultilingualText;
  quote: MultilingualText;
  rating: number; // 1-5
  neighborhood: string;
  transactionType: MultilingualText;
  date: string;
  isVerified: boolean;
}

export interface NeighborhoodItem {
  id: string;
  slug: string;
  name: string;
  city: string;
  region?: string;
  description: MultilingualText;
  highlights: MultilingualText[];
  image: string;
  isVilleVerte: boolean;
  averagePriceM2MAD: number;
  featuredPropertyCount: number;
}
