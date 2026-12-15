import { Property, PropertyFilterParams } from '@/types/property';
import { Language } from '@/types/site';

export function filterProperties(
  properties: Property[],
  params: PropertyFilterParams,
  locale: Language = 'fr'
): Property[] {
  return properties.filter((prop) => {
    // Transaction filter
    if (params.transaction && params.transaction !== 'all') {
      if (prop.transaction !== params.transaction) return false;
    }

    // Type filter
    if (params.type && params.type !== 'all') {
      if (prop.type !== params.type) return false;
    }

    // Neighborhood filter
    if (params.neighborhood && params.neighborhood !== 'all') {
      const targetNeighborhood = params.neighborhood.toLowerCase().trim();
      const propNeighborhood = prop.neighborhood.toLowerCase().trim();
      if (!propNeighborhood.includes(targetNeighborhood) && !targetNeighborhood.includes(propNeighborhood)) {
        return false;
      }
    }

    // City filter
    if (params.city && params.city !== 'all') {
      if (prop.city.toLowerCase() !== params.city.toLowerCase()) return false;
    }

    // Price range
    if (params.minPrice !== undefined && params.minPrice > 0) {
      if (prop.price < params.minPrice) return false;
    }
    if (params.maxPrice !== undefined && params.maxPrice > 0) {
      if (prop.price > params.maxPrice) return false;
    }

    // Surface range
    if (params.minSurface !== undefined && params.minSurface > 0) {
      if (prop.surface < params.minSurface) return false;
    }
    if (params.maxSurface !== undefined && params.maxSurface > 0) {
      if (prop.surface > params.maxSurface) return false;
    }

    // Bedrooms
    if (params.bedrooms && params.bedrooms !== 'all') {
      const minBeds = typeof params.bedrooms === 'number' ? params.bedrooms : parseInt(params.bedrooms, 10);
      if (!isNaN(minBeds) && prop.bedrooms < minBeds) return false;
    }

    // Bathrooms
    if (params.bathrooms && params.bathrooms !== 'all') {
      const minBaths = typeof params.bathrooms === 'number' ? params.bathrooms : parseInt(params.bathrooms, 10);
      if (!isNaN(minBaths) && prop.bathrooms < minBaths) return false;
    }

    // Features / Amenities (must contain all selected features)
    if (params.features && params.features.length > 0) {
      const hasAllFeatures = params.features.every((f) =>
        prop.features.map((item) => item.toLowerCase()).includes(f.toLowerCase())
      );
      if (!hasAllFeatures) return false;
    }

    // Free text search query
    if (params.searchQuery && params.searchQuery.trim().length > 0) {
      const q = params.searchQuery.toLowerCase().trim();
      const titleMatch = (prop.title[locale] || prop.title.fr).toLowerCase().includes(q);
      const refMatch = prop.reference.toLowerCase().includes(q);
      const neighborhoodMatch = prop.neighborhood.toLowerCase().includes(q);
      const cityMatch = prop.city.toLowerCase().includes(q);

      if (!titleMatch && !refMatch && !neighborhoodMatch && !cityMatch) {
        return false;
      }
    }

    return true;
  }).sort((a, b) => {
    switch (params.sortBy) {
      case 'price_asc':
        return a.price - b.price;
      case 'price_desc':
        return b.price - a.price;
      case 'surface_desc':
        return b.surface - a.surface;
      case 'newest':
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });
}
