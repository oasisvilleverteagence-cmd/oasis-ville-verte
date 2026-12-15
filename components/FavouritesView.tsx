'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { PropertyCard } from './PropertyCard';
import { Heart } from 'lucide-react';

export const FavouritesView: React.FC = () => {
  const { properties, favourites, language, t, setActiveView } = useApp();

  const favProperties = properties.filter((p) => favourites.includes(p.id));

  return (
    <div className="pt-28 pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8860B] mb-1">
            <Heart className="w-3.5 h-3.5 fill-[#B8860B]" />
            <span>{language === 'fr' ? 'Sélection Personnelle' : 'Personal Shortlist'}</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16]">
            {t.favourites.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            {favProperties.length} {t.favourites.count}
          </p>
        </div>

        {favProperties.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center space-y-4 shadow-sm max-w-lg mx-auto">
            <Heart className="w-16 h-16 text-slate-300 mx-auto" />
            <h3 className="font-serif-luxury text-2xl font-bold text-[#052E16]">
              {t.favourites.emptyMessage}
            </h3>
            <button
              onClick={() => setActiveView('buy')}
              className="px-6 py-2.5 rounded-full bg-[#052E16] text-[#F5D77A] text-xs font-bold shadow hover:bg-[#0A3D1F]"
            >
              {t.favourites.browseProperties}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {favProperties.map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
