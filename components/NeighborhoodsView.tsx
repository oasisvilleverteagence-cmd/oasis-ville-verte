'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { NEIGHBORHOODS_DATA } from '@/lib/constants';
import { PropertyCard } from './PropertyCard';
import { formatMAD } from '@/lib/formatters';
import { MapPin, CheckCircle2, ArrowRight } from 'lucide-react';

export const NeighborhoodsView: React.FC = () => {
  const { language, t, properties } = useApp();
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedAreaId, setSelectedAreaId] = useState<string>('bouskoura-ville-verte');

  const cityTabs = [
    { id: 'all', label: language === 'fr' ? 'Toutes les Villes' : 'All Cities' },
    { id: 'bouskoura-casa', label: 'Bouskoura & Casablanca' },
    { id: 'Marrakech', label: 'Marrakech' },
    { id: 'Rabat', label: 'Rabat' },
    { id: 'Tanger', label: 'Tanger' },
    { id: 'Agadir', label: 'Agadir' },
  ];

  const visibleAreas = NEIGHBORHOODS_DATA.filter((area) => {
    if (selectedCity === 'all') return true;
    if (selectedCity === 'bouskoura-casa') {
      return area.city === 'Bouskoura' || area.city === 'Casablanca';
    }
    return area.city.toLowerCase() === selectedCity.toLowerCase();
  });

  const selectedArea =
    visibleAreas.find((a) => a.id === selectedAreaId) ||
    visibleAreas[0] ||
    NEIGHBORHOODS_DATA[0];

  const areaProperties = properties.filter((p) => {
    const areaLower = selectedArea.name.toLowerCase();
    const propNeighLower = p.neighborhood.toLowerCase();
    const cityMatch = p.city.toLowerCase() === selectedArea.city.toLowerCase();
    return (
      propNeighLower.includes(areaLower) ||
      areaLower.includes(propNeighLower) ||
      (cityMatch && (areaLower.includes(propNeighLower.split(' ')[0]) || propNeighLower.includes(areaLower.split(' ')[0])))
    );
  });

  return (
    <div className="pt-28 pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8860B] mb-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>{language === 'fr' ? 'Territoires & Emplacements de Prestige' : 'Prime Locations Guide'}</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16] mb-3">
            {t.sections.neighborhoodsTitle}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
            {t.sections.neighborhoodsSubtitle}
          </p>
        </div>

        {/* City Filter Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar">
          {cityTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setSelectedCity(tab.id);
                const nextAreas = NEIGHBORHOODS_DATA.filter((area) => {
                  if (tab.id === 'all') return true;
                  if (tab.id === 'bouskoura-casa') return area.city === 'Bouskoura' || area.city === 'Casablanca';
                  return area.city.toLowerCase() === tab.id.toLowerCase();
                });
                if (nextAreas.length > 0 && !nextAreas.some((a) => a.id === selectedAreaId)) {
                  setSelectedAreaId(nextAreas[0].id);
                }
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all whitespace-nowrap cursor-pointer ${
                selectedCity === tab.id
                  ? 'bg-[#052E16] text-[#F5D77A] shadow border border-[#D4AF37]'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-[#D4AF37]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Neighborhoods Pills Switcher */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {visibleAreas.map((area) => (
            <button
              key={area.id}
              onClick={() => setSelectedAreaId(area.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all whitespace-nowrap cursor-pointer ${
                selectedArea.id === area.id
                  ? 'bg-[#052E16] text-[#F5D77A] shadow-md border border-[#D4AF37]'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-[#D4AF37]'
              }`}
            >
              <span className="font-semibold">{area.name}</span>
              <span className="ml-1.5 text-[10px] opacity-70">({area.city})</span>
            </button>
          ))}
        </div>

        {/* Selected Area Feature Banner */}
        <div className="bg-white rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-lg grid grid-cols-1 lg:grid-cols-12 mb-16">
          <div className="lg:col-span-6 relative h-72 sm:h-96 lg:h-auto min-h-[320px]">
            <Image
              src={selectedArea.image}
              alt={selectedArea.name}
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F5D77A] block mb-1">
                {selectedArea.city}
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold">
                {selectedArea.name}
              </h2>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs uppercase text-slate-500 font-semibold tracking-wider">
                  {language === 'fr' ? 'Prix moyen observé' : 'Average Market Price'}
                </span>
                <span className="font-cinzel text-lg font-bold text-[#052E16]">
                  ~{formatMAD(selectedArea.averagePriceM2MAD, language)} / m²
                </span>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed font-light">
                {selectedArea.description[language]}
              </p>

              <div>
                <h4 className="font-serif-luxury text-base font-bold text-[#052E16] mb-3">
                  {language === 'fr' ? 'Points forts du secteur' : 'Key Area Highlights'}
                </h4>
                <div className="space-y-2">
                  {selectedArea.highlights.map((hl, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#B8860B] shrink-0" />
                      <span>{hl[language]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 text-xs text-slate-500">
              {language === 'fr'
                ? 'Notre équipe dispose de mandats exclusifs et d’opportunités off-market dans ce secteur.'
                : 'Our consultants hold private listings and off-market opportunities in this area.'}
            </div>
          </div>
        </div>

        {/* Properties in this Area */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#052E16]">
              {language === 'fr' ? `Biens disponibles à ${selectedArea.name}` : `Properties in ${selectedArea.name}`}
            </h3>
            <span className="text-xs text-slate-500">
              {areaProperties.length} {t.filters.resultsFound}
            </span>
          </div>

          {areaProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {areaProperties.map((prop) => (
                <PropertyCard key={prop.id} property={prop} />
              ))}
            </div>
          ) : (
            <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center">
              <p className="text-xs sm:text-sm text-slate-600">
                {language === 'fr'
                  ? 'Actuellement, les mandats pour ce secteur sont gérés de manière confidentielle (off-market). Contactez-nous pour y accéder.'
                  : 'Currently listings in this area are handled off-market. Contact us for private access.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
