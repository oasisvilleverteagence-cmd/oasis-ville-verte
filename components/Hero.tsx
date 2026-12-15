'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { TransactionType, PropertyType } from '@/types/property';
import { MOROCCO_CITIES, getQuartiersForCity } from '@/lib/constants';
import { Search, Phone, MessageCircle, MapPin, Building2, SlidersHorizontal, ArrowRight } from 'lucide-react';

interface HeroProps {
  onSearch: (params: {
    transaction: TransactionType | 'all';
    type: PropertyType | 'all';
    city: string | 'all';
    neighborhood: string | 'all';
    maxPrice?: number;
    minSurface?: number;
  }) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  const { language, t, siteSettings, setActiveView } = useApp();

  const [transactionTab, setTransactionTab] = useState<TransactionType | 'all'>('all');
  const [selectedType, setSelectedType] = useState<PropertyType | 'all'>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('all');
  const [maxBudget, setMaxBudget] = useState<number | ''>('');
  const [minSurface, setMinSurface] = useState<number | ''>('');

  const phoneRaw = siteSettings.phones.mobile1.replace(/\s+/g, '');
  const whatsappRaw = siteSettings.whatsapp.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappRaw}?text=${encodeURIComponent(
    language === 'fr'
      ? 'Bonjour Oasis Ville Verte Immo, je recherche un bien immobilier d\'exception au Maroc.'
      : 'Hello Oasis Ville Verte Immo, I am looking for luxury property in Morocco.'
  )}`;

  const availableQuartiers = getQuartiersForCity(selectedCity);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      transaction: transactionTab,
      type: selectedType,
      city: selectedCity,
      neighborhood: selectedNeighborhood,
      maxPrice: maxBudget !== '' ? Number(maxBudget) : undefined,
      minSurface: minSurface !== '' ? Number(minSurface) : undefined,
    });
  };

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Hero Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=85"
          alt="Villa d'exception Bouskoura Ville Verte"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          referrerPolicy="no-referrer"
        />
        {/* Layered luxury dark green overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#052E16]/95 via-[#0A3D1F]/85 to-[#052E16]/90" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#052E16]/40 to-[#052E16]/95" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full text-center mt-6">
        {/* Top Tagline Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A3D1F]/80 border border-[#D4AF37]/50 backdrop-blur-md mb-6 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-[#F5D77A] shadow-[0_0_8px_#F5D77A]" />
          <span className="text-xs md:text-sm font-cinzel font-semibold tracking-widest text-[#F5D77A] uppercase">
            {language === 'fr' ? 'Bouskoura · Casablanca · Partout au Maroc' : 'Bouskoura · Casablanca · Across Morocco'}
          </span>
        </div>

        {/* Hero Headline */}
        <h1 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#FAF7EF] tracking-tight leading-[1.1] mb-6 max-w-4xl mx-auto drop-shadow-md">
          {language === 'fr'
            ? 'Trouvez votre oasis à Bouskoura, Casablanca et partout au Maroc'
            : 'Find your oasis in Bouskoura, Casablanca and across Morocco'}
        </h1>

        {/* Hero Subheadline */}
        <p className="text-base sm:text-lg md:text-xl text-[#FAF7EF]/85 font-light max-w-2xl mx-auto leading-relaxed mb-8">
          {language === 'fr'
            ? 'Villas de prestige, appartements haut standing et terrains d\'exception à Bouskoura, Casablanca, Marrakech, Rabat, Tanger et dans tout le Royaume.'
            : 'Prestigious villas, high-standing apartments, and prime land plots in Bouskoura, Casablanca, Marrakech, Rabat, Tangier and across Morocco.'}
        </p>

        {/* Direct Quick Action Buttons (Call & WhatsApp) */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10">
          <a
            href={`tel:${phoneRaw}`}
            className="flex items-center gap-2 bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] px-5 py-3 rounded-full text-xs sm:text-sm font-bold tracking-wide shadow-lg hover:brightness-110 hover:scale-105 transition-all"
          >
            <Phone className="w-4 h-4" />
            <span>{t.hero.callNow}</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#0A3D1F] border border-[#D4AF37]/60 text-[#FAF7EF] hover:bg-[#0F4C26] px-5 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md shadow-lg hover:scale-105 transition-all"
          >
            <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
            <span>{t.hero.whatsappUs}</span>
          </a>

          <button
            onClick={() => {
              setActiveView('estimate');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-[#F5D77A] px-5 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md border border-white/20 transition-all cursor-pointer"
          >
            <span>{t.nav.estimate}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Floating Multi-Criteria Search Bar */}
        <div className="bg-[#FAF7EF] rounded-2xl shadow-2xl p-4 sm:p-6 border border-[#D4AF37]/40 text-[#10261A] text-left max-w-5xl mx-auto backdrop-blur-lg">
          {/* Transaction Tabs */}
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-200 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => {
                setTransactionTab('all');
                if (selectedType === 'land') setSelectedType('all');
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${transactionTab === 'all'
                ? 'bg-[#052E16] text-[#F5D77A] shadow'
                : 'text-slate-600 hover:text-[#052E16] hover:bg-slate-100'
                }`}
            >
              {t.hero.searchTabAll}
            </button>
            <button
              type="button"
              onClick={() => {
                setTransactionTab('sale');
                if (selectedType === 'land') setSelectedType('all');
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${transactionTab === 'sale'
                ? 'bg-[#052E16] text-[#F5D77A] shadow'
                : 'text-slate-600 hover:text-[#052E16] hover:bg-slate-100'
                }`}
            >
              {t.hero.searchTabBuy}
            </button>
            <button
              type="button"
              onClick={() => {
                setTransactionTab('rent');
                if (selectedType === 'land') setSelectedType('all');
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${transactionTab === 'rent'
                ? 'bg-[#052E16] text-[#F5D77A] shadow'
                : 'text-slate-600 hover:text-[#052E16] hover:bg-slate-100'
                }`}
            >
              {t.hero.searchTabRent}
            </button>
            <button
              type="button"
              onClick={() => {
                setTransactionTab('sale');
                setSelectedType('land');
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${selectedType === 'land'
                ? 'bg-[#052E16] text-[#F5D77A] shadow'
                : 'text-slate-600 hover:text-[#052E16] hover:bg-slate-100'
                }`}
            >
              {t.hero.searchTabLand}
            </button>
          </div>

          {/* Form Criteria Grid (6 responsive columns) */}
          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 items-end">
            {/* 1. Property Type */}
            <div>
              <label htmlFor="search-type" className="block text-xs font-semibold text-slate-700 mb-1">
                {t.hero.typeLabel}
              </label>
              <select
                id="search-type"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as PropertyType | 'all')}
                className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-2.5 text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              >
                <option value="all">{t.hero.allTypes}</option>
                <option value="villa">{t.hero.villas}</option>
                <option value="apartment">{t.hero.apartments}</option>
                <option value="land">{t.hero.land}</option>
                <option value="office">{t.hero.offices}</option>
              </select>
            </div>

            {/* 2. City (Ville) */}
            <div>
              <label htmlFor="search-city" className="block text-xs font-semibold text-slate-700 mb-1">
                {t.hero.cityLabel}
              </label>
              <select
                id="search-city"
                value={selectedCity}
                onChange={(e) => {
                  setSelectedCity(e.target.value);
                  setSelectedNeighborhood('all');
                }}
                className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-2.5 text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              >
                <option value="all">{t.hero.allCities}</option>
                {MOROCCO_CITIES.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            {/* 3. Neighborhood (Quartier / Secteur) */}
            <div>
              <label htmlFor="search-neighborhood" className="block text-xs font-semibold text-slate-700 mb-1">
                {t.hero.neighborhoodLabel}
              </label>
              <select
                id="search-neighborhood"
                value={selectedNeighborhood}
                onChange={(e) => setSelectedNeighborhood(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-2.5 text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              >
                <option value="all">{t.hero.allNeighborhoods}</option>
                {availableQuartiers.map((q) => (
                  <option key={q} value={q}>{q}</option>
                ))}
              </select>
            </div>

            {/* 4. Budget Max (MAD) */}
            <div>
              <label htmlFor="search-budget" className="block text-xs font-semibold text-slate-700 mb-1">
                {t.hero.budgetMaxLabel} (MAD)
              </label>
              <input
                id="search-budget"
                type="number"
                placeholder={transactionTab === 'rent' ? 'ex: 25 000' : 'ex: 6 000 000'}
                value={maxBudget}
                onChange={(e) => setMaxBudget(e.target.value === '' ? '' : Number(e.target.value))}
                className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
            </div>

            {/* 5. Surface Min (m²) */}
            <div>
              <label htmlFor="search-surface" className="block text-xs font-semibold text-slate-700 mb-1">
                {t.hero.surfaceMinLabel} (m²)
              </label>
              <input
                id="search-surface"
                type="number"
                placeholder="ex: 120"
                value={minSurface}
                onChange={(e) => setMinSurface(e.target.value === '' ? '' : Number(e.target.value))}
                className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
            </div>

            {/* 6. Search Submit Button */}
            <div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] font-bold text-xs sm:text-sm py-2.5 px-3 rounded-lg shadow-md hover:brightness-105 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>{t.hero.searchButton}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
