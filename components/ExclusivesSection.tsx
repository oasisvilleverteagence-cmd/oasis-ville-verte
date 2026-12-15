'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { PropertyCard } from './PropertyCard';
import { ArrowRight, Sparkles } from 'lucide-react';

export const ExclusivesSection: React.FC = () => {
  const { properties, language, t, setActiveView } = useApp();
  const [activeTab, setActiveTab] = useState<'sale' | 'rent'>('sale');

  const saleExclusives = properties.filter((p) => p.transaction === 'sale' && p.isExclusive);
  const rentExclusives = properties.filter((p) => p.transaction === 'rent');

  const currentList = activeTab === 'sale' ? saleExclusives : rentExclusives;

  return (
    <section className="py-16 md:py-24 bg-[#FAF7EF] text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8860B] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'fr' ? 'Portefeuille Confidentiel' : 'Private Portfolio'}</span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16]">
              {activeTab === 'sale' ? t.sections.saleExclusivesTitle : t.sections.rentExclusivesTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-light mt-2 max-w-xl">
              {activeTab === 'sale' ? t.sections.saleExclusivesSubtitle : t.sections.rentExclusivesSubtitle}
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex items-center gap-2 bg-slate-200/80 p-1.5 rounded-xl border border-[#D4AF37]/20 self-start md:self-auto">
            <button
              onClick={() => setActiveTab('sale')}
              className={`px-5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === 'sale'
                  ? 'bg-[#052E16] text-[#F5D77A] shadow-md'
                  : 'text-slate-700 hover:text-[#052E16]'
              }`}
            >
              {language === 'fr' ? 'Exclusivités Vente' : 'Exclusive Sales'}
            </button>
            <button
              onClick={() => setActiveTab('rent')}
              className={`px-5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === 'rent'
                  ? 'bg-[#052E16] text-[#F5D77A] shadow-md'
                  : 'text-slate-700 hover:text-[#052E16]'
              }`}
            >
              {language === 'fr' ? 'Exclusivités Location' : 'Exclusive Rentals'}
            </button>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {currentList.slice(0, 6).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={() => {
              setActiveView(activeTab === 'sale' ? 'buy' : 'rent');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A3D1F] text-[#FAF7EF] hover:bg-[#052E16] hover:text-[#F5D77A] border border-[#D4AF37]/40 font-bold text-xs sm:text-sm tracking-wide shadow-md transition-all cursor-pointer group"
          >
            <span>{t.sections.viewAllListings}</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};
