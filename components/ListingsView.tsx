'use client';

import React, { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { PropertyCard } from './PropertyCard';
import { filterProperties } from '@/lib/filterLogic';
import { TransactionType, PropertyType } from '@/types/property';
import { MOROCCO_CITIES, getQuartiersForCity } from '@/lib/constants';
import {
  Filter,
  SlidersHorizontal,
  Grid,
  List,
  Map as MapIcon,
  RotateCcw,
  Search,
  Check,
  ChevronDown,
} from 'lucide-react';

interface ListingsViewProps {
  initialTransaction?: TransactionType | 'all';
  initialType?: PropertyType | 'all';
  initialCity?: string | 'all';
  initialNeighborhood?: string | 'all';
  initialMaxPrice?: number;
  initialMinSurface?: number;
}

export const ListingsView: React.FC<ListingsViewProps> = ({
  initialTransaction = 'all',
  initialType = 'all',
  initialCity = 'all',
  initialNeighborhood = 'all',
  initialMaxPrice,
  initialMinSurface,
}) => {
  const { properties, language, t } = useApp();

  const [transaction, setTransaction] = useState<TransactionType | 'all'>(initialTransaction);
  const [propertyType, setPropertyType] = useState<PropertyType | 'all'>(initialType);
  const [city, setCity] = useState<string | 'all'>(initialCity);
  const [neighborhood, setNeighborhood] = useState<string | 'all'>(initialNeighborhood);
  const [maxPrice, setMaxPrice] = useState<number>(initialMaxPrice || 20000000);
  const [minSurface, setMinSurface] = useState<number>(initialMinSurface || 0);
  const [bedrooms, setBedrooms] = useState<number | 'all'>('all');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'newest' | 'price_asc' | 'price_desc' | 'surface_desc'>('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'map'>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const availableQuartiers = getQuartiersForCity(city);

  const availableFeatures = [
    'Piscine',
    'Jardin',
    'Garage',
    'Ascenseur',
    'Terrasse',
    'Sécurité 24/7',
    'Meublé',
    'Climatisation',
  ];

  const handleFeatureToggle = (feature: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feature) ? prev.filter((f) => f !== feature) : [...prev, feature]
    );
  };

  const handleResetFilters = () => {
    setTransaction('all');
    setPropertyType('all');
    setCity('all');
    setNeighborhood('all');
    setMaxPrice(20000000);
    setMinSurface(0);
    setBedrooms('all');
    setSelectedFeatures([]);
    setSortBy('newest');
    setSearchQuery('');
  };

  const filteredList = useMemo(() => {
    return filterProperties(
      properties,
      {
        transaction,
        type: propertyType,
        city,
        neighborhood,
        maxPrice: maxPrice < 20000000 ? maxPrice : undefined,
        minSurface: minSurface > 0 ? minSurface : undefined,
        bedrooms,
        features: selectedFeatures,
        sortBy,
        searchQuery,
      },
      language
    );
  }, [
    properties,
    transaction,
    propertyType,
    city,
    neighborhood,
    maxPrice,
    minSurface,
    bedrooms,
    selectedFeatures,
    sortBy,
    searchQuery,
    language,
  ]);

  return (
    <div className="pt-28 pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title & Intro */}
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] block mb-1">
            {language === 'fr' ? 'Recherche Immobilière Exclusive' : 'Exclusive Real Estate Search'}
          </span>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16]">
            {transaction === 'sale'
              ? t.hero.searchTabBuy
              : transaction === 'rent'
              ? t.hero.searchTabRent
              : language === 'fr'
              ? 'Toutes Nos Propriétés d\'Exception'
              : 'All Verified Properties'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            {filteredList.length} {t.filters.resultsFound} {language === 'fr' ? 'à Bouskoura, Casablanca et partout au Maroc.' : 'in Bouskoura, Casablanca and across Morocco.'}
          </p>
        </div>

        {/* Top Control Bar: Search & View Mode Switcher */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 bg-white rounded-2xl border border-[#D4AF37]/30 shadow-sm mb-8">
          {/* Free Text Search */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#B8860B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={language === 'fr' ? 'Rechercher par référence, quartier, mot-clé...' : 'Search by reference, area, keyword...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#FAF7EF] border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            />
          </div>

          <div className="flex items-center gap-3 justify-between md:justify-end">
            {/* Mobile Filters Toggle Button */}
            <button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="lg:hidden flex items-center gap-2 px-3 py-2 rounded-xl bg-[#052E16] text-[#F5D77A] text-xs font-bold shadow cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>{t.filters.filtersTitle}</span>
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 text-xs">
              <span className="hidden sm:inline text-slate-500 font-medium">{t.filters.sort}:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#FAF7EF] border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 font-semibold focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
              >
                <option value="newest">{t.filters.sortNewest}</option>
                <option value="price_asc">{t.filters.sortPriceAsc}</option>
                <option value="price_desc">{t.filters.sortPriceDesc}</option>
                <option value="surface_desc">{t.filters.sortSurfaceDesc}</option>
              </select>
            </div>

            {/* View Mode Toggle (Grid / List / Map) */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'grid' ? 'bg-[#052E16] text-[#F5D77A]' : 'text-slate-600 hover:text-slate-900'
                }`}
                title={t.filters.viewGrid}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'list' ? 'bg-[#052E16] text-[#F5D77A]' : 'text-slate-600 hover:text-slate-900'
                }`}
                title={t.filters.viewList}
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'map' ? 'bg-[#052E16] text-[#F5D77A]' : 'text-slate-600 hover:text-slate-900'
                }`}
                title={t.filters.viewMap}
              >
                <MapIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main 2-Column: Sidebar Filters & Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Left Sidebar Filters */}
          <aside
            className={`lg:col-span-3 bg-white p-6 rounded-2xl border border-[#D4AF37]/30 shadow-sm space-y-6 ${
              mobileFiltersOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-serif-luxury text-xl font-bold text-[#052E16] flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#B8860B]" />
                <span>{t.filters.filtersTitle}</span>
              </h3>
              <button
                onClick={handleResetFilters}
                className="text-xs text-[#B8860B] hover:underline flex items-center gap-1 font-semibold"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{t.filters.resetFilters}</span>
              </button>
            </div>

            {/* Transaction */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                {t.filters.transaction}
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {['all', 'sale', 'rent'].map((trans) => (
                  <button
                    key={trans}
                    onClick={() => setTransaction(trans as any)}
                    className={`py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                      transaction === trans
                        ? 'bg-[#052E16] text-[#F5D77A]'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {trans === 'all'
                      ? language === 'fr'
                        ? 'Tous'
                        : 'All'
                      : trans === 'sale'
                      ? t.card.forSale
                      : t.card.forRent}
                  </button>
                ))}
              </div>
            </div>

            {/* Property Type */}
            <div>
              <label htmlFor="filter-type" className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                {t.filters.propertyType}
              </label>
              <select
                id="filter-type"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value as any)}
                className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2 text-xs font-medium text-slate-800"
              >
                <option value="all">{t.hero.allTypes}</option>
                <option value="villa">{t.hero.villas}</option>
                <option value="apartment">{t.hero.apartments}</option>
                <option value="land">{t.hero.land}</option>
                <option value="office">{t.hero.offices}</option>
              </select>
            </div>

            {/* City */}
            <div>
              <label htmlFor="filter-city" className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                {t.filters.city}
              </label>
              <select
                id="filter-city"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  setNeighborhood('all');
                }}
                className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2 text-xs font-medium text-slate-800"
              >
                <option value="all">{t.filters.allCities}</option>
                {MOROCCO_CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Neighborhood / Sector */}
            <div>
              <label htmlFor="filter-neighborhood" className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                {t.filters.neighborhood}
              </label>
              <select
                id="filter-neighborhood"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2 text-xs font-medium text-slate-800"
              >
                <option value="all">{t.filters.allNeighborhoods}</option>
                {availableQuartiers.map((q) => (
                  <option key={q} value={q}>{q}</option>
                ))}
              </select>
            </div>

            {/* Bedrooms Min */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                {t.filters.bedroomsMin}
              </label>
              <div className="grid grid-cols-5 gap-1 text-center">
                {['all', 1, 2, 3, 4].map((beds) => (
                  <button
                    key={beds}
                    onClick={() => setBedrooms(beds as any)}
                    className={`py-1 text-xs font-semibold rounded transition-all cursor-pointer ${
                      bedrooms === beds
                        ? 'bg-[#052E16] text-[#F5D77A]'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {beds === 'all' ? (language === 'fr' ? 'Tous' : 'All') : `${beds}+`}
                  </button>
                ))}
              </div>
            </div>

            {/* Amenities Checkboxes */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                {t.filters.amenities}
              </label>
              <div className="space-y-2">
                {availableFeatures.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat);
                  return (
                    <label
                      key={feat}
                      onClick={() => handleFeatureToggle(feat)}
                      className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none hover:text-[#052E16]"
                    >
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                          isChecked ? 'bg-[#052E16] border-[#052E16] text-[#F5D77A]' : 'border-slate-300 bg-white'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3" />}
                      </div>
                      <span>{feat}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Results Area */}
          <div className="lg:col-span-9">
            {filteredList.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-4 shadow-sm">
                <SlidersHorizontal className="w-12 h-12 text-[#B8860B] mx-auto opacity-60" />
                <h3 className="font-serif-luxury text-2xl font-bold text-[#052E16]">
                  {t.filters.noResults}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto font-light">
                  {language === 'fr'
                    ? 'Essayez d\'élargir vos filtres de recherche ou contactez-nous directement pour accéder à nos biens confidentiels off-market.'
                    : 'Try broadening your search criteria or contact our consultants directly for confidential off-market options.'}
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 rounded-full bg-[#052E16] text-[#F5D77A] text-xs font-bold shadow hover:bg-[#0A3D1F]"
                >
                  {t.filters.clearFilters}
                </button>
              </div>
            ) : viewMode === 'map' ? (
              /* Map Interactive Preview Mode */
              <div className="bg-white rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-lg p-4 space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-600 px-2">
                  <span className="font-semibold text-[#052E16]">
                    {filteredList.length} {language === 'fr' ? 'biens géolocalisés' : 'properties on map'}
                  </span>
                  <span>Grand Casablanca & Bouskoura</span>
                </div>
                <div className="h-[550px] w-full rounded-xl overflow-hidden relative">
                  <iframe
                    title="Bouskoura and Casablanca Map"
                    src="https://maps.google.com/maps?q=Bouskoura+Casablanca+Morocco&t=&z=12&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                  />
                </div>
              </div>
            ) : (
              <div
                className={`grid gap-6 ${
                  viewMode === 'list' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
                }`}
              >
                {filteredList.map((property) => (
                  <PropertyCard key={property.id} property={property} layout={viewMode === 'list' ? 'list' : 'grid'} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
