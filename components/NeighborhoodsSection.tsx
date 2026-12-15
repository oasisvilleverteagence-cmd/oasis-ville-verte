'use client';

import React from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { NEIGHBORHOODS_DATA } from '@/lib/constants';
import { formatMAD } from '@/lib/formatters';
import { MapPin, ArrowRight } from 'lucide-react';

interface NeighborhoodsSectionProps {
  onSelectArea?: (neighborhoodName: string) => void;
}

export const NeighborhoodsSection: React.FC<NeighborhoodsSectionProps> = ({ onSelectArea }) => {
  const { language, t, setActiveView } = useApp();
  const [selectedCityFilter, setSelectedCityFilter] = React.useState<string>('all');

  const cityTabs = [
    { id: 'all', label: language === 'fr' ? 'Toutes les Villes' : 'All Cities' },
    { id: 'bouskoura-casa', label: 'Bouskoura & Casablanca' },
    { id: 'Marrakech', label: 'Marrakech' },
    { id: 'Rabat', label: 'Rabat' },
    { id: 'Tanger', label: 'Tanger' },
    { id: 'Agadir', label: 'Agadir' },
  ];

  const filteredAreas = NEIGHBORHOODS_DATA.filter((area) => {
    if (selectedCityFilter === 'all') return true;
    if (selectedCityFilter === 'bouskoura-casa') {
      return area.city === 'Bouskoura' || area.city === 'Casablanca';
    }
    return area.city.toLowerCase() === selectedCityFilter.toLowerCase();
  });

  const handleAreaClick = (areaName: string) => {
    if (onSelectArea) {
      onSelectArea(areaName);
    } else {
      setActiveView('buy');
    }
  };

  return (
    <section className="py-16 md:py-24 bg-[#FAF7EF] text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] block mb-2">
              {language === 'fr' ? 'Bouskoura, Casablanca & Tout le Maroc' : 'Bouskoura, Casablanca & Across Morocco'}
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16]">
              {t.sections.neighborhoodsTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-light mt-2 max-w-xl">
              {t.sections.neighborhoodsSubtitle}
            </p>
          </div>

          <button
            onClick={() => {
              setActiveView('neighborhoods');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0A3D1F] hover:text-[#B8860B] group self-start md:self-auto cursor-pointer"
          >
            <span>{language === 'fr' ? 'Voir le guide des quartiers' : 'Explore all neighborhood guides'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* City Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {cityTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCityFilter(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all whitespace-nowrap cursor-pointer ${
                selectedCityFilter === tab.id
                  ? 'bg-[#052E16] text-[#F5D77A] shadow border border-[#D4AF37]'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-[#D4AF37]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Neighborhood Tiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredAreas.map((area) => (
            <div
              key={area.id}
              onClick={() => handleAreaClick(area.name)}
              className="group relative h-80 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer border border-[#D4AF37]/30"
            >
              {/* Background Photography */}
              <Image
                src={area.image}
                alt={area.name}
                fill
                loading="lazy"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#052E16] via-[#052E16]/40 to-transparent group-hover:from-[#052E16]/95 transition-colors" />

              {/* Tag / Badge */}
              {area.isVilleVerte && (
                <div className="absolute top-3 left-3 bg-[#D4AF37] text-[#052E16] text-[10px] font-bold px-2 py-0.5 rounded shadow">
                  VILLE VERTE
                </div>
              )}

              {/* Content Block */}
              <div className="absolute inset-0 p-5 flex flex-col justify-end text-white">
                <div className="flex items-center gap-1.5 text-xs text-[#F5D77A] font-medium mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{area.city}</span>
                </div>

                <h3 className="font-serif-luxury text-2xl font-bold text-[#FAF7EF] group-hover:text-[#F5D77A] transition-colors mb-2">
                  {area.name}
                </h3>

                <p className="text-xs text-[#FAF7EF]/80 line-clamp-2 font-light leading-relaxed mb-3">
                  {area.description[language]}
                </p>

                <div className="pt-2 border-t border-white/20 flex items-center justify-between text-xs">
                  <span className="text-[#FAF7EF]/70">
                    Moy. ~{formatMAD(area.averagePriceM2MAD, language)} / m²
                  </span>
                  <span className="text-[#F5D77A] font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    {t.sections.viewListingsInArea}
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
