'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Award, Building, Users, ShieldCheck } from 'lucide-react';

export const StatsBand: React.FC = () => {
  const { siteSettings, language, t } = useApp();

  const stats = [
    {
      icon: Building,
      value: siteSettings.stats.portfolioValueMAD,
      label: t.stats.portfolioValueSub,
    },
    {
      icon: Award,
      value: `${siteSettings.stats.exclusiveListingsCount}+`,
      label: t.stats.exclusiveListingsSub,
    },
    {
      icon: ShieldCheck,
      value: `${siteSettings.stats.yearsLocalExperience} ${language === 'fr' ? 'Ans' : 'Years'}`,
      label: t.stats.yearsExperienceSub,
    },
    {
      icon: Users,
      value: `${siteSettings.stats.clientSatisfactionRate}%`,
      label: t.stats.clientSatisfactionSub,
    },
  ];

  return (
    <section className="relative z-20 bg-[#052E16] text-[#FAF7EF] py-10 border-y border-[#D4AF37]/30 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className={`pt-4 md:pt-0 ${idx > 0 ? 'md:pl-6' : ''}`}>
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0A3D1F] border border-[#D4AF37]/40 text-[#F5D77A] mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="font-cinzel text-2xl sm:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] mb-1">
                  {item.value}
                </div>
                <p className="text-xs sm:text-sm text-[#FAF7EF]/80 font-medium max-w-[200px] mx-auto leading-snug">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>

        <p className="text-center text-[10px] text-[#FAF7EF]/50 mt-6 tracking-wide">
          * {t.stats.disclaimer}
        </p>
      </div>
    </section>
  );
};
