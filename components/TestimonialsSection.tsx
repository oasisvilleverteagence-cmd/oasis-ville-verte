'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { INITIAL_TESTIMONIALS } from '@/lib/data';
import { Star, ShieldCheck, Quote } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const { language, t } = useApp();

  return (
    <section className="py-16 md:py-24 bg-[#FAF7EF] text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] block mb-2">
            {language === 'fr' ? 'Confiance & Satisfaction' : 'Trust & Satisfaction'}
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16] mb-4">
            {t.sections.testimonialsTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed">
            {t.sections.testimonialsSubtitle}
          </p>
        </div>

        {/* Testimonials 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {INITIAL_TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white p-7 rounded-2xl border border-[#D4AF37]/30 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 text-[#D4AF37] mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-light italic mb-6">
                  &ldquo;{item.quote[language]}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-serif-luxury text-lg font-bold text-[#052E16]">
                    {item.authorName}
                  </span>
                  {item.isVerified && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full font-medium">
                      <ShieldCheck className="w-3 h-3 text-emerald-700" />
                      {language === 'fr' ? 'Avis Vérifié' : 'Verified'}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#B8860B] font-medium">{item.authorRole[language]}</p>
                <div className="flex items-center justify-between text-[11px] text-slate-600 mt-2">
                  <span>{item.neighborhood}</span>
                  <span>{item.transactionType[language]}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-[11px] text-slate-600 mt-8">
          {language === 'fr'
            ? 'Témoignages représentatifs issus des mandats traités par l’agence Oasis Ville Verte Immo.'
            : 'Representative client feedback from transactions managed by Oasis Ville Verte Immo.'}
        </p>
      </div>
    </section>
  );
};
