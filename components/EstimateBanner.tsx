'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { ArrowRight, BadgePercent, Building2, ShieldCheck, Clock, FileCheck } from 'lucide-react';

export const EstimateBanner: React.FC = () => {
  const { language, setActiveView } = useApp();

  return (
    <section className="py-14 bg-[#052E16] text-[#FAF7EF] relative overflow-hidden border-y border-[#D4AF37]/40 shadow-inner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-r from-[#0A3D1F] via-[#0F4C26] to-[#0A3D1F] rounded-3xl p-8 sm:p-12 border border-[#D4AF37]/50 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">

          {/* Bloc Texte & Argumentaire */}
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F5D77A]">
              <BadgePercent className="w-4 h-4 text-[#D4AF37]" />
              <span>
                {language === 'fr'
                  ? 'Arbitrage Patrimonial & Avis de Valeur Confidentiel'
                  : 'Asset Valuation & Private Advisory'}
              </span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FAF7EF] leading-tight">
              {language === 'fr'
                ? "Vous souhaitez valoriser, vendre ou louer votre bien d'exception ?"
                : 'Looking to accurately value, sell, or lease your premier estate?'}
            </h2>

            <p className="text-sm sm:text-base text-[#FAF7EF]/85 font-light leading-relaxed">
              {language === 'fr'
                ? 'Depuis notre siège à Bouskoura Ville Verte, nos experts réalisent une étude comparative rigoureuse de votre villa, appartement de standing ou terrain titré, fondée sur les transactions réelles du marché à Bouskoura, Casablanca et dans tout le Royaume.'
                : 'From our headquarters in Bouskoura Ville Verte, our specialists deliver rigorous comparative valuations for your villa, luxury apartment, or titled land plot, backed by authentic transaction data across Bouskoura, Casablanca, and nationwide.'}
            </p>

            {/* Puces de réassurance discrètes & professionnelles */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 pt-2 text-xs text-[#F5D77A]/90 font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>
                  {language === 'fr' ? '100% Confidentiel & Sans engagement' : '100% Confidential & No obligation'}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>
                  {language === 'fr' ? 'Étude comparative de marché' : 'Comparative market analysis'}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#D4AF37]" />
                <span>
                  {language === 'fr' ? 'Prise en charge sous 24h ouvrées' : 'Assigned within 24 business hours'}
                </span>
              </div>
            </div>
          </div>

          {/* Bouton d'action CTA */}
          <div className="shrink-0 flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <button
              onClick={() => {
                setActiveView('estimate');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] font-bold px-8 py-4 rounded-full text-xs sm:text-sm tracking-wide shadow-xl hover:brightness-110 hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer group"
            >
              <Building2 className="w-4 h-4" />
              <span>
                {language === 'fr'
                  ? 'Faire estimer mon bien'
                  : 'Request a property valuation'}
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};