'use client';

import React from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { PropertyCard } from './PropertyCard';
import { Compass, CheckCircle2, ArrowRight } from 'lucide-react';

export const LandSection: React.FC = () => {
  const { properties, language, t, setActiveView } = useApp();

  const landProperties = properties.filter((p) => p.type === 'land');

  return (
    <section className="py-16 md:py-24 bg-[#0A3D1F] text-[#FAF7EF] relative overflow-hidden border-t border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F5D77A]">
              <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{language === 'fr' ? 'Foncier de Prestige à Bouskoura' : 'Prime Land Plots in Bouskoura'}</span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#FAF7EF] leading-tight">
              {t.sections.landBouskouraTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#FAF7EF]/80 font-light leading-relaxed max-w-2xl">
              {t.sections.landBouskouraSubtitle}
            </p>

            {/* Verification checklist pills/badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
              <div className="flex items-center gap-2 text-xs text-[#FAF7EF]/90">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{language === 'fr' ? 'Titres fonciers individuels nets' : 'Clean individual title deeds'}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#FAF7EF]/90">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{language === 'fr' ? 'Viabilisation complète (eau, élec, fibre)' : 'Full utilities (water, power, fiber)'}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#FAF7EF]/90">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{language === 'fr' ? 'Zones villas autorisées R+1' : 'Zoned R+1 for luxury residential villas'}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#FAF7EF]/90">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{language === 'fr' ? 'Accompagnement notarié & architectural' : 'Notary & architectural assistance'}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="bg-[#052E16] p-6 rounded-2xl border border-[#D4AF37]/30 text-center max-w-sm w-full shadow-2xl">
              <span className="font-cinzel text-xs uppercase tracking-widest text-[#D4AF37] block mb-1">
                {language === 'fr' ? 'Opportunités Rares' : 'Limited Opportunities'}
              </span>
              <h3 className="font-serif-luxury text-2xl font-bold text-[#FAF7EF] mb-2">
                {language === 'fr' ? 'Vous cherchez un terrain sur-mesure ?' : 'Looking for a custom land plot?'}
              </h3>
              <p className="text-xs text-[#FAF7EF]/80 mb-5 leading-relaxed font-light">
                {language === 'fr'
                  ? 'Bénéficiez de notre carnet foncier exclusif avec parcelles confidentielles de 600 m² à 2 500 m².'
                  : 'Access our private land registry with confidential plots from 600 m² up to 2,500 m².'}
              </p>
              <button
                onClick={() => {
                  setActiveView('land');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] font-bold py-2.5 px-4 rounded-lg text-xs tracking-wide shadow hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{language === 'fr' ? 'Voir tous les terrains' : 'Browse All Land'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Land Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {landProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
};
