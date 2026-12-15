'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { PROCESS_STEPS } from '@/lib/constants';

export const ProcessSection: React.FC = () => {
  const { language, t } = useApp();

  return (
    <section className="py-16 md:py-24 bg-[#052E16] text-[#FAF7EF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F5D77A] block mb-2">
            {language === 'fr' ? 'Méthodologie & Rigueur' : 'Methodology & Rigor'}
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#FAF7EF] mb-4">
            {t.sections.processTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#FAF7EF]/80 font-light leading-relaxed">
            {t.sections.processSubtitle}
          </p>
        </div>

        {/* 4 Steps Horizontal Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="bg-[#0A3D1F] p-6 rounded-2xl border border-[#D4AF37]/30 flex flex-col justify-between hover:border-[#F5D77A] transition-all duration-300 relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-cinzel text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A]">
                    {step.step}
                  </span>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]/60 group-hover:bg-[#F5D77A] transition-colors" />
                </div>
                <h3 className="font-serif-luxury text-xl font-bold text-[#FAF7EF] mb-2.5 leading-snug">
                  {step.title[language]}
                </h3>
                <p className="text-xs text-[#FAF7EF]/75 font-light leading-relaxed">
                  {step.description[language]}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-white/10 text-[11px] text-[#D4AF37] font-semibold">
                {language === 'fr' ? `Étape ${step.step} validée` : `Step ${step.step} cleared`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
