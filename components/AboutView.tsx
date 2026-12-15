'use client';

import React from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { ShieldCheck, Award, Users, Compass, CheckCircle2 } from 'lucide-react';

export const AboutView: React.FC = () => {
  const { language, siteSettings, setActiveView } = useApp();

  return (
    <div className="pt-28 pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8860B] mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>{language === 'fr' ? 'Notre Vision & Nos Valeurs' : 'Our Identity & Values'}</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-[#052E16] mb-4">
            {language === 'fr' ? 'L\'Art de Vivre & L\'Excellence Foncière' : 'The Art of Living & Real Estate Mastery'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed">
            {siteSettings.tagline[language]}
          </p>
        </div>

        {/* Narrative 2-Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-6 relative h-[420px] rounded-3xl overflow-hidden shadow-2xl border border-[#D4AF37]/40">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
              alt="Oasis Ville Verte Immo Architecture"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#052E16]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-xs uppercase font-bold text-[#F5D77A] tracking-wider block mb-1">
                Bouskoura · Casablanca
              </span>
              <p className="font-serif-luxury text-xl font-bold">
                {language === 'fr'
                  ? 'Un écrin de verdure aux portes de la métropole économique'
                  : 'A green sanctuary at the gates of Morocco’s financial capital'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5 text-sm text-slate-700 leading-relaxed font-light">
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#052E16]">
              {language === 'fr' ? 'Une Agence Dédiée au Grand Standing' : 'An Agency Dedicated to High Standing'}
            </h2>
            <p>
              {language === 'fr'
                ? 'Fondée par des professionnels passionnés d’urbanisme et d’investissement patrimonial, Oasis Ville Verte Immo s’est imposée comme le partenaire de confiance des familles exigeantes, des investisseurs institutionnels et des Marocains du monde.'
                : 'Founded by passionate real estate veterans, Oasis Ville Verte Immo has established itself as the trusted advisor for discerning families, corporate investors, and global expats.'}
            </p>
            <p>
              {language === 'fr'
                ? 'Notre ancrage à Crystal Office Al Andalous et notre présence quotidienne sur le terrain à Bouskoura nous permettent d’anticiper les dynamiques de valorisation, de négocier les meilleurs arbitrages et d’offrir un accompagnement notarié sans faille.'
                : 'Headquartered at Crystal Office Al Andalous with daily on-the-ground expertise in Bouskoura, we anticipate growth trends, negotiate optimal terms, and provide rigorous notary diligence.'}
            </p>

            <div className="space-y-2.5 pt-2">
              <div className="flex items-center gap-2.5 text-xs text-[#052E16] font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#B8860B]" />
                <span>{language === 'fr' ? 'Discrétion et confidentialité absolues' : 'Absolute discretion & confidentiality'}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#052E16] font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#B8860B]" />
                <span>{language === 'fr' ? 'Titres fonciers vérifiés à 100% auprès de l’ANCFCC' : '100% vetted land registry titles'}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#052E16] font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#B8860B]" />
                <span>{language === 'fr' ? 'Réseau notarial et bancaire partenaire de premier ordre' : 'Premier notary and private banking partners'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-[#D4AF37]/30 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#052E16] text-[#D4AF37] mx-auto flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-xl font-bold text-[#052E16]">
              {language === 'fr' ? 'Sécurité Juridique' : 'Legal Security'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-light">
              {language === 'fr'
                ? 'Audit exhaustif de chaque bien : conformité urbanistique, permis d’habiter, certificat de propriété et purge des hypothèques.'
                : 'Thorough legal due diligence: zoning compliance, occupancy permits, clean title certificates, and lien clearance.'}
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-[#D4AF37]/30 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#052E16] text-[#D4AF37] mx-auto flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-xl font-bold text-[#052E16]">
              {language === 'fr' ? 'Portefeuille Exclusif' : 'Exclusive Portfolio'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-light">
              {language === 'fr'
                ? 'Accès privilégié aux résidences de la Ville Verte, Bouskoura Golf City, Casablanca Finance City et propriétés confidentielles.'
                : 'Privileged access to Bouskoura Ville Verte compounds, Golf City, CFC towers, and private off-market residences.'}
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-[#D4AF37]/30 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#052E16] text-[#D4AF37] mx-auto flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-xl font-bold text-[#052E16]">
              {language === 'fr' ? 'Conseil Dédié' : 'Dedicated Advisory'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-light">
              {language === 'fr'
                ? 'Un interlocuteur unique et expérimenté vous assiste depuis la définition des critères jusqu’à l’installation définitive.'
                : 'A dedicated senior advisor guides you through requirements analysis, negotiation, and final settlement.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
