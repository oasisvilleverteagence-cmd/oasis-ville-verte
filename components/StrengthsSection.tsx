'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { AGENCY_STRENGTHS } from '@/lib/constants';
import { Compass, UserCheck, ShieldCheck, Coins, Scale, KeyRound, LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Compass,
  UserCheck,
  ShieldCheck,
  Coins,
  Scale,
  KeyRound,
};

export const StrengthsSection: React.FC = () => {
  const { language, t } = useApp();

  return (
    <section className="py-16 md:py-24 bg-[#FAF7EF] text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] block mb-2">
            {language === 'fr' ? 'Excellence & Déontologie' : 'Excellence & Ethics'}
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16] mb-4">
            {t.sections.whyChooseTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed">
            {t.sections.whyChooseSubtitle}
          </p>
        </div>

        {/* 6 Strengths Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {AGENCY_STRENGTHS.map((item, index) => {
            const Icon = iconMap[item.icon] || ShieldCheck;
            return (
              <div
                key={item.id}
                className="bg-white p-7 rounded-2xl border border-[#D4AF37]/30 shadow-sm hover:shadow-lg hover:border-[#D4AF37] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#052E16] border border-[#D4AF37]/40 flex items-center justify-center text-[#F5D77A] mb-5 group-hover:scale-110 transition-transform shadow">
                    <Icon className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <h3 className="font-serif-luxury text-xl font-bold text-[#052E16] mb-2.5">
                    {item.title[language]}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                    {item.description[language]}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono text-[11px] text-[#B8860B] font-semibold">0{index + 1}</span>
                  <span className="text-[#0A3D1F] font-medium group-hover:translate-x-1 transition-transform">
                    Oasis Ville Verte Immo
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
